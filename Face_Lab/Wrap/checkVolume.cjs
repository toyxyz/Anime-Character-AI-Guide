'use strict'
const assert=require('node:assert/strict')
const relax=require('./volume.js')()
const {bodyFit:body,prepare,connect,rig}=require('./fit.cjs')
const face=require('../Model/Face.json')
const dot=(a,b)=>a.reduce((sum,x,k)=>sum+x*b[k],0)
const near=(x,y,d=1e-8)=>assert(Math.abs(x-y)<=d,`${x} vs ${y}`)

// Measure normal compression and the two tangent directions separately.
function shellTest(){
 const n=[.6,0,.8],s=[.8,0,-.6],t=[0,1,0]
 const free=relax(),cap=compression=>relax({support:{normal:n,compression,curvature:.17}})
 const light=cap(.1),heavy=cap(.23)
 const back=n.map(x=>-x)
 for(const r of [free,light,heavy]){
  near(r.stats.volumeRatio,1,1e-6)
  assert(r.stats.descent>0&&r.stats.descent<.2)
 }
 assert(heavy.stats.loadedParticles>light.stats.loadedParticles)
 assert(light.radius(...back)>heavy.radius(...back)+.075)
 assert(free.radius(...back)>light.radius(...back))
 for(const axis of [s,t]){
  near(dot(n,axis),0)
  const extent=r=>r.radius(...axis)+r.radius(...axis.map(x=>-x))
  assert(extent(heavy)>extent(free))
 }
 const second=cap(.23)
 for(let j=0;j<=64;j++){
  const angle=j*Math.PI/32
  const ray=back.map((x,k)=>x*Math.cos(angle)+s[k]*Math.sin(angle))
  near(second.radius(...ray),heavy.radius(...ray),1e-12)
 }
}
function checkEdges(m){
 const edges=new Map(),n=m.positions.length
 for(let k=0;k<m.f.length;k++)if(m.regions[k]==='body'){
  const f=m.f[k]
  assert.equal(new Set(f).size,4)
  f.forEach((a,j)=>{
   const b=f[(j+1)%4],k=Math.min(a,b)*n+Math.max(a,b)
   const prev=edges.get(k)||0
   assert(prev!==2&&prev!==Math.sign(b-a),'Non-manifold or inconsistent winding')
   edges.set(k,prev?2:Math.sign(b-a))
  })
 }
 const neck=new Set(m.neck)
 for(const [key,value] of edges)if(value!==2){
  assert(neck.has(Math.floor(key/n))&&neck.has(key%n),'Open seam in torso or limb patch')
 }
}
function checkSurface(m,adaptive,stage){
 const summary=body.volumeReport(m),{indices:I}=rig.correspondence(m)
 const p=i=>m.positions[I[i]]
 assert(!m.head.adjusted)
 assert(m.positions.every(q=>q.every(Number.isFinite)))
 for(const zone of ['breast','glutes']){
  near(summary[zone].volumeRatio,1,1e-6)
  assert(summary[zone].loadedParticles>0)
  assert.equal(m.binding.patch.added[zone]>0,adaptive)
 }
 const {nearestMM,allowanceMM,maxSlideMM}=summary.contact
 assert(Number.isFinite(nearestMM)&&nearestMM>=-allowanceMM-.001)
 assert(maxSlideMM>0&&maxSlideMM<15)
 const issues=[],contact=[]
 assert.equal(body.unsafe(m,e=>issues.push(e),e=>contact.push(e)),false,JSON.stringify(issues.slice(0,2)))
 assert(contact.length&&contact.every(e=>e.tissue&&e.type==='crossing'),'No shallow pad contact')
 const {ids,other}=contact[0]
 assert(!m.softContact(ids,m.f.find(f=>f.includes(I[1458]))))
 const stray=m.positions.map(q=>q.slice())
 for(const i of other)stray[i][0]+=.25
 assert(!m.softContact(ids,other,stray),'Pose drift incorrectly allowed')
 const diff=k=>p(1353)[k]+p(1361)[k]-p(1349)[k]-p(1365)[k]
 const pitch=Math.atan2(diff(2),diff(1))*180/Math.PI
 assert(pitch>=-9&&pitch<=.5,'Pole tilt '+pitch)
 checkEdges(m)
 return {stage,quads:m.f.length,contact:contact.length,depth:+nearestMM.toFixed(2)}
}
function checkSeat(topology){
 const low=prepare({...face,topology})
 const make=(glutes,neckWidth=1)=>connect(body.fit(low,{glutes,neckWidth}))
 const size=m=>{
  const {indices:I,rest}=rig.correspondence(m)
  const at=i=>m.positions[I[i]]
  const hip=m.positions.filter((q,i)=>rest[i]&&rest[i][0]>0&&rest[i][0]<.21&&rest[i][1]>.71&&rest[i][1]<1.12)
  const skin=rig.bind(m),pivot=name=>skin.joints[skin.ids[name]].position
  const result={width:Math.max(...hip.map(q=>q[0])),depth:-Math.min(...hip.map(q=>q[2])),
   flank:at(483)[0],upper:at(12)[0],outer:at(20)[0],knee:at(40)[0],
   pivots:['Hips','Spine','LeftUpperLeg','RightUpperLeg'].flatMap(name=>pivot(name))}
  assert(!m.head.adjusted&&!body.unsafe(m))
  for(const i of [4,12,20,483,1460,1468]){
   const projected=m.world(m.v[I[i]])
   for(let k=0;k<3;k++)near(at(i)[k],projected[k])
  }
  return result
 }
 const medium=make(2.5),a=size(make(.45)),b=size(medium),c=size(make(6))
 for(const k of ['width','depth','flank','upper','outer'])assert(a[k]<b[k]&&b[k]<c[k],k)
 assert(c.flank-a.flank>c.outer-a.outer&&c.upper-a.upper>c.outer-a.outer)
 near(c.knee,a.knee,.0001)
 for(const [j,x] of a.pivots.entries())near(c.pivots[j],x)
 // Changing a remote control must not undo the final surface fit.
 const other=size(make(2.5,1.22))
 for(const k of ['width','depth','flank','upper','outer'])near(other[k],b[k])
 if(topology==='adaptive'){
  assert(medium.loops.leg>=4)
  const lo=size(make(1.84)),hi=size(make(1.85))
  near(lo.width,hi.width,.003)
  near(lo.depth,hi.depth,.004)
 }
}
// Cross the final upper sidewall with horizontal planes. A pressure
// mask ending at the attachment used to leave a long, nearly straight
// strip there despite a rounded forward profile.
function checkUpperArc(low){
 const mesh=connect(body.fit(low,{breast:7}))
 const {positions:p,binding}=mesh
 const {y0,z0,ry,rz}=binding.patch.support
 const {indices:I,rest}=rig.correspondence(mesh)
 const centre=y0+p[I[1419]][1]-binding.vertices[1419][1]
 const edges=[]
 for(const face of mesh.f)if(face.some(i=>{
  const v=rest[i]
  return v&&v[0]>.025&&v[0]<.144&&v[1]>1.215&&v[1]<1.425&&v[2]>.045
 })){
  face.forEach((i,j)=>edges.push([p[i],p[face[(j+1)%4]]]))
 }
 const widths=[0,.3,.6,.9].map(h=>{
  const y=centre+h*ry
  let x=0
  for(const [a,b] of edges){
   if((a[1]>y)===(b[1]>y))continue
   const t=(y-a[1])/(b[1]-a[1])
   if(a[2]+(b[2]-a[2])*t>z0-.53*rz)x=Math.max(x,a[0]+(b[0]-a[0])*t)
  }
  return x
 })
 const [a,b,c,d]=widths
 assert(d>0&&a>b&&b>c&&c>d&&a-d>.28*ry,'Upper sidewall radius '+widths)
 assert(c-d>b-c&&b-c>a-b,'Lost curvature on the outer arc '+widths)
}
function main(){
 shellTest()
 const results=[]
 for(const topology of ['fixed','adaptive']){
  checkSeat(topology)
  const low=prepare({...face,topology})
  if(topology==='adaptive')checkUpperArc(low)
  const controls=[
   {breast:5,glutes:2.6,rib:.7,waist:.75,pelvis:.92},
   {breast:5.5,glutes:3.5,rib:1,waist:1.14,pelvis:1.3,thighWidth:1.2},
   {breast:7,glutes:4.5,rib:.85,waist:1.8,pelvis:2.45,thighWidth:2.12},
   {breast:8,glutes:6.5,rib:.88,waist:1.37,pelvis:2.6,thighWidth:2,heightCm:189}
  ]
  for(const params of controls){
   const coarse=connect(body.fit(low,params,'low'))
   const final=connect(body.fit(low,params))
   assert.equal(final.f.length,4*coarse.f.length)
   for(const m of [coarse,final]){
    const row=checkSurface(m,topology==='adaptive',m===coarse?'low':'final')
    results.push({topology,...row})
   }
  }
 }
 console.log('Soft volume checks passed on '+results.length+' connected bodies.')
}
main()
