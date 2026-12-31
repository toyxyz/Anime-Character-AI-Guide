'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const {prepare,rig,connect,bodyFit:body,glb,solver}=require('./fit.cjs')
const {engine,reader,parse}=require('./stand.cjs')
const face=require('../Model/Face.json')
const fixed=prepare({...face,topology:'fixed'})
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
const almost=(a,b,tol=1e-7)=>assert(Math.abs(a-b)<tol,a+' != '+b)
const check=(m,p)=>assert(!body.unsafe(m),p+' surface check failed')
const figure=(p,stage='low',source=fixed)=>connect(body.fit(source,p,stage))
function checkPage(){
 const file=p=>fs.readFileSync(path.resolve(__dirname,p),'utf8').replace(/\r/g,'').trim()
 const html=file('../Face_Lab.html')
 for(const name of ['../Engine/export','method','classic','volume','body','wrap','texture','display','curves','rig','pose','standing','silhouette','standingUI']){
  const src=file(name+'.js')
  assert(html.includes(src),'Outdated standalone module '+name)
  assert.equal(html.indexOf(src),html.lastIndexOf(src))
 }
}
function testInputs(){
 const front={points:{crown:[200,24],chin:[200,96],ground:[200,480]}}
 const bad=[{}, {front:{points:{}}},{front:{points:{...front.points,chin:[100,20]}}},
  {front:{points:{...front.points,leftHip:[1,2,1.2]}}},{front:{points:{...front.points,x:[1,2]}}},
  {front:{points:front.points,direction:0}},{front:{points:front.points,widths:{rib:[-1]}}}]
 for(const input of bad)assert.throws(()=>engine.solve(fixed,input))
 for(const option of [{body:{leg:0}},{lock:['leftKnee']},{lockPose:'yes'},{heightCm:-5},{pose:{hand:88}}])
  assert.throws(()=>engine.solve(fixed,{front},option))
 for(const pose of [null,{turn:181},{left:{lean:0}},{right:{wrist:NaN}},{side:{elbow:0}}])assert.throws(()=>rig.normalize(pose))
 assert.throws(()=>prepare({...face,topology:'other'}))
 assert.throws(()=>parse(['face','out','--front','a','--front','b']))
 assert.throws(()=>parse(['face','out','--side','a']))
 assert.throws(()=>reader.observe({width:48,height:48,data:Buffer.alloc(48*48*4,255)}))
 const pixels=Buffer.alloc(100*110*4)
 for(let x=0;x<100;x++)for(let y=5;y<105;y++)if(x>15&&x<32||x>65&&x<82)pixels[(x+y*100)*4+3]=255
 assert.throws(()=>reader.observe({width:100,height:110,data:pixels}),/Several/)
 const clean=engine.clean({...front,filename:'PRIVATE',points:{...front.points,leftKnee:[10,0,0]}})
 assert(!clean.points.leftKnee&&!JSON.stringify(clean).includes('PRIVATE'))
 const fixedResult=engine.solve(fixed,{front},{body:{neck:1.02},lock:['neck'],lockPose:true})
 assert.equal(fixedResult.body.neck,1.02)
 assert.equal(engine.solve(fixed,{front},{lock:['headSize']}).body.headSize,body.defaults.headSize)
 assert.deepEqual(fixedResult.pose,rig.poses.A)
}
function binding(mesh){
 const b=rig.bind(mesh),rest=rig.correspondence(mesh).rest
 assert.equal(b.weights.length,mesh.positions.length)
 assert.equal(b.joints.length,125)
 let digits=0
 for(let i=0;i<b.weights.length;i++){
  const weights=b.weights[i]
  assert(weights.length>=1&&weights.length<=4)
  assert.equal(new Set(weights.map(([id])=>id)).size,weights.length)
  almost(weights.reduce((s,[id,w])=>{
   assert(Number.isInteger(id)&&id>=0&&id<b.joints.length&&w>0)
   return s+w
  },0),1)
  const q=rest[i]
  if(q&&Math.abs(q[0])>.55&&q[1]<1.16){
   const side=q[0]>0?'Left':'Right'
   assert(weights.every(([j])=>b.joints[j].name.startsWith(side)&&/Hand|Thumb|Index|Middle|Ring|Little/.test(b.joints[j].name)))
   digits++
  }
 }
 assert(digits>20)
 const neutral=rig.preview(mesh,b,{})
 neutral.positions.forEach((p,i)=>almost(dist(p,mesh.positions[i]),0))
 return b
}
function testTopology(){
 const {faces}=require('../Engine/library.json')
 const f=fixed.f
 for(const {p} of faces){
  const head=prepare({format:'face-lab/v1',parameters:p,topology:'fixed'})
  assert.deepEqual(head.f,f)
  assert.deepEqual(head.neck,fixed.neck)
 }
 const p={arm:1.52,leg:1.47,upperArm:1.12,shin:1.11}
 const adaptive=prepare(face)
 for(const stage of ['low','final']){
  const a=figure(p,stage,adaptive),m=figure(p,stage)
  assert(m.f.length<a.f.length&&a.loops.arm>0&&a.loops.leg>0)
  assert.equal(m.loops.arm+m.loops.leg,0)
  check(a,'Adaptive');check(m,'Fixed')
  binding(a)
 }
}
function testShapes(){
 const faces={}
 let count=0
 for(const [index,[name,params]] of Object.entries(body.styles).entries()){
  const heightCm=[65,118,165,231,187,301][index]
  for(const stage of ['low','final']){
   const mesh=figure({...params,heightCm},stage)
   assert(!mesh.head.adjusted,name)
   check(mesh,name+' '+stage)
   const d=body.dimensions(mesh)
   almost(d.heightCm,heightCm)
   if(name==='SD')assert(d.headsTall>1.9&&d.headsTall<2.1)
   if(name==='Exaggerated')assert(d.headsTall>9.5)
   assert.equal(mesh.neck.length,stage==='low'?12:24)
   if(!faces[stage])faces[stage]=mesh.f
   assert.deepEqual(mesh.f,faces[stage])
   const b=binding(mesh)
   for(const [key,pose] of Object.entries(rig.poses)){
    const moved=rig.preview(mesh,b,pose)
    check(moved,[name,stage,key].join(' '))
    const transforms=rig.evaluate(b,pose).transforms
    for(const [i,{parent,position}] of b.joints.entries())if(parent>=0)
     almost(dist(transforms[i].position,transforms[parent].position),dist(position,b.joints[parent].position))
    count++
   }
  }
 }
 console.log('Rest binding and standing poses checked',count)
}
function render(mesh,pose,view='front',height=600){
 // Independent scan conversion of a monochrome, full-length reference.
 const width=Math.round(1.2*height)
 const v=rig.preview(mesh,rig.bind(mesh),pose).positions.map(p=>[view==='front'?p[0]:p[2],-p[1]])
 const min=Math.min(...v.map(p=>p[1])),max=Math.max(...v.map(p=>p[1]))
 const scale=(height-60)/(max-min),offset=[width/2,30-scale*min]
 const project=p=>p.map((v,i)=>offset[i]+scale*v)
 const data=Buffer.alloc(width*height*4,255)
 const pixels=v.map(project)
 function triangle(a,b,c){
  const lo=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1]))),hi=Math.min(height,Math.ceil(Math.max(a[1],b[1],c[1])))
  for(let y=lo;y<hi;y++){
   const xs=[]
   for(const [u,w] of [[a,b],[b,c],[c,a]])if((u[1]<=y)!==(w[1]<=y))xs.push(u[0]+(w[0]-u[0])*(y-u[1])/(w[1]-u[1]))
   for(let x=Math.max(0,Math.ceil(Math.min(...xs)));x<Math.min(width,Math.max(...xs));x++)data[(y*width+x)*4]=63
  }
 }
 for(const [a,b,c,d] of mesh.f){
  triangle(pixels[a],pixels[b],pixels[c]);triangle(pixels[a],pixels[c],pixels[d])
 }
 return {width,height,data,project}
}
function validateProjection(){
 const rows=[]
 const cases={...body.styles,Intermediate:{headSize:1.47,neck:1.18,leg:.91,upperArm:1.08,forearm:.94,thigh:.9,shin:1.06,shoulder:.94,foot:1.12}}
 for(const [name,p] of Object.entries(cases))for(const [key,pose] of Object.entries({A:rig.poses.A,T:rig.poses.T})){
  const truth=figure(p),image=render(truth,pose)
  const front=reader.observe(image)
  const trial=engine.solve(fixed,{front},{stance:key})
  const fitted=figure(trial.body),result=engine.protect(trial,fitted)
  const projection=engine.review(result,fitted).projections.front
  const goal=engine.predict(engine.measured(truth),pose,'front').points
  const keys=Object.keys(goal)
  const error=keys.reduce((s,k)=>s+dist(projection.points[k],image.project(goal[k])),0)/keys.length/(image.height-60)
  const count=body.dimensions(fitted).headsTall/body.dimensions(truth).headsTall
  const posed=rig.preview(fitted,rig.bind(fitted),result.pose)
  const mask=reader.compare(posed,'front',front,projection,image)
  assert(!result.poseNeedsReview)
  assert(error<.025&&Math.abs(count-1)<.1&&mask.iou>.78,[name,key,error,count,mask.iou].join(' '))
  rows.push({name,key,error,headRatio:count,iou:mask.iou})
 }
 console.log('Projected synthetic references',rows.length,'mean landmark distance / height',
  rows.reduce((s,r)=>s+r.error,0)/rows.length,'minimum IoU',Math.min(...rows.map(r=>r.iou)))
 return rows
}
function checkViews(){
 // Identical front marks cannot tell these two depth profiles apart.
 const settings={headSize:1.24,arm:1.15,forearm:.86,upperArm:1.19,leg:1.06,shin:.85,thigh:1.1}
 const exact=(m,pose,view,scale,direction)=>{
  const model=engine.predict(engine.measured(m),pose,view,direction)
  const points=Object.fromEntries(Object.entries(model.points).map(([k,[x,y]])=>[k,[500+x*scale,1200+y*scale]]))
  const widths={}
  if(view==='side')for(const k of ['breast','rib','pelvis'])widths[k]=[model.widths[k]*scale]
  return {points,widths,direction,width:1000,height:1280}
 }
 const pose=rig.poses.T,sidePose=rig.poses.T
 const front=exact(figure(settings),pose,'front',480,1)
 const inputs=[]
 for(const [rib,breast,sign] of [[.82,2.55,1],[1.25,.35,-1]]){
  const side=exact(figure({...settings,rib,breast}),sidePose,'side',553,sign)
  const trial=engine.run(fixed,{front,side},{body:settings,stance:'T',
   lock:Object.keys(body.defaults).filter(k=>k!=='breast'&&k!=='rib'),heightCm:172})
  assert.deepEqual(trial.settings.sidePose,trial.settings.pose)
  assert.equal(trial.report.stance,'T')
  almost(trial.report.final.dimensions.heightCm,172)
  assert(trial.report.final.views.front.relativeRMS<.015)
  assert(trial.report.final.views.side.relativeRMS<.015)
  assert(!trial.report.adjusted&&!trial.report.poseNeedsReview)
  inputs.push(trial.settings.body)
 }
 assert(inputs[0].breast>inputs[1].breast+1)
 assert(inputs[0].rib<inputs[1].rib-.22)
 for(const options of [{pose:{elbow:37}},{sidePose:{turn:20}},{stance:'Relaxed'},{lockPose:'unknown'}])
  assert.throws(()=>engine.solve(fixed,{front},options),/stance|fitting/)
}
function testStance(){
 const mesh=figure({shoulder:.94,torso:.98,arm:1.12,upperArm:1.04,waist:.96})
 const form=engine.measured(mesh)
 const observe=p=>{
  const {points,widths}=engine.predict(form,p,'front')
  const marks=Object.fromEntries(Object.entries(points).map(([k,[x,y]])=>[k,[700+550*x,1200+550*y,1]]))
  return {points:marks,widths:Object.fromEntries(['rib','waist','pelvis','upperArmWidth','forearmWidth','wristWidth','shinWidth','ankleWidth']
   .map(k=>[k,[550*widths[k],1]]))}
 }
 for(const [key,armRaise,elbowSide] of [['A',-13,3],['T',41,-2]]){
  const truth={armRaise,elbowSide,hipSpread:4,footLevel:-4}
  const front=observe(truth)
  const {pose,stance}=engine.fitStance(form,front)
  assert.equal(stance,key)
  assert.deepEqual(Object.keys(pose).sort(),Object.keys(truth).sort())
  almost(pose.armRaise,armRaise,.03)
  almost(pose.elbowSide,elbowSide,.03)
  almost(pose.hipSpread,4,.04)
  almost(pose.footLevel,-pose.hipSpread)
  assert.deepEqual(engine.fitStance(form,front,key,true).pose,rig.poses[key])
  const other=key==='A'?'T':'A'
  const otherPose=engine.fitStance(form,front,other).pose
  if(other==='A')assert.equal(otherPose.armRaise,rig.poses.A.armRaise)
  else {
   const q=engine.predict(form,otherPose,'front').points
   almost(q.leftWrist[1],q.leftShoulder[1],.0001)
  }
  const a=engine.solve(fixed,{front},{stance:'A'}),t=engine.solve(fixed,{front},{stance:'T'})
  for(const k of Object.keys(a.body))almost(a.body[k],t.body[k],1e-5)
  const fitted=engine.protect(a,figure(a.body))
  assert(!fitted.poseNeedsReview)
  assert.deepEqual(fitted.pose,fitted.sidePose)
  assert.equal(fitted.stance,'A')
 }
 const a=observe(rig.poses.A)
 a.points.leftWrist=a.points.leftShoulder
 a.points.rightWrist=a.points.rightShoulder
 const fallback=engine.fitStance(form,a)
 assert.equal(fallback.info.usedArms.length,0)
 assert.equal(fallback.pose.armRaise,rig.poses.A.armRaise)
 assert.equal(fallback.info.ignored.length,2)
 // Use only coherent extended fingers as rulers.
 const fingers={},guide={crown:[70,10],ground:[70,510]}
 for(const [s,d] of [['left',1],['right',-1]]){
  guide[s+'Wrist']=[70+100*d,210,1];guide[s+'Elbow']=[70+44*d,210,1]
  for(const k of ['Index','Middle','Ring'])
   for(const [i,x] of [21,31,36,42].entries())fingers[s+k+i]=[70+(100+x)*d,210,.88]
 }
 almost(reader.handSpan(guide,fingers)[0],42)
 for(const k of Object.keys(fingers))if(k.endsWith('3'))fingers[k][0]=70
 assert.equal(reader.handSpan(guide,fingers),undefined)
 // Hold the pelvis, ankle and knee diameter fixed when matching
 // a different knee line. Measure the result in the image plane.
 const slim=figure({kneeSpacing:.63}),wide=figure({kneeSpacing:1.26})
 const narrow=engine.predict(engine.measured(slim),rig.poses.A,'front')
 const broad=engine.predict(engine.measured(wide),rig.poses.A,'front')
 for(const k of ['leftHip','leftAnkle'])assert(dist(narrow.points[k],broad.points[k])<.0015)
 assert(broad.points.leftKnee[0]-narrow.points.leftKnee[0]>.036)
 almost(narrow.widths.kneeWidth,broad.widths.kneeWidth,.002)
 const marks=Object.fromEntries(Object.entries(narrow.points).map(([k,[x,y]])=>[k,[700+550*x,1200+550*y,1]]))
 const fitted=engine.solve(fixed,{front:{points:marks}},{lock:Object.keys(body.defaults).filter(k=>k!=='kneeSpacing')})
 assert(fitted.body.kneeSpacing<.76)
 // Short shoulder-to-ankle spans remain useful for both arm layouts.
 for(const key of ['A','T']){
  const m=figure(body.styles.SD),pose=rig.poses[key],image=render(m,pose)
  const points=engine.predict(engine.measured(m),pose,'front').points
  const hints=image.hints={}
  const h=image.height-60
  for(const s of ['right','left']){
   for(const name of ['Shoulder','Elbow','Wrist','Hip','Knee','Ankle']){
    const k=s+name
    hints[k]=[...image.project(points[k]),.85]
   }
   hints[s+'Eye']=[image.width/2+(s==='right'?-1:1)*.064*h,30+h*.375,.9]
  }
  const front=reader.observe(image)
  assert.equal(front.method,'joints')
  assert.deepEqual(front.points.leftWrist,hints.leftWrist)
  assert.equal(engine.fitStance(engine.measured(m),front).stance,key)
 }
 // A change to the underbust should not displace the arm pivot.
 const socket=p=>engine.predict(engine.measured(figure(p)),{},'front').points.leftShoulder[0]
 assert(Math.abs(socket({rib:1.22})-socket({rib:.85}))<.004)
 assert(socket({shoulder:1.18})-socket({shoulder:.95})>.02)
 // A compact jaw-to-neck transition must preserve independent dimensions.
 for(const level of ['low','final']){
  const m=figure({headSize:.765,neckWidth:1.13,neck:.58,torso:.81,waist:.91,arm:.93},level)
  assert(!m.head.adjusted)
  check(m,'compact collar')
 }
}
function testPoseFiles(){
 const {poseReader}=require('./stand.cjs')
 const frame={width:300,height:500}
 const sample=(layout,pts)=>{
  const points=Array(Number(layout.replace(/\D/g,''))).fill(null)
  for(const [i,p] of Object.entries(pts))points[i]=p
  return {...frame,layout,points}
 }
 const whole=sample('coco133',{5:[154,112,.8],17:[74,458],23:[110,44],92:[176,340],132:[186,366]})
 const mhr=sample('mhr70',{5:[156,114,.8],62:[174,332],41:[79,332],42:[177,345],21:[69,345]})
 const odd=sample('coco17',{5:[29,302,.99]})
 const {hints,guide}=poseReader.combine(frame,[whole,mhr,odd])
 assert(hints.leftShoulder[0]>150&&hints.leftShoulder[0]<157)
 almost(hints.leftWrist[0],174)
 almost(hints.rightWrist[0],79)
 assert(guide.conflicts.includes('leftShoulder')&&guide.uncertain.includes('rightAnkle'))
 almost(guide.face68[0][0],110)
 almost(guide.feet.leftBigToe[0],74)
 almost(guide.hands.leftThumb0[0],176)
 almost(guide.hands.leftThumb3[0],177)
 almost(guide.hands.rightThumb3[0],69)
 almost(guide.hands.rightLittle3[0],186)
 assert.throws(()=>poseReader.combine(frame,{...whole,width:800}))
 assert.throws(()=>poseReader.combine(frame,{...mhr,layout:'unknown'}))
 assert.throws(()=>poseReader.combine(frame,{...mhr,points:[]}))
 const a={points:{crown:[99,5],chin:[99,82],ground:[99,486],leftAnkle:[120,462]},widths:{waist:[140,.1]}}
 const original={front:a,side:a}
 const edited=engine.edit(original,{front:{points:{leftAnkle:null,chin:[102,83]},widths:{breast:[165,.8],waist:null}},side:{direction:-1}})
 assert(!edited.front.points.leftAnkle&&!edited.front.widths.waist)
 assert.deepEqual(edited.front.points.chin,[102,83,1])
 assert.deepEqual(edited.front.widths.breast,[165,.8])
 assert.equal(edited.side.direction,-1)
 assert.deepEqual(a.points.chin,[99,82])
 assert(a.widths.waist&&!a.widths.breast&&a.points.leftAnkle)
 for(const patch of [{back:{}},{front:{points:{chin:null}}},{front:{widths:{ribs:[65]}}},{side:{direction:0}}])
  assert.throws(()=>engine.edit(original,patch))
 const small=require('./faceDraft.cjs')({width:80,height:90},{points:{crown:[39,7],chin:[40,22]}})
 assert.equal(small.status,'keep-source')
}
function testArticulation(){
 const m=figure({}),skin=rig.bind(m)
 for(const [side,key,first,n] of [['left','indexCurl',963,71],['right','littleCurl',2654,71],['left','bigToeLift',128,39],['right','bigToeLift',1619,39]]){
  const posed=rig.preview(m,skin,{[side]:{[key]:20}})
  const moved=posed.positions.map((q,i)=>dist(q,m.positions[i])>1e-7?i:-1).filter(i=>i>=0)
  const web=key==='indexCurl'?[844,845,846,847,867,868,869,870]:
   key==='littleCurl'?[2332,2333,2334,2335,2336,2337,2338,2353]:[]
  assert.deepEqual(moved,web.concat(Array.from({length:n},(_,j)=>first+j)))
  check(posed,key)
 }
 const bent=rig.preview(m,skin,{left:{knee:135}})
 for(const amount of [-15,12,25,40]){
  const contact=rig.preview(m,skin,{thumbOpposition:amount})
  check(contact,'Thumb opposition '+amount)
  assert(dist(contact.positions[962],m.positions[962])>.008)
  for(let k=0;k<3;k++)almost(contact.positions[962][k],contact.positions[2440][k]*(k===0?-1:1),1e-6)
 }
 let count=0
 assert.equal(body.unsafe(bent,null,()=>count++),false)
 assert(count>0)
 assert(body.unsafe({...bent,foldContact:undefined}))
 assert(body.unsafe(rig.preview(m,skin,{left:{knee:170}})))
 assert(body.unsafe(rig.preview(m,skin,{hipSpread:-15})))
 const p=skin.joints[skin.ids.LeftLowerLeg].position
 assert(p[2]>(m.positions[42][2]+m.positions[46][2])/2&&p[2]<m.positions[42][2])
}
function testWideSections(){
 const frame={headSize:1.13,leg:.94,arm:.88,shoulder:.93,rib:1.08,pelvis:1.86,waist:1.64,
  thighWidth:1.8,kneeWidth:1.72,shinWidth:1.62,ankleWidth:1.44}
 const start=engine.measured(figure(frame,'final'))
 const trial={...frame,breast:6.5}
 const mesh=figure(trial,'final'),shape=engine.measured(mesh)
 for(const index of [553,545])almost(dist(start.at(index),shape.at(index)),0)
 const model=engine.predict(shape,{},'front')
 const d=body.dimensions(mesh)
 assert(model.widths.breast>2*model.widths.rib)
 assert(model.widths.breast>.32*d.heightCm/100&&model.widths.pelvis>.34*d.heightCm/100)
 check(mesh,'Broad sections')
 check(figure(trial),'Broad control cage')
 const make=volume=>{
  const spec=engine.predict(engine.measured(figure({...frame,breast:volume},'final')),{},'front')
  const points=Object.fromEntries(Object.entries(spec.points).map(([k,[x,y]])=>[k,[510+530*x,1000+530*y]]))
  const widths=Object.fromEntries(['rib','breast','pelvis','waist'].map(k=>[k,[530*spec.widths[k]]]))
  const lock=Object.keys(body.defaults).filter(k=>!Object.hasOwn(widths,k))
  return engine.solve(fixed,{front:{points,widths}},{body:frame,lock,lockPose:true},true)
 }
 const a=make(1),b=make(6.5)
 almost(a.body.rib,b.body.rib,.035)
 almost(b.body.pelvis,frame.pelvis,.06)
 almost(b.body.breast,6.5,.50)
 const image=render(mesh,{},'front',860)
 const hints=Object.fromEntries(Object.entries(model.points).map(([k,p])=>[k,[...image.project(p),1]]))
 const observed=reader.observe({...image,hints})
 const scale=image.project([1,0])[0]-image.project([0,0])[0]
 for(const k of ['breast','pelvis'])assert(Math.abs(observed.widths[k]?.[0]/(scale*model.widths[k])-1)<.07,k+' section')
 assert(!observed.widths.rib)
}
async function checkGLB(){
 const m=figure({...body.styles.Compact,heightCm:127},'final')
 const skin=rig.bind(m),pose={headYaw:25,hipSpread:9,left:{armRaise:14,elbow:29,wrist:10}}
 const {transforms}=rig.evaluate(skin,pose)
 const bytes=Buffer.from(await glb(m,{...skin,transforms}))
 assert.equal(bytes.toString('ascii',0,4),'glTF')
 const end=20+bytes.readUInt32LE(12),doc=JSON.parse(bytes.toString('utf8',20,end))
 assert.equal(bytes.length,bytes.readUInt32LE(8))
 assert.equal(doc.skins.length,1)
 const accessor=i=>{
  const a=doc.accessors[i],v=doc.bufferViews[a.bufferView]
  const C=a.componentType===5123?Uint16Array:Float32Array
  return new C(bytes.buffer,bytes.byteOffset+end+8+v.byteOffset,v.byteLength/C.BYTES_PER_ELEMENT)
 }
 const ibm=accessor(doc.skins[0].inverseBindMatrices)
 assert.equal(ibm.length,skin.joints.length*16)
 skin.joints.forEach(({position,parent},j)=>{
  const {rotation,translation}=doc.nodes[j]
  rotation.forEach((v,k)=>almost(v,transforms[j].local[k]))
  for(let k=0;k<3;k++){
   almost(ibm[16*j+12+k],-position[k])
   almost(translation[k],position[k]-(parent<0?0:skin.joints[parent].position[k]))
  }
 })
 for(const [j,part] of doc.meshes.entries()){
  assert.equal(doc.nodes.find(node=>node.mesh===j).skin,0)
  const a=part.primitives[0].attributes,joints=accessor(a.JOINTS_0),weights=accessor(a.WEIGHTS_0)
  const n=doc.accessors[a.POSITION].count
  assert.equal(weights.length,4*n)
  for(let i=0;i<n;i++)for(let d=0;d<4;d++){
   const [id,w]=j===0?skin.weights[i][d]??[0,0]:d===0?[skin.ids.Head,1]:[0,0]
   assert.equal(joints[4*i+d],id);almost(weights[4*i+d],w)
  }
 }
}
module.exports={testStance,render,validateProjection,testInputs,testTopology,testShapes,checkGLB,checkViews,checkPage,testPoseFiles,testArticulation,testWideSections}
if(require.main===module)(async()=>{
 checkPage();testInputs();testStance();testPoseFiles();testArticulation();testWideSections()
 testTopology();testShapes();checkViews()
 validateProjection()
 await checkGLB()
 console.log('Standing figure checks passed.')
})().catch(e=>{console.error(e);process.exitCode=1})
