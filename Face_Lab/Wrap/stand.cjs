'use strict'
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const {prepare,writeFit,connect,bodyFit,solver,rig}=require('./fit.cjs')
const {save}=require('../Engine/face.cjs')
const reader=require('./silhouette.js')()
const poseReader=require('./pose.js')()
const engine=require('./standing.js')(bodyFit,rig,solver)
const usage='node Wrap/stand.cjs Face.json NEW_DIRECTORY (--front IMAGE | --observations JSON) [--side IMAGE] [--front-crop X,Y,W,H] [--side-crop X,Y,W,H] [--model ONNX] [--front-pose JSON] [--side-pose JSON] [--height CM] [--stance auto|A|T] [--options JSON] [--patch JSON] [--estimate-face] [--profile-left] [--adaptive | --fixed] [--measure-only] [--python PATH]'
function readJSON(file){
 return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
}
function image(file,model,crop,python='python'){
 const args=['-B',path.join(__dirname,'observations.py'),path.resolve(file),model?path.resolve(model):'',crop||'']
 const proc=spawnSync(python,args,{maxBuffer:100e6,windowsHide:true})
 if(proc.status!==0){
  const reason=proc.stderr?.toString().split('\n').find(s=>s.startsWith('ModuleNotFoundError:'))
  if(reason)throw Error(reason)
  throw Error('Check Python, Pillow, image, crop and optional model. See Wrap/Standing.md.')
 }
 const raw=proc.stdout,end=raw.indexOf(10)
 const header=JSON.parse(raw.subarray(0,end))
 return {...header,data:raw.subarray(end+1)}
}
function parse(args){
 const [source,dir,...values]=args
 if(!source||!dir)throw Error(usage)
 const flags=new Set(['profile-left','adaptive','fixed','measure-only','estimate-face'])
 const keys=new Set(['front','side','front-crop','side-crop','front-pose','side-pose','model','height','stance','observations','options','python','patch'])
 const opts={source,dir}
 while(values.length){
  const key=values.shift()
  if(!key.startsWith('--'))throw Error(usage)
  const k=key.substring(2)
  if(Object.hasOwn(opts,k))throw Error(usage)
  if(flags.has(k))opts[k]=true
  else if(keys.has(k)&&values.length&&!values[0].startsWith('--'))opts[k]=values.shift()
  else throw Error(usage)
 }
 if((opts.fixed&&opts.adaptive)||!(opts.front||opts.observations)||(!opts.front&&(opts['front-crop']||opts['estimate-face']))||(!opts.side&&opts['side-crop'])||
    (!opts.front&&opts['front-pose'])||(!opts.side&&opts['side-pose'])||(opts.model&&!opts.front&&!opts.side))throw Error(usage)
 if(opts.stance!==undefined&&!['auto','A','T'].includes(opts.stance))throw Error('Use --stance auto, A or T.')
 return opts
}
async function run(args){
 const opts=parse(args),{dir}=opts
 if(fs.existsSync(dir))throw Error('Use a new output directory.')
 const input=readJSON(opts.source)
 if(input?.editDefaults!==undefined||!['face-lab/v1','face-landmarks/v1'].includes(input?.format))
  throw Error('Solve the face first and use the resulting Fit.json.')
 const supplied=opts.observations?readJSON(opts.observations):{}
 if(!supplied||Array.isArray(supplied)||typeof supplied!=='object'||Object.keys(supplied).some(k=>!['front','side'].includes(k)))
  throw Error('Supply front and optional side observations.')
 const observations={},images={},detection={},guides={}
 for(const view of ['front','side']){
  if(opts[view])images[view]=image(opts[view],supplied[view]?null:opts.model,opts[view+'-crop'],opts.python)
  const pixels=images[view]
  const modelFile=opts[view+'-pose']
  if(modelFile&&supplied[view])throw Error('Choose observations or raw pose predictions for each view.')
  if(modelFile||Object.keys(pixels?.hints??{}).length){
   const {hints,guide}=poseReader.combine(pixels,modelFile?readJSON(modelFile):[])
   pixels.hints=hints
   pixels.hands=guide.hands
   guides[view]=guide
  }
  if(pixels&&view==='side'&&opts['profile-left'])pixels.direction=-1
  if(!pixels&&!supplied[view])continue
  const obs=supplied[view]??reader.observe(pixels,view)
  if(!supplied[view]&&guides[view]?.hands)obs.hands=guides[view].hands
  const cleaned=engine.clean(obs,view)
  if(pixels){
   if((cleaned.width&&cleaned.width!==pixels.width)||(cleaned.height&&cleaned.height!==pixels.height))
    throw Error('Image and observation sizes differ. Check crop coordinates.')
   cleaned.width=pixels.width;cleaned.height=pixels.height
   if(!supplied[view]||cleaned.covered===undefined&&cleaned.curves){
    const mask=reader.segment(pixels)
    cleaned.curves??=engine.curves.trace(cleaned,view,mask)
    cleaned.covered=engine.curves.detect(cleaned,view,pixels,mask)
   }
  }
  if(view==='side'&&opts['profile-left'])cleaned.direction=-1
  observations[view]=cleaned
  detection[view]=supplied[view]?{method:'provided',warnings:[]}:{method:obs.method,warnings:obs.warnings}
  const guide=guides[view]
  if(guide?.conflicts.length)detection[view].warnings.push('Check conflicting predictions for '+guide.conflicts.join(', ')+'.')
  if(guide?.uncertain.length)detection[view].warnings.push('Check missing or weak landmarks for '+guide.uncertain.join(', ')+'.')
 }
 if(!observations.front||opts['profile-left']&&!observations.side)throw Error(usage)
 const original=opts.patch?{...observations}:null
 if(opts.patch)Object.assign(observations,engine.edit(observations,readJSON(opts.patch)))
 let face=input
 if(opts['estimate-face']){
  const {draft,...info}=require('./faceDraft.cjs')(images.front,observations.front,guides.front)
  detection.face=info
  if(info.status==='draft-applied')face=draft
  if(draft)guides.faceDraft=draft
 }
 const json=(name,obj)=>fs.writeFileSync(path.join(dir,name+'.json'),JSON.stringify(obj,null,2)+'\n')
 const saveInputs=()=>{
  json('Observations',observations)
  if(original)json('OriginalObservations',original)
  const {faceDraft,...pose}=guides
  if(faceDraft)json('FaceDraft',faceDraft)
  if(Object.keys(pose).length)json('PoseGuide',pose)
 }
 if(opts['measure-only']){
  fs.mkdirSync(dir)
  saveInputs();json('Detection',detection)
  return detection
 }
 const options=opts.options?readJSON(opts.options):{}
 const valid=new Set(['heightCm','body','stance','lock','lockPose'])
 if(!options||Array.isArray(options)||typeof options!=='object'||Object.keys(options).some(k=>!valid.has(k)))throw Error('Check the fit options.')
 if(opts.height!==undefined){
  options.heightCm=Number(opts.height)
  if(!(options.heightCm>0))throw Error('Height must be positive.')
 }
 if(opts.stance)options.stance=opts.stance
 if(options.heightCm===undefined&&options.body?.heightCm===undefined&&input.body?.heightCm!==undefined)
  options.heightCm=input.body.heightCm
 const topology=opts.fixed?'fixed':opts.adaptive?'adaptive':input.topology??'adaptive'
 const low=prepare({...face,topology})
 const {settings,report,head}=engine.run(low,observations,options)
 // Store the resolved face once. Discard reference paths, source metadata
 // and the measurement instructions that would refit the face on replay.
 const solved={...JSON.parse(save.preset(low.model)),...settings}
 const mesh=connect(head),skin=rig.bind(mesh),overlays={}
 for(const [view,obs] of Object.entries(observations)){
  const pose=view==='front'?settings.pose:settings.sidePose
  const projection=report.final.projections[view]
  if(!obs.width||!obs.height)continue
  const masks=reader.compare(rig.preview(mesh,skin,pose),view,obs,projection,images[view])
  overlays[view]=reader.overlay(engine.curves.filter(engine.clean(obs,view)),projection,masks)
  report.final.views[view].silhouetteIoU=masks.iou
 }
 await writeFit(head,solved,dir)
 json('Fit',solved);saveInputs()
 json('StandingReport',{...report,detection})
 for(const [k,svg] of Object.entries(overlays))fs.writeFileSync(path.join(dir,k+'.svg'),svg)
 return {topology:report.topology,dimensions:report.final.dimensions,adjusted:report.adjusted,
  poseNeedsReview:report.poseNeedsReview,review:report.review,views:report.final.views,detection}
}
module.exports={run,parse,image,engine,reader,poseReader}
if(require.main===module){
 if(process.argv[2]==='--help')console.log(usage)
 else run(process.argv.slice(2)).then(r=>console.log(JSON.stringify(r))).catch(error=>{
  console.error(error.code?'Check input and output paths.':error.message)
  process.exitCode=1
 })
}
