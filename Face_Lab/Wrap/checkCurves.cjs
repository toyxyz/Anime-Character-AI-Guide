'use strict'
const assert=require('node:assert/strict')
const {prepare,bodyFit:body,rig,connect}=require('./fit.cjs')
const {engine,reader}=require('./stand.cjs')
const {render}=require('./checkStanding.cjs')
const face=require('../Model/Face.json')
const low=prepare({...face,topology:'adaptive'})
const {curves}=engine
const source=connect(body.fit(low,{shoulder:.89,waist:1.11,thighWidth:1.18},'final'))
const image=render(source,rig.poses.A,'front',900)
const front=engine.clean(reader.observe(image,'front'),'front')
front.curves=curves.trace(front,'front',reader.segment(image))
assert.equal(Object.keys(front.curves).length,15)
assert(front.curves.Bust.points.at(-1)[2]===0)
const profile=render(source,rig.poses.A,'side',900)
const side=engine.clean(reader.observe(profile,'side'),'side')
side.curves=curves.trace(side,'side',reader.segment(profile))
assert.equal(Object.keys(side.curves).length,14)
{
 const lines=structuredClone(side.curves)
 const junction=[215,180,1]
 assert(curves.move(lines,'Thorax',0,junction))
 assert.deepEqual(lines.Throat.points.at(-1),junction)
 assert.deepEqual(lines.Chest.points[0],junction)
 const rib=structuredClone(lines.Thorax)
 assert(curves.move(lines,'Chest',lines.Chest.points.length-1,[270,230,1]))
 assert.deepEqual(lines.Thorax,rib)
 assert.deepEqual(lines.Underbust.points[0],[270,230,1])
 lines.Kneecap.locked=true
 assert(!curves.move(lines,'FrontShin',0,[240,675,1]))
}
const lines=structuredClone(front.curves),p=[620,379,1]
assert(curves.move(lines,'Forearm',0,p))
assert.deepEqual(lines.Upper.points.at(-1),p)
lines.Upper.locked=true
assert(!curves.move(lines,'Forearm',0,[606,392,1]))
assert.deepEqual(lines.Forearm.points[0],p)
lines.Upper.locked=false
const root=lines.Trapezius.points[0].slice()
const [nx,ny]=lines.Neck.points[0],[bx,by]=lines.Neck.points.at(-1)
for(const [x,y] of lines.Neck.points)assert(Math.abs((x-nx)*(by-ny)-(y-ny)*(bx-nx))<1e-6)
assert(lines.Neck.points[0][1]<front.points.chin[1])
assert(lines.Neck.points.at(-1)[1]>root[1])
assert.equal(lines.Neck.points.at(-1)[2],0)
lines.Trapezius.locked=true
assert(curves.move(lines,'Neck',lines.Neck.points.length-1,[620,167,1]))
assert.deepEqual(lines.Trapezius.points[0],root)
lines.Trapezius.locked=false
const columnGuide=(lower,confidence=1)=>{
 const x=front.points.ground[0]
 const Neck={enabled:true,points:[[x+15,140,confidence],[x+lower,170,1]]}
 return curves.reference({...front,curves:{...front.curves,Neck}})
}
assert.equal(columnGuide(13,0).section,undefined)
assert.equal(columnGuide(13).section[0],columnGuide(15).section[0])
assert(columnGuide(13).taper>columnGuide(15).taper)
const coveredTrap=curves.filter({...front,curves:structuredClone(lines),covered:['trapezius']})
assert.deepEqual(coveredTrap.curves.Neck.points.at(-1),[620,167,1])
assert(curves.move(lines,'Trapezius',lines.Trapezius.points.length-1,[680,180,1]))
assert.deepEqual(lines.Shoulder.points[0],[680,180,1])
assert(curves.move(lines,'Shoulder',lines.Shoulder.points.length-1,[696,200,1]))
assert.deepEqual(lines.Upper.points[0],[696,200,1])
const locked=engine.edit({front},{front:{curves:{Hip:{locked:true}}}})
assert.throws(()=>engine.edit(locked,{front:{curves:{Hip:{enabled:false}}}}))
assert.throws(()=>curves.clean({Upper:{points:[[3,4],[1,2,4]]}},'front'))
assert.throws(()=>body.normalize({contour:[NaN]}))
{
 const local=Array(57).fill(0)
 assert.throws(()=>curves.validate(local.slice(1)))
 assert.throws(()=>curves.validate(local.slice(1).concat(1.01)))
 local[39]=.65
 local[40]=.9
 local[45]=.5
 local[49]=.5
 local[54]=.2
 assert.deepEqual(body.normalize({contour:local}).contour,local)
 assert.deepEqual(curves.refinement(local),{bust:true,calf:true})
 const targets=[[.11,1.36,.106],[.164,.86,.01],[.14,.34,.02],[.08,.34,.02]]
 const points=targets.concat(targets.map(([x,y,z])=>[-x,y,z]),[[0,1.33,.09],[.107,.07,.01]])
 const warped=structuredClone(points)
 curves.warp(warped,points,local,1)
 for(let i=0;i<4;i++){
  const [x,y,z]=warped[i]
  assert.deepEqual(warped[i+4],[-x,y,z])
  assert(x>points[i][0])
 }
 assert(warped[0][1]<points[0][1])
 assert(warped[2][0]-warped[3][0]>.06)
 assert.deepEqual(warped.slice(-2),points.slice(-2))
}
const base=engine.run(low,{front})
assert.equal(base.report.fitMode,'surface-first')
assert(base.report.curveFit.before.matched>15)
assert(base.report.curveFit.after.relative<=base.report.curveFit.before.relative)
const replay=body.fit(low,JSON.parse(JSON.stringify(base.settings.body)))
const expected=connect(base.head).positions,actual=connect(replay).positions
assert.equal(actual.length,expected.length)
for(let i=0;i<actual.length;i++)assert.deepEqual(actual[i],expected[i])
const pair=engine.run(low,{front,side})
assert(pair.report.curveFit.after.parts.Seat)
assert(pair.report.curveFit.after.parts.Thorax)
assert(pair.report.curveFit.after.parts.Underbust)
// A depth-only edit should move the upper chest as a continuous slope.
// Measure excess travel on the inner wall relative to the sternum.
for(const stage of ['low','final']){
 const depth=amount=>{
  const contour=Array(85).fill(0)
  contour[69]=amount
  const mesh=connect(body.fit(low,{breast:.9,contour},stage))
  const {indices}=rig.correspondence(mesh)
  return id=>mesh.positions[indices[id]][2]
 }
 const start=depth(0),end=depth(.35)
 const travel=id=>end(id)-start(id)
 assert(travel(1300)>.01)
 for(const id of [1301,1302,1303])assert(Math.abs(travel(id)-travel(1300))<.005)
}
{
 const contour=Array(85).fill(0)
 contour[39]=.65
 contour[40]=.5
 contour[57+2]=.32
 contour[71+2]=-.18
 contour[57+13]=.4
 contour[71+13]=.4
 assert.deepEqual(curves.validate(contour),contour)
 assert.throws(()=>curves.validate(contour.slice(0,-1)))
 const points=[[.11,.338,.035],[.11,.338,-.055],[.11,.03,.04],[.11,.03,-.02]]
 const warped=structuredClone(points)
 curves.warp(warped,points,contour,1)
 assert(warped[0][2]>points[0][2]&&warped[1][2]<points[1][2])
 assert.equal(warped[0][0],points[0][0])
 assert(Math.abs(warped[2][2]-warped[3][2]-.06)<1e-10)
 for(const stage of ['low','final']){
  const h=body.fit(low,{contour,breast:1.5},stage)
  const m=connect(h)
  assert(!h.adjusted&&!body.unsafe(m))
  assert.deepEqual(h.bodyParams.contour,contour)
  for(const i of h.neck)assert.deepEqual(h.positions[i],m.positions[m.headIndex[i]])
 }
}
assert(!pair.report.final.restNeedsReview)
const changed=structuredClone(front)
for(const k of ['leftShoulder','rightShoulder','leftElbow','rightElbow','leftHip','rightHip','leftKnee','rightKnee']){
 if(changed.points[k])changed.points[k]=[417,477,.95]
}
const a=engine.solve(low,{front}),b=engine.solve(low,{front:changed})
assert.deepEqual(a.body,b.body)
const other=engine.run(low,{front},{stance:'T'})
assert.deepEqual(other.settings.body,base.settings.body)
assert.equal(other.report.stance,'T')
const tiny=engine.solve(low,{front:engine.edit({front},{front:{widths:{hand:[1,1],foot:[1,1]}}}).front})
assert(tiny.minimums.hand&&tiny.minimums.foot)
const rest=[[.39,1.19,.02],[-.39,1.19,.02],[.154,.31,.031],[-.154,.31,.031],[0,1.325,.08],[.107,1.33,.113],[.1,.94,-.112]]
const verts=structuredClone(rest),field=Array(37).fill(.45)
curves.warp(verts,rest,field,1)
for(const i of [0,2]){
 assert.equal(verts[i][0],-verts[i+1][0])
 assert.equal(verts[i][2],verts[i+1][2])
 assert.notEqual(verts[i][2],rest[i][2])
}
assert(verts[5][2]>rest[5][2]&&verts[6][2]<rest[6][2])
// Covered sections must not respond to a loose garment or to hidden widths.
const blocked=engine.edit({front},{front:{covered:['upperArm','forearm','hip','bust']}})
assert.throws(()=>engine.edit(blocked,{front:{covered:['invalid']}}))
const coat=structuredClone(blocked)
for(const k of ['Upper','Axilla','Forearm','Flexor','Hip','Bust']){
 for(const q of coat.front.curves[k].points){q[0]+=175;q[1]-=60;q[2]=1}
}
for(const k of ['pelvis','upperArmWidth','forearmWidth','wristWidth','breast'])coat.front.widths[k]=[311,1]
const under=engine.solve(low,blocked),wide=engine.solve(low,coat)
assert.deepEqual(under.body,wide.body)
assert(under.preset.front.includes('upperArm'))
assert(!wide.observations.front.curves.Upper.enabled)
assert.equal(coat.front.curves.Upper.enabled,true)
assert.equal(wide.observations.front.widths.pelvis,undefined)
const replace=engine.edit(coat,{front:{covered:['forearm']}})
assert.equal(engine.solve(low,replace).observations.front.widths.pelvis[0],311)
const scale=structuredClone(blocked)
for(const q of Object.values(scale.front.points)){q[0]*=2;q[1]*=2}
for(const q of Object.values(scale.front.widths))q[0]*=2
for(const c of Object.values(scale.front.curves))for(const q of c.points){q[0]*=2;q[1]*=2}
assert.deepEqual(engine.solve(low,scale).body,under.body)
assert(curves.detect(front,'front',image,reader.segment(image)).length<9)
// The same covered forearm must track the fitted upper arm, even if
// the original garment dimensions and all other measurements are unchanged.
const forearm=width=>engine.solve(low,engine.edit({front},{front:{covered:['forearm'],widths:{upperArmWidth:[width,1]}}}))
const slim=forearm(23),full=forearm(36)
assert.deepEqual(full.preset.links.forearmWidth.anchors,['upperArmWidth'])
assert(full.preset.links.forearmWidth.target>1.25*slim.preset.links.forearmWidth.target)
assert(full.body.forearmWidth>1.2*slim.body.forearmWidth)
// An occluded collar invalidates the shared point but leaves the cap usable.
function capOnly(dx){
 const o=structuredClone(front)
 o.covered=['neck','trapezius','upperArm']
 for(const q of o.curves.Shoulder.points.slice(1,3)){q[0]+=dx;q[2]=1}
 return engine.solve(low,{front:o})
}
const narrow=capOnly(-6),broad=capOnly(6)
assert.equal(narrow.observations.front.curves.Shoulder.points[0][2],0)
assert(broad.body.shoulder>narrow.body.shoulder+.025)
assert(!narrow.preset.links.shoulder)
const throatOnly=width=>{
 const o=structuredClone(front)
 o.covered=['shoulder','upperArm']
 delete o.widths.neckWidth
 for(const q of o.curves.Neck.points){q[0]=o.points.ground[0]+width/2;q[2]=1}
 return engine.solve(low,{front:o})
}
const thinNeck=throatOnly(25),thickNeck=throatOnly(39)
assert(thickNeck.body.neckWidth>thinNeck.body.neckWidth*1.25)
assert.equal(thinNeck.observations.front.widths.neckWidth[0],25)
assert(!thinNeck.preset.links.shoulder.anchors.includes('shinWidth'))
assert(base.report.curveFit.after.parts.Neck.maePx<4)
assert(base.report.curveFit.after.parts.Trapezius)
assert(base.report.curveFit.after.parts.Shoulder)
// Inner shin normals point towards the midline. Choosing the opposite
// edge of the calf would add almost a full leg width to this residual.
const innerShin=base.report.curveFit.after.parts.Shin
assert(innerShin.matched>0&&innerShin.maePx<front.height*.015)
assert.deepEqual(curves.validate(Array(37).fill(0)),Array(39).fill(0))
for(const head of [base.cage,base.head]){
 const m=engine.measured(connect(head))
 const widths=[1258,1265,1272,1271,1352].map(id=>m.at(id)[0]/m.at(1258)[0])
 assert(widths[1]>=1&&widths[1]<1.16)
 assert(widths[4]>.90&&widths[4]<.95)
 const [x0,y0]=m.at(1258),[x1,y1]=m.at(1352)
 const [x,y]=m.at(1271)
 assert(Math.abs(x-x0-(x1-x0)*(y-y0)/(y1-y0))<1e-6)
 // Behind the throat the slope starts above the clavicle. The tangent
 // moves from nearly upright to nearly horizontal over several rings.
 const arc=[1258,1265,1272,1279].map(id=>m.at(id))
 const angles=arc.slice(1).map(([x,y],i)=>Math.atan2(x-arc[i][0],arc[i][1]-y))
 assert(arc[2][1]>m.at(1271)[1]&&widths[2]>1.18)
 assert(angles[0]<.42&&angles[0]<angles[1]&&angles[1]<angles[2])
 assert(angles.slice(1).every((a,i)=>a-angles[i]<.9))
 assert(m.at(1279)[0]>1.25*m.at(1271)[0])
}
console.log('Independent shoulder and neck guides passed.')
console.log('Covered regions and scale invariance passed.')
console.log('Mirrored curves, surface objective, profile, size guards and A/T replay passed.')
