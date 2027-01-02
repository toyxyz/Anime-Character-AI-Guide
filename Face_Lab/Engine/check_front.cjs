'use strict'
const assert=require('node:assert/strict')
const {lab,compile,fit,priorDepth}=require('./face.cjs')
const {solve,validate}=require('./agent.cjs')
const f=require('./FrontExample.json')
const simple={format:f.format,points:f.points}
const one=solve(simple),other=compile(simple)
assert.deepEqual(one.mesh.p,other.mesh.p)
assert.equal(one.report.depthPrior.families,12)
assert.equal(one.report.after.profileRmsPx,null)
assert.ok(one.report.estimated.includes('profile'))
const {mesh,report}=solve(f)
assert.ok(report.after.frontRmsPx<.4)
for(const x of ['eye','mouth'])assert.equal(report.lines[x].segments.length,6)
const direct=solve({...f,depthPrior:'off'})
assert.deepEqual(direct.report.after.frontErrorPx,report.after.frontErrorPx)
assert.notEqual(direct.mesh.p.nose,mesh.p.nose)
const manual=solve({...simple,parameters:{nose:.147,lipSet:.008},lock:['socket']})
assert.equal(manual.mesh.p.nose,.147)
assert.equal(manual.mesh.p.lipSet,.008)
assert.equal(manual.mesh.p.socket,lab.base.socket)
assert.throws(()=>validate({...f,profile:[[1,2]]}))
assert.throws(()=>validate({...f,depthPrior:'bad'}))
assert.throws(()=>validate({...f,format:'face-pair/v1'}))
assert.deepEqual(compile({format:'face-lab/v1',parameters:mesh.p}).mesh.p,mesh.p)
for(const parameters of [{},{chinRound:.18},{jawArc:.008},{faceArc:.008}]){
 for(const [i,jaw] of lab.bounds.jaw.entries()){
  const ref=lab.limit({...parameters,jaw})
  for(const offset of [-.5,0,.5]){
   const points=fit.seed(200,100,100,ref)
   points.jaw[0]+=(i?1:-1)*offset // Positive offsets move outside the reachable range.
   const guess=fit.fit(points,lab.limit(parameters))
   assert.equal(guess.limited.includes('jaw'),offset>0,JSON.stringify({parameters,jaw,offset}))
   if(offset>=0)assert.ok(Math.abs(guess.p.jaw-jaw)<1e-7)
  }
 }
}
const faces=require('./library.json').faces
for(const [i,row] of faces.entries()){
 const q=fit.fit(fit.seed(320,270,208,row.p)).p
 const a=priorDepth.frontal(q,{omit:i+1}),b=priorDepth.frontal(a.p,{omit:i+1})
 assert.deepEqual(lab.surface(q).anchors,lab.surface(a.p).anchors)
 assert.ok(a.report.weights.every(([n])=>n!==i+1))
 for(const k of priorDepth.frontKeys)assert.ok(Math.abs((a.p[k]||0)-(b.p[k]||0))<1e-8,'Drift in '+k)
 assert.ok(lab.build(a.p).objs.every(o=>o.v.every(v=>v.every(Number.isFinite))))
}
console.log('Front only',faces.length,'shapes, stable landmarks and repeated estimates, RMS',report.after.frontRmsPx)
