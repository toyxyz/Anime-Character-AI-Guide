'use strict'
const fs=require('node:fs'),path=require('node:path')
const {lab,compile,priorDepth,save}=require('../Engine/face.cjs')
const fittedGLB=require('./texture.js')
const template=require('./template.json'),binding=require('./binding.json')
const solver=require('./wrap.js')(template,lab,binding)
const bodyFit=require('./body.js')(solver,binding,template)
const classic=require('./classic.js')(solver,binding,template)
const bodyMethod=require('./method.js')
const method=input=>bodyMethod(input,classic,bodyFit)
const rig=require('./rig.js')()
function prepare(input){
 let m=compile(input).mesh
 if(!m.objs[0].ears)m=lab.build(priorDepth.presetEar({...m.p,ears:1}).p,m.palette)
 return solver.fitLow(m,input.topology)
}
function fit(input,stage='final'){
 if(!['low','final'].includes(stage))throw Error('Invalid fitting stage')
 return method(input).fit(prepare(input),input.body,stage)
}
const glb=(r,skin)=>fittedGLB(solver,r,save,skin)
const connect=r=>solver.connect(r,binding)
function bodyReport(r){
 const mesh=connect(r)
 return {headQuads:r.f.length,bodySkinQuads:mesh.f.length,neck:r.neck.length,topology:r.info.topology,
  dimensions:bodyFit.dimensions(mesh),bodyApplied:r.bodyParams??bodyFit.defaults,bodyAdjusted:!!r.adjusted,
  restArmLift:r.restArmLift??0,addedLoops:r.loops??{arm:0,leg:0},volumes:bodyFit.volumeReport(mesh),
  addedCageQuads:mesh.binding.patch?.added??{breast:0,glutes:0}}
}
module.exports={fit,prepare,solver,binding,glb,connect,bodyFit,classic,rig,bodyReport,writeFit}
async function main(){
 try{
  const [source,dir,stage]=process.argv.slice(2)
  if(source==='--body-ranges'||source==='--surface-ranges'){
   const controls=source==='--body-ranges'?classic:bodyFit
   const ranges=Object.fromEntries(controls.fields.map(([key,label,min,max])=>
    [key,{label,min,max,rangeType:'slider',manualMin:0,allowZero:min===0||key==='heightCm',manualMax:null,default:controls.defaults[key],unit:key==='heightCm'?'cm':'ratio'}]))
   console.log(JSON.stringify(ranges))
   return
  }
  const input=JSON.parse(fs.readFileSync(source,'utf8').replace(/^\uFEFF/,''))
  if(input?.editDefaults!==undefined||['face-pair/v1','face-lines/v1'].includes(input?.format)){
   console.error('Solve the face job with Engine/agent.cjs first. Pass a copy of Fit.json with optional body settings.')
   process.exitCode=1
   return
  }
  console.log(JSON.stringify(await writeFit(fit(input,stage),input,dir)))
 }catch{console.error('Check input JSON and provide a new output directory. Optional stage: low or final.');process.exitCode=1}
}
async function writeFit(r,input,dir){
  const mesh=connect(r)
  const head=solver.obj(r),body=solver.body(r,binding)
  const surface=method(input)===bodyFit
  const skin=surface?rig.bind(mesh):undefined
  const report=surface?bodyReport(r):{headQuads:r.f.length,bodySkinQuads:mesh.f.length,neck:r.neck.length,
   bodyApplied:r.bodyParams??classic.defaults,bodyAdjusted:!!r.adjusted,addedLoops:r.loops??{arm:0,leg:0}}
  const [look,full,rigged]=await Promise.all([glb(r),glb(mesh),surface?glb(mesh,skin):null])
  const posed=[]
  for(const [pose,name,flag] of [[input.pose,'Posed','poseNeedsReview'],[input.sidePose,'Profile','profileNeedsReview']]){
   if(pose===undefined)continue
   const {transforms}=rig.evaluate(skin,pose)
   posed.push([name,await glb(mesh,{...skin,transforms})])
   report[flag]=bodyFit.unsafe(rig.preview(mesh,skin,pose))
  }
  fs.mkdirSync(dir)
  fs.writeFileSync(path.join(dir,'Head_Fitted.glb'),look)
  fs.writeFileSync(path.join(dir,'Body_Fitted.glb'),full)
  if(surface)fs.writeFileSync(path.join(dir,'Body_Rigged.glb'),rigged)
  for(const [name,bytes] of posed)fs.writeFileSync(path.join(dir,'Body_'+name+'.glb'),bytes)
  fs.writeFileSync(path.join(dir,'Head_Fitted.obj'),head)
  fs.writeFileSync(path.join(dir,'Body_Fitted.obj'),body)
  if(surface)fs.writeFileSync(path.join(dir,'BodyReport.json'),JSON.stringify(report,null,2))
  return report
}
if(require.main===module)main()

