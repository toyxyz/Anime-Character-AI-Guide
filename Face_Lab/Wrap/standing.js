// Inverse fitting for near-orthographic standing references. Shape is shared.
// The small dense solve uses the same axial and radial fields as the authoring cage.
function StandingFit(body,rig,solver){
 const curves=(typeof BodyCurves==='function'?BodyCurves:require('./curves.js'))()
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sides=['left','right']
 const avg=(a,b)=>a.map((x,i)=>(x+b[i])/2)
 const landmarks=['Shoulder','Elbow','Wrist','Hip','Knee','Ankle']
 const labels=['crown','chin','ground','pelvis','ankle',...sides.flatMap(s=>landmarks.map(k=>s+k))]
 const handMarks=sides.flatMap(s=>['Thumb','Index','Middle','Ring','Little'].flatMap(k=>[0,1,2,3].map(i=>s+k+i)))
 const sections=['rib','waist','pelvis','breast','upperArmWidth','forearmWidth','thighWidth','shinWidth','kneeWidth','ankleWidth','wristWidth','neckWidth','hand','foot','chestRelief']
 // A wrist detector typically sees the narrow cuff between the two
 // rows of carpals. Use a marker between the two rotation centres.
 function marker(skin,transforms,prefix,bone){
  const at=k=>transforms[skin.ids[prefix+k]].position
  const end=at(bone)
  if(bone==='Hand')return avg(at('Carpus'),end)
  return end
 }
 const samples=new Set([1352,1272,1279,1284,1337,573,578,1447,1462,158,403,404,407,411,415,426,427,431,1373,499,1382,522,1304,1325,1286,1313,541,545,553,532,537,507,1441,1439,1460,1419,1425,
  602,606,650,654,16,20,64,68,393,488,540,1449,12,1265,683,687,1104,268,314])
 for(const n of [0,40,395,581,626,682,690])for(let k=0;k<(n===581?10:8);k++)samples.add(n+k)
 function headMarkers(m){
  const top=m.positions.reduce((a,b)=>a[1]>b[1]?a:b)
  const chin=m.paths.filter(([tag])=>tag==='jaw').flatMap(([,line])=>line.map(i=>m.positions[i])).reduce((a,b)=>a[1]<b[1]?a:b)
  return {top,chin,neck:m.neck.map(i=>m.positions[i]).reduce((s,q)=>s.map((x,k)=>x+q[k]/m.neck.length),[0,0,0])}
 }
 function shape(low,p){
  const v=body.sample(p,samples),at=i=>v[i]
  const {top,chin,neck}=low
  const expand=q=>q.map((x,k)=>x+(x-[0,1.541,-.024][k])*(p.headSize-1))
  const pivots=p.glutes===1?v:body.pelvicAnchors(p)
  return {neckWidth:p.neckWidth,skin:rig.skeleton(i=>pivots[i]??at(i),neck),at,top:expand(top),chin:expand(chin)}
 }
 function measured(mesh,skin=rig.bind(mesh)){
  const {indices}=rig.correspondence(mesh)
  return {...headMarkers(mesh.head),skin,at:i=>mesh.positions[indices[i]],outer:body.outerSpan(mesh,indices)}
 }
 function predict(form,pose,view,sign=1){
  const {at,skin}=form,{transforms,point}=rig.evaluate(skin,pose)
  const joint=name=>transforms[skin.ids[name]].position
  const points={crown:point(form.top),chin:point(form.chin),pelvis:joint('Hips')}
  const feet=[]
  for(const [s,prefix,k] of [['left','Left',1],['right','Right',-1]]){
   const names=['UpperArm','LowerArm','Hand','UpperLeg','LowerLeg','Foot']
   landmarks.forEach((name,i)=>points[s+name]=marker(skin,transforms,prefix,names[i]))
   const [x,y,z]=at(393)
   feet.push(point([k*x,y,z],skin.ids[prefix+'Hindfoot']))
  }
  points.ground=avg(...feet)
  points.ground[1]=Math.min(feet[0][1],feet[1][1])
  points.ankle=avg(points.leftAnkle,points.rightAnkle)
  const width=(i,j)=>Math.hypot(...at(i).map((x,k)=>x-at(j)[k]))
  const depth=(i,j)=>at(i)[2]-at(j)[2]
  const [outer,forward]=form.outer??[at(1419)[0],at(1425)[2]]
  const widths=view==='side'?{rib:depth(553,545),waist:depth(507,537),pelvis:depth(1439,1460),breast:forward-at(1325)[2],chestRelief:forward-at(507)[2],foot:depth(158,431)}:
   {rib:2*at(540)[0],waist:2*at(488)[0],pelvis:2*Math.max(at(1441)[0],at(1449)[0],at(4)[0],at(12)[0]),breast:2*outer,
    upperArmWidth:width(602,606),forearmWidth:width(650,654),thighWidth:width(16,20),shinWidth:width(64,68),
    kneeWidth:at(44)[0]-at(40)[0],ankleWidth:at(399)[0]-at(395)[0],wristWidth:width(683,687),
    neckWidth:2*at(1265)[0]*(form.neckWidth??1),hand:width(682,1104),foot:at(268)[0]-at(314)[0]}
  for(const [k,[x,y,z]] of Object.entries(points))points[k]=[view==='side'?sign*z:x,-y]
  return {points,widths}
 }
 // A single, upright template is registered against the measured height.
 // A reference may hold its arms at a different angle. Treat each visible
 // segment as a ruler and leave the wrist out of the camera calibration.
 function register(model,obs,view='front'){
  const rows=Object.entries(obs.points),side=view==='side',src=obs.points
  const extent=src.ground[1]-src.crown[1]
  const scale=extent/Math.max(1e-9,model.points.ground[1]-model.points.crown[1])
  const ty=src.ground[1]-scale*model.points.ground[1]
  const offsets=[]
  for(const k of ['crown','chin','pelvis','ankle']){
   if(src[k])offsets.push([src[k][0]-model.points[k][0]*scale,src[k][2]])
  }
  for(const k of ['Shoulder','Hip','Knee','Ankle']){
   const keys=sides.map(s=>s+k).filter(k=>src[k])
   if(!side&&keys.length!==2)continue
   for(const key of keys)offsets.push([src[key][0]-model.points[key][0]*scale,src[key][2]])
  }
  const center=offsets.map(p=>p[0]).sort((a,b)=>a-b)[Math.floor(offsets.length/2)]
  let sum=0,tx=0
  for(const [x,w] of offsets){
   const wt=w*Math.min(1,.032*extent/Math.max(1e-8,Math.abs(x-center)))
   tx+=x*wt;sum+=wt
  }
  tx/=sum
  const points={},widths={}
  for(const [k,p] of Object.entries(model.points))points[k]=[tx+p[0]*scale,ty+p[1]*scale]
  for(const [k,v] of Object.entries(model.widths))widths[k]=v*scale
  const errors={},residual=[],tissueRows=[]
  let score=0,weight=0
  const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
  for(const [k,[x,y,w]] of rows){
   const u=k==='ground'?0:points[k][0]-x,v=points[k][1]-y
   const e=Math.hypot(u,v)
   errors[k]=e;score+=w*e*e;weight+=w
   const gain=Math.sqrt(w)/extent
   if(/Elbow|Wrist/.test(k)){
    if(side)continue
    const s=k.startsWith('left')?'left':'right'
    const parent=k.endsWith('Wrist')&&src[s+'Elbow']?s+'Elbow':s+'Shoulder'
    if(!src[parent])continue
    const length=distance(src[k],src[parent])
    const confidence=Math.sqrt(Math.min(w,src[parent][2]))
    residual.push((distance(points[k],points[parent])-length)*confidence/extent)
    continue
   }
   // Neither leg separation nor a turned profile identifies pelvis width.
   // Under a coat even the hip landmarks have more uncertainty than a
   // measured section. Use them only as a weak fallback.
   if(!side&&k.endsWith('Shoulder'))residual.push(u*gain)
   if(!side&&k.endsWith('Hip')&&!obs.widths.pelvis)residual.push(u*gain*.32)
   if(k!=='ground'&&k!=='crown'&&k!=='chin')residual.push(v*gain)
  }
  // Signed knee offset relative to the hip-to-ankle chord. It is
  // invariant to a change in leg spread and does not measure leg girth.
  if(!side)for(const s of sides){
   const chain=['Hip','Knee','Ankle'].map(k=>s+k)
   if(chain.some(k=>!src[k]||src[k][2]<.24))continue
   const offset=p=>{
    const [[u,v],[x,y],[a,b]]=chain.map(k=>p[k])
    return ((x-u)*(b-v)-(y-v)*(a-u))/Math.max(1e-6,distance([u,v],[a,b]))
   }
   const confidence=Math.min(...chain.map(k=>src[k][2]))
   if(distance(src[s+'Hip'],src[s+'Ankle'])>.15*extent&&Math.abs(offset(src))<.05*extent)
    residual.push((offset(points)-offset(src))*Math.sqrt(confidence)/extent)
  }
  for(const [k,[px,w]] of Object.entries(obs.widths)){
   if(widths[k]===undefined)continue
   // Deliberate section measurements (weight 1) should distinguish
   // similarly deep profiles with different cage and tissue dimensions.
   // No automatic section receives that level of confidence.
   const broad=(k==='pelvis'||k==='breast')&&px>.26*extent&&w>=.5
   const distal=k.endsWith('Width')||k==='foot'||k==='hand'
   const priority=(broad?1.8:distal?1.35:.92)+2.8*clamp((w-.7)/.3,0,1)
   if(k==='breast'||k==='chestRelief')tissueRows.push(residual.length)
   residual.push((widths[k]-px)*Math.sqrt(w)*priority/extent)
  }
  const headFraction=p=>(p.chin[1]-p.crown[1])/Math.max(1e-7,p.ground[1]-p.crown[1])
  const strength=Math.min(obs.points.crown[2],obs.points.chin[2],obs.points.ground[2])
  residual.push((headFraction(points)-headFraction(obs.points))*(strength>=.98?6.5:3.9*strength)*(side?.54:1))
  return {points,widths,errors,scale,translation:[tx,ty],extent,residual,tissueRows,rms:Math.sqrt(score/weight),relative:Math.sqrt(score/weight)/extent}
 }
 function clean(obs,view){
  if(!obs||!obs.points||typeof obs.points!=='object')throw Error('Missing view landmarks.')
  const p={},q={}
  const check=(value,keys,k,n)=>{
   if(!keys.includes(k)||!Array.isArray(value)||![n,n+1].includes(value.length)||
      !value.every(v=>Number.isFinite(v)&&Math.abs(v)<1e7)||(n===1&&value[0]<=0))throw Error('Invalid standing measurement.')
   const w=value[n]??1
   if(w<0||w>1)throw Error('Confidence must be between 0 and 1.')
   return [...value.slice(0,n),w]
  }
  for(const [k,v] of Object.entries(obs.points)){
   const mark=check(v,labels,k,2)
   if(mark[2]>0)p[k]=mark
  }
  for(const [k,v] of Object.entries(obs.widths??{})){
   const mark=check(v,sections,k,1)
   if(mark[1]>0)q[k]=mark
  }
  if(!p.crown||!p.chin||!p.ground||p.ground[1]-p.chin[1]<5||p.chin[1]-p.crown[1]<4)
   throw Error('Mark the crown, chin and ground in descending order.')
  const result={points:p,widths:q,direction:obs.direction??1}
  if(obs.covered!==undefined)result.covered=curves.coverage(obs.covered,view)
  if(obs.curves!==undefined)result.curves=curves.clean(obs.curves,view)
  if(obs.hands!==undefined){
   if(!obs.hands||typeof obs.hands!=='object'||Array.isArray(obs.hands))throw Error('Check the hand landmarks.')
   result.hands={}
   for(const [k,v] of Object.entries(obs.hands)){
    const mark=check(v,handMarks,k,2)
    if(mark[2]>0)result.hands[k]=mark
   }
  }
  if(![1,-1].includes(result.direction))throw Error('Use direction 1 or -1.')
  for(const k of ['width','height'])if(Number.isSafeInteger(obs[k])&&obs[k]>0&&obs[k]<=100000)result[k]=obs[k]
  return result
 }
 // Agent edits are sparse, in source pixels. Never replace a good estimate
 // from the other view, or silently ignore a typo in an override.
 function edit(input,patch){
  const object=v=>v&&typeof v==='object'&&!Array.isArray(v)
  const out={...input}
  if(!object(patch))throw Error('Supply a front or side correction object.')
  for(const [view,changes] of Object.entries(patch)){
   if(!['front','side'].includes(view)||!input[view]||!object(changes))throw Error('Check the correction view.')
   const obs={...input[view]}
   for(const [key,values] of Object.entries(changes)){
    if(key==='direction'&&view==='side'){obs.direction=values;continue}
    if(key==='covered'){obs.covered=curves.coverage(values,view);continue}
    if(key==='curves'&&object(values)){
     obs.curves={...obs.curves}
     for(const [k,v] of Object.entries(values)){
      const old=obs.curves[k]
      if(!Object.hasOwn(curves.keys(view),k)||!object(v)||Object.keys(v).some(f=>!['locked','enabled','points'].includes(f)))
       throw Error('Unknown body curve or curve property.')
      if(old?.locked&&v.locked!==false)throw Error('Unlock the curve before editing it.')
      obs.curves[k]={...old,...v}
     }
     continue
    }
    if(!['points','widths','hands'].includes(key)||!object(values))throw Error('Correct points, hands or widths in pixels.')
    obs[key]={...obs[key]}
    for(const [name,v] of Object.entries(values)){
     if(!(key==='points'?labels:key==='hands'?handMarks:sections).includes(name))throw Error('Unknown observation '+name)
     if(v===null)delete obs[key][name]
     else obs[key][name]=v
    }
   }
   out[view]=clean(obs,view)
  }
  return out
 }
 // Measure directions in the front image before estimating any lengths.
 // A single set of mirrored angles keeps the head upright, both knees
 // extended and both soles level. The profile only supplies dimensions.
 function fitStance(form,front,requested='auto',locked=false){
  if(!['auto','A','T'].includes(requested))throw Error('Choose auto, A or T for the standing stance.')
  const src=front.points,H=src.ground[1]-src.crown[1]
  const neutral=predict(form,{},'front').points
  const direction=(p,q,sign)=>Math.atan2(sign*(q[0]-p[0]),q[1]-p[1])*180/Math.PI
  const rest=(a,b)=>direction(neutral['left'+a],neutral['left'+b],1)
  const arms=[],legs=[],ignored=[]
  for(const side of sides){
   const sign=side==='left'?1:-1
   const get=k=>src[side+k],sure=p=>p&&p[2]>=.25
   const [a,e,w,h,k,t]=landmarks.map(get)
   const span=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])/H
   const valid=(p,q,lo,hi)=>sure(p)&&sure(q)&&span(p,q)>lo&&span(p,q)<hi
   const angle=(p,q)=>direction(p,q,sign)
   const full=valid(a,w,.075,.54),upper=valid(a,e,.036,.32),lower=valid(e,w,.035,.30)
   const bent=upper&&lower&&Math.abs(angle(a,e)-angle(e,w))>29
   if(!bent&&(full||upper)){
    const end=full?w:e,theta=angle(a,end)
    if(theta>=8&&theta<=105){
     arms.push({side,theta,w:Math.min(a[2],end[2])*(full?1:.56),
      up:upper&&lower?angle(a,e):null,down:upper&&lower?angle(e,w):null})
    }else ignored.push(side+'Arm')
   }else if(sure(e)||sure(w))ignored.push(side+'Arm')
   const long=valid(h,t,.15,.78),short=valid(h,k,.07,.45),calf=valid(k,t,.06,.43)
   if(long||short||calf){
    const p=long||short?h:k,q=long||!short?t:k,theta=angle(p,q)
    if(theta>=-9&&theta<=23&&!(short&&calf&&Math.abs(angle(h,k)-angle(k,t))>18)){
     const bind=long?rest('Hip','Ankle'):short?rest('Hip','Knee'):rest('Knee','Ankle')
     legs.push({side,theta:theta-bind,w:Math.min(p[2],q[2])*(long?1:.55)})
    }else ignored.push(side+'Leg')
   }
  }
  // Incompatible directions are often a bent arm or a prop. Prefer
  // strong unilateral evidence to averaging a down arm with a T arm.
  const agree=(rows,limit)=>{
   if(rows.length<2||Math.abs(rows[0].theta-rows[1].theta)<=limit)return rows
   const [p,q]=rows.slice().sort((a,b)=>b.w-a.w)
   if(p.w>q.w*1.55)return [p]
   return []
  }
  const pair=agree(arms,18),feet=agree(legs,10)
  const mean=(rows,k)=>rows.reduce((s,p)=>s+p.w*p[k],0)/rows.reduce((s,p)=>s+p.w,0)
  const alpha=pair.length?mean(pair,'theta'):null
  const source=alpha==null?null:alpha>=75?'T':'A'
  const stance=requested==='auto'?source??'A':requested
  const pose={...rig.poses[stance]},t=stance==='T'
  const rows=pair.filter(q=>q.up!=null)
  const target=source===stance?clamp(alpha,t?84:13,t?96:66):null
  const elbowDelta=rows.length?mean(rows,'down')-mean(rows,'up'):null
  if(!locked&&feet.length){
   const spread=clamp(mean(feet,'theta'),-3.5,15)
   if(Math.abs(spread)>.1){pose.hipSpread=spread;pose.footLevel=-spread}
  }
  const info={requested,source,stance,locked,armAngle:alpha,target,elbowDelta,
   usedArms:locked||source!==stance?[]:pair.map(q=>q.side),usedLegs:locked?[]:feet.map(q=>q.side),
   ignored,ambiguous:arms.length>pair.length||legs.length>feet.length}
  const initial=bindStance(form,front,{info,pose,stance})
  info.initial={...initial}
  return {pose:initial,stance,info}
 }
 // Re-express the initial *image* directions on the fitted pivots.
 // The body fit can change the shoulder socket and the neutral wrist
 // line. This changes local Euler angles even at the same A/T target.
 function bindStance(form,front,fit){
  const {info,stance}=fit
  if(info.locked)return fit.pose
  const q=predict(form,{},'front').points,src=front.points
  const pose={...fit.pose},rad=Math.PI/180
  const theta=(p,r)=>Math.atan2(r[0]-p[0],r[1]-p[1])/rad
  // A requested T without horizontal source arms uses the actual
  // shoulder, elbow and wrist pivots to make the arm span level.
  if(info.usedArms.length||stance==='T'){
   const a=q.leftShoulder,e=q.leftElbow,w=q.leftWrist,t=stance==='T'
   const hi=t?6:10
   const delta=info.usedArms.length?info.elbowDelta:0
   const bend=delta==null?0:clamp(delta-theta(e,w)+theta(a,e),-hi,hi)
   if(Math.abs(bend)>.08)pose.elbowSide=bend
   else delete pose.elbowSide
   const f=(pose.elbowSide??0)*rad,x=w[0]-e[0],y=w[1]-e[1]
   const wrist=[e[0]+x*Math.cos(f)+y*Math.sin(f),e[1]-x*Math.sin(f)+y*Math.cos(f)]
   pose.armRaise=clamp((info.target??90)-theta(a,wrist),-39,54)
  }
  if(info.usedLegs.length===2&&src.leftAnkle&&src.rightAnkle){
   const a=q.leftHip,t=q.leftAnkle
   const radius=Math.hypot(t[0]-a[0],t[1]-a[1])
   const ankles=.5*(src.leftAnkle[0]-src.rightAnkle[0])
   const H=src.ground[1]-src.crown[1]
   const weight=Math.min(src.leftAnkle[2],src.rightAnkle[2])
   // Spacing at the soles is a pose cue. Do not widen the pelvis
   // to match it. Bound the correction if the hip was occluded.
   if(weight>=.5&&ankles>0&&ankles<.225*H&&radius>1e-6){
    const spread=pose.hipSpread??0
    const target=ankles*(q.ground[1]-q.crown[1])/H
    const angle=Math.asin(clamp((target-a[0])/radius,-1,1))/rad-theta(a,t)
    const next=clamp(spread+weight*clamp(angle-spread,-3,3),-3.5,15)
    if(Math.abs(next)>.1){pose.hipSpread=next;pose.footLevel=-next}
    else {delete pose.hipSpread;delete pose.footLevel}
   }
  }
  return pose
 }
 // Interpolate priors in head-count space, independent of actual height.
 function prior(markers,front){
  const {crown,chin,ground}=front.points
  const target=clamp((ground[1]-crown[1])/(chin[1]-crown[1]),1.52,12.5)
  const base=body.styles
  const rows=[[1.55,{...base.SD,headSize:4.23,arm:.42,leg:.36,torso:.56}],[2,base.SD],[3.3,base.Compact],
   [5.4,{headSize:1.26,frame:.95,torso:.94,leg:.89,arm:.91,breast:.58}],[7.6,base.Regular],[9,base.Tall],[12,{...base.Tall,headSize:.86,leg:1.68,arm:1.28}]]
  const i=Math.max(1,rows.findIndex(([n])=>n>=Math.min(12,target)))
  const [a,u]=rows[i-1],[b,v]=rows[i]
  const t=clamp((target-a)/(b-a),0,1)
  const p={...body.defaults}
  for(const k in p)p[k]=(u[k]??p[k])*(1-t)+(v[k]??p[k])*t
  const span=k=>{
   const a=front.points['left'+k],b=front.points['right'+k]
   return a&&b?Math.abs(a[0]-b[0])/(ground[1]-crown[1]):0
  }
  if(span('Shoulder')>.26&&span('Hip')>.145&&target>3){
   // A wide, short torso needs a different starting cage from a compact
   // head-driven style. Keep width and leg length independently editable.
   Object.assign(p,base.Broad,{frame:1.16,shoulder:1.38,waist:1.54,pelvis:1.28,
    leg:.58,arm:.86,armWidth:1.55,legWidth:1.37,hand:1.32,foot:1.28,neck:.7})
  }
  // A wide pelvis hidden by a single garment is poor evidence for
  // narrow legs. Use a proportionate start and leave these as priors
  // until separate limb sections are supplied.
  const hip=front.widths.pelvis
  if(hip?.[1]>=.46&&target>4){
   const extra=clamp((hip[0]/(ground[1]-crown[1])-.255)/.15,0,1)
   if(extra>0){
    p.waist+=.73*extra
    p.thighWidth+=.87*extra
    p.kneeWidth+=.86*extra
    p.shinWidth+=.77*extra
    p.ankleWidth+=.55*extra
    p.upperArmWidth+=.35*extra
    p.wristWidth+=.16*extra
   }
  }
  const form=shape(markers,p)
  p.headSize=clamp(p.headSize*(form.chin[1]-form.at(393)[1])/((target-1)*(form.top[1]-form.chin[1])),.79,5.8)
  return p
 }

 // Damped Gauss-Newton in units of each control's prior deviation.
 function minimize(x,residual,iterations){
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0)
  let r=residual(x),score=dot(r,r),damping=.00006
  for(let pass=0;pass<iterations;pass++){
   const J=x.map((v,i)=>{
    const trial=x.slice()
    trial[i]+=.004
    return residual(trial).map((s,j)=>(s-r[j])/.004)
   })
   const A=J.map((a,i)=>J.map((b,j)=>dot(a,b)+(i===j?damping:0)).concat(-dot(a,r)))
   // Positive diagonal regularization keeps unconstrained joints stable.
   for(let i=0;i<x.length;i++){
    const scale=A[i][i]
    for(let k=i;k<=x.length;k++)A[i][k]/=scale
    for(let j=0;j<x.length;j++)if(j!==i){
     const s=A[j][i]
     for(let k=i;k<=x.length;k++)A[j][k]-=s*A[i][k]
    }
   }
   const next=x.map((v,i)=>v+clamp(A[i].at(-1),-1.35,1.35))
   const test=residual(next),cost=dot(test,test)
   if(cost>=score){damping*=5;continue}
   const change=score-cost
   score=cost;x=next;r=test
   if(change<1e-9)break
   damping=Math.max(.000001,damping*.4)
  }
  return x
 }
 // Transfer normalized preset proportions to unobserved regions only.
 // Medians are dimensionless ratios to shoulder-to-ankle height. Blend
 // gradually toward the dedicated SD cage as the head fraction increases.
 function fillCovered(markers,front,side,start,seed,guide){
  const covered=new Set(front.covered??[])
  const profile=new Set(side?.covered??[])
  if(!covered.size&&!profile.size)return
  const {ground,chin,crown}=front.points
  const heads=(ground[1]-crown[1])/(chin[1]-crown[1])
  const weight=clamp((heads-3.4)/3,0,1)
  const {points:p,widths}=predict(shape(markers,start),{},'front')
  const L=p.leftAnkle[1]-p.leftShoulder[1]
  const applied={},protect=[]
  function set(key,mult){
   start[key]=seed?.[key]??start[key]*mult
   applied[key]=start[key]
  }
  const relative=(measured,target,gain)=>1+weight*gain*(clamp(target*L/Math.max(.001,measured),.68,1.48)-1)
  const size=(key,ratio,gain=.36)=>set(key,relative(widths[key],ratio,gain))
  const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
  if(covered.has('neck'))set('neckWidth',1)
  if(guide?.partial)start.shoulder*=relative(2*p.leftShoulder[0],.1691,.53)
  if(covered.has('shoulder')||guide&&!guide.exposed){
   set('shoulder',relative(2*p.leftShoulder[0],.1691,.78))
   protect.push('shoulder')
  }
  if(covered.has('upperArm')){
   set('upperArm',relative(distance(p.leftShoulder,p.leftElbow),.1892,.64))
   size('upperArmWidth',.0565)
   protect.push('upperArmWidth')
  }
  if(covered.has('forearm')){
   set('forearm',relative(distance(p.leftElbow,p.leftWrist),.1792,.67))
   size('forearmWidth',.0514)
   set('wristWidth',1)
   protect.push('forearmWidth')
  }
  if(covered.has('forearm')&&covered.has('upperArm'))protect.push('armAxis')
  if(covered.has('rib')){
   for(const k of ['rib','waist'])if(!side?.widths[k])set(k,1)
   if(!side||profile.has('rib'))protect.push('rib','waist')
  }
  if(covered.has('bust')&&(!side||profile.has('bust')))protect.push('breast')
  if(covered.has('hip')){
   if(!side?.widths.pelvis)set('pelvis',relative(2*p.leftHip[0],.1324,.7))
   if(!side||profile.has('hip'))protect.push('pelvis','glutes')
  }
  if(covered.has('thigh')){
   size('thighWidth',.1274,.25)
   set('kneeWidth',1)
   if(!side||profile.has('thigh'))protect.push('thighWidth','kneeWidth')
  }
  if(covered.has('calf')){
   size('shinWidth',.0827)
   set('ankleWidth',1)
   if(!side||profile.has('calf'))protect.push('shinWidth')
  }
  if(covered.has('foot')&&!side?.widths.foot)set('foot',1)
  if(covered.has('hand'))set('hand',1)
  return {front:[...covered],side:[...profile],heads,scale:1,armScale:1,legScale:1,profileWeight:weight,applied,protect}
 }
 // Derive every transfer from the fitted surface in template space.
 // This cancels the export height and keeps horizontal and axial scales separate.
 function surfaceSections(form,unit=1){
  const {at}=form,w=predict(form,{},'front').widths
  const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
  const mid=(i,j)=>avg(at(i),at(j))
  const root=mid(573,578),elbow=mid(626,630),wrist=mid(682,686)
  return Object.fromEntries(Object.entries({...w,shoulder:2*at(578)[0],
   upperArm:length(root,elbow),forearm:length(elbow,wrist),
   trunk:root[1]-at(4)[1],leg:at(4)[1]-mid(395,399)[1],
   stature:form.chin[1]-at(393)[1]}).map(([k,v])=>[k,v/unit]))
 }
 function relativeFit(preset,ref,fit,front,side,locked,params){
  const ratios={},links={}
  const evidence={upperArmWidth:'Upper',forearmWidth:'Forearm',thighWidth:'Thigh',shinWidth:'Calf',
   kneeWidth:'Knee',pelvis:'Hip',waist:'Rib',neckWidth:'Neck',shoulder:front.curves?.Shoulder?'Shoulder':'Upper'}
  const seen=k=>{
   const c=front.curves?.[evidence[k]]
   return locked.has(k)||front.widths[k]?.[1]>=.25||side?.widths[k]?.[1]>=.4||
    c?.enabled&&c.points.filter(p=>p[2]>=.28).length>=2
  }
  for(const k in ref)if(!Object.hasOwn(preset.applied,k)&&seen(k))ratios[k]=fit[k]/ref[k]
  const median=values=>{
   const a=values.sort((a,b)=>a-b)
   return (a[(a.length-1)>>1]+a[a.length>>1])/2
  }
  const breadth=['rib','waist','pelvis','shoulder']
  const arms=['upperArmWidth','forearmWidth','wristWidth']
  const legs=['thighWidth','kneeWidth','shinWidth','ankleWidth']
  const choose=(keys,base)=>{const a=keys.filter(k=>ratios[k]>0);return a.length?median(a.map(k=>ratios[k])):base}
  const linear=fit.stature/ref.stature
  const trunk=choose(breadth,choose([...arms,...legs],linear))
  const arm=choose(arms,trunk),leg=choose(legs,trunk)
  const axial=median([linear,fit.trunk/ref.trunk,fit.leg/ref.leg])
  const out={...params}
  for(const k in preset.applied){
   if(locked.has(k)||!(ref[k]>0&&fit[k]>0))continue
   let neighbours=breadth,base=trunk
   if(k==='upperArm'||k==='forearm'){
    const other=k==='upperArm'?'forearm':'upperArm'
    neighbours=[]
    if(!Object.hasOwn(preset.applied,other)&&seen(other+'Width')){
     ratios[other]=fit[other]/ref[other];neighbours=[other]
    }
    base=axial
   }else if(arms.includes(k)||k==='hand'){
    neighbours=k==='upperArmWidth'?['forearmWidth']:k==='forearmWidth'?['upperArmWidth']:
     k==='hand'?['wristWidth','forearmWidth']:['forearmWidth']
    base=arm
   }else if(legs.includes(k)||k==='foot'){
    neighbours=k==='thighWidth'?['kneeWidth','shinWidth']:k==='shinWidth'?['kneeWidth','thighWidth']:
     k==='kneeWidth'?['thighWidth','shinWidth']:['ankleWidth','shinWidth']
    base=leg
   }else if(k==='neckWidth'||k==='shoulder')neighbours=['rib','shoulder','neckWidth']
   else if(k==='pelvis')neighbours=['waist','rib']
   const anchors=neighbours.filter(n=>ratios[n]>0)
   let factor=choose(neighbours,base)
   const collar=k==='shoulder'||k==='neckWidth'
   // Adjacent sections can transfer their full relative change. Keep
   // a distant measurement from dominating a different body region.
   if(!collar&&!anchors.length&&k!=='upperArm'&&k!=='forearm'){
    const local=arms.includes(k)||k==='hand'?arms:legs.includes(k)||k==='foot'?legs:breadth
    anchors.push(...local.filter(n=>ratios[n]>0))
    if(!anchors.length){
     anchors.push(...[...breadth,...arms,...legs].filter(n=>ratios[n]>0))
     factor=Math.sqrt(factor*linear)
    }
   }
   // The shoulder prior was measured between upper-arm pivots. Transfer
   // frame scale conservatively, never copy a calf or sleeve thickness.
   if(collar){
    const share=k==='shoulder'?.45:.34
    factor=linear*Math.pow(choose(anchors,linear)/linear,share)
   }
   const target=ref[k]*factor
   // Bound a single correction when the measured section is degenerate.
   out[k]=params[k]*clamp(target/fit[k],.56,1.8)
   links[k]={anchors:anchors.length?anchors:['stature'],factor,target,measured:fit[k]}
  }
  return {params:out,links,scale:trunk,armScale:arm,legScale:leg}
 }
 function solve(low,input,options={},refine=false){
  if(!input?.front)throw Error('Provide front view measurements.')
  const markers=headMarkers(low)
  const observations={front:clean(input.front,'front')}
  if(input.side)observations.side=clean(input.side,'side')
  const original={}
  for(const [view,obs] of Object.entries(observations)){
   original[view]=clean(obs,view)
   curves.filter(obs)
   if(obs.covered?.length)obs.curves??={}
  }
  const {front,side}=observations
  // Reviewed perimeter spans feed the volumetric cage before local detail.
  for(const [name,key] of [['Bust','breast'],['Hip','pelvis'],['Rib','waist']]){
   const c=front.curves?.[name]
   if(!c?.enabled||front.widths[key]?.[1]===1)continue
   const point=key==='waist'?c.points.at(-1):c.points.reduce((a,b)=>a[0]>b[0]?a:b)
   const span=2*(point[0]-front.points.ground[0])
   if(point[2]>.75&&point[2]>(front.widths[key]?.[1]??0)&&span>0)front.widths[key]=[span,point[2]]
  }
  // Measure reviewed opposing arcs perpendicular to the limb. Ankle and
  // wrist midpoints can replace a missing landmark without posing digits.
  for(const [a,b,key,joint] of [['Upper','Axilla','upperArmWidth'],['Forearm','Flexor','forearmWidth','Wrist'],
                                ['Thigh','Adductor','thighWidth'],['Calf','Shin','shinWidth','Ankle']]){
   const outer=front.curves?.[a],inner=front.curves?.[b]
   if(!outer?.enabled||!inner?.enabled)continue
   const edge=curves.sample(outer,10),across=curves.sample(inner,10)
   const sections=[]
   for(const [x,y,w] of edge.slice(Math.floor(edge.length*.26),Math.ceil(edge.length*.66))){
    if(w<.76)continue
    const d=across.map(([u,v,q])=>[Math.hypot(u-x,v-y),Math.min(w,q)]).sort((a,b)=>a[0]-b[0])[0]
    if(d[1]>.75&&d[0]>0)sections.push(d)
   }
   if(sections.length>=3&&!front.widths[key]){
    sections.sort((a,b)=>a[0]-b[0])
    front.widths[key]=sections[Math.floor(sections.length/2)]
   }
   if(!joint)continue
   const [x,y,w]=edge.at(-1),[u,v,q]=across.at(-1),cx=front.points.ground[0],weight=Math.min(w,q)
   if(weight<.76||x<=u)continue
   const widthKey=joint==='Wrist'?'wristWidth':'ankleWidth'
   front.widths[widthKey]??=[Math.hypot(x-u,y-v),weight]
   for(const s of sides)front.points[s+joint]??=[cx+(s==='left'?1:-1)*((x+u)/2-cx),(y+v)/2,weight]
  }
  const fixed=body.normalize(options.body)
  if(options.lock!==undefined&&!Array.isArray(options.lock))throw Error('Use an array of locked measurements.')
  if(options.pose!==undefined||options.sidePose!==undefined||options.lockPose!==undefined&&typeof options.lockPose!=='boolean')
   throw Error('Use A or T for fitting. Edit other joint angles separately after fitting.')
  const useSurface=!!(front.curves||side?.curves)
  const guide=useSurface?curves.reference(front):null
  if(guide?.section){
   const [x,,weight]=guide.section
   if(weight>(front.widths.neckWidth?.[1]??0))front.widths.neckWidth=[2*(x-front.points.ground[0]),weight]
  }
  const axis=guide?.direction??front
  const start=prior(markers,guide?.surface??front)
  const preset=fillCovered(markers,front,side,start,options.body,guide)
  if(options.body)Object.assign(start,options.body)
  if(options.heightCm!==undefined)start.heightCm=options.heightCm
  const controls=[]
  const lock=new Set(options.lock??[])
  for(const key of lock){
   if(!Object.hasOwn(fixed,key))throw Error('Unknown locked body measurement.')
   if(key!=='heightCm')start[key]=fixed[key]
  }
  const params=body.normalize(start)
  if(guide&&!lock.has('contour')&&!lock.has('neckWidth')&&!params.contour){
   params.contour=Array(39).fill(0)
   params.contour[37]=guide.taper
  }
  const templateParams={...params,heightCm:0}
  const {pose,stance,info:poseFit}=fitStance(shape(markers,params),axis,options.stance,options.lockPose??false)
  const profilePose={...pose}
  const vars=(key,sigma,lo,hi)=>{
   if(lock.has(key))return
   controls.push({key,sigma,start:params[key],lo:Math.min(lo,params[key]),hi:Math.max(hi,params[key])})
  }
  vars('headSize',params.headSize*.22,.73,6)
  vars('neck',.34,.32,1.85)
  vars('torso',.24,.53,1.7)
  const count=(key,limit=.24)=>sides.filter(s=>(guide?.surface??front).points[s+key]?.[2]>=(guide ? .09 : limit)).length
  if(guide?guide.exposed:count('Shoulder'))vars('shoulder',.26,.57,1.85)
  if(count('Hip'))vars('pelvis',.32,.55,3.2)
  if(count('Wrist')||count('Elbow'))vars('arm',params.arm*.25,.33,2.4)
  vars('leg',params.leg*.25,.34,2.5)
  if(count('Elbow'))for(const k of ['upperArm','forearm'])vars(k,.15,.54,1.65)
  if(sides.some(s=>['Hip','Knee','Ankle'].every(k=>(guide?.surface??front).points[s+k]?.[2]>=.24)))
   vars('kneeSpacing',.28,.42,1.58)
  if(count('Knee'))for(const k of ['thigh','shin'])vars(k,.17,.54,1.65)
  for(const k of sections){
   if(k==='chestRelief'||(k==='pelvis'&&count('Hip'))||!(front.widths[k]||side?.widths[k]||(k==='breast'&&side?.widths.chestRelief)))continue
   if(k==='breast')vars(k,1.4,0,8)
   else if(k==='pelvis')vars(k,.32,.55,3.2)
   else if(k==='waist'||k==='rib')vars(k,.32,.48,2.5)
    else vars(k,.32,.44,2.6)
  }
  if(side?.widths.pelvis)vars('glutes',1,0,9)

  const projections=(form,frontPose=pose,sidePose=profilePose)=>Object.fromEntries(Object.entries(observations).map(([key,obs])=>
   [key,register(predict(form,key==='front'?frontPose:sidePose,key,obs.direction),obs,key)]))
  // Shape pass. Register with crown, chin and soles only. No joint
  // reprojection row enters either the cage or subdivision objective.
  const objective=form=>{
   if(!guide)return projections(form)
   const result={}
   for(const [view,obs] of Object.entries(observations)){
    const {crown,chin,ground}=obs.points
    const camera=register(predict(form,{},view,obs.direction),{...obs,points:{crown,chin,ground}},view)
    if(view==='front')camera.residual.push(...guide.residual(form,camera))
    result[view]=camera
   }
   return result
  }
  const seed=shape(markers,params)
  const template=projections(seed,rig.poses[stance],rig.poses[stance])
  const baseline=projections(seed)
  let calibration,volumeResponse
  // The outer silhouette is a sum of a rib arc and two soft tissue
  // displacements. Its width must never be evidence for the rib arc.
  // Fit the frame and cage first. Freeze both before
  // estimating volume, including on the post-subdivision pass.
  const tissue=controls.findIndex(c=>c.key==='breast')
  const residual=(x,volume)=>{
   controls.forEach(({key,start,sigma,lo,hi},i)=>{params[key]=clamp(start+x[i]*sigma,lo,hi)})
   const model=shape(markers,params)
   if(volume&&volumeResponse){
    const [x,z]=volumeResponse(params.breast)
    model.at(1419)[0]+=x
    model.at(1425)[2]+=z
   }
   const prediction=objective(model)
   const r=[]
   for(const [k,v] of Object.entries(prediction))for(let i=0;i<v.residual.length;i++){
    if(v.tissueRows.includes(i)!==volume)continue
    const d=v.residual[i]+(calibration?.[k][i]??0)
    const h=k==='front'?.026:.018
    r.push(Math.abs(d)<h||i===v.residual.length-1?d:Math.sign(d)*Math.sqrt(2*h*Math.abs(d)-h*h))
   }
   return r.concat(x.map((v,i)=>{
    if((i===tissue)!==volume)return 0
    const {key}=controls[i]
    // A stable posterior arc is evidence of depth. Avoid pulling a
    // well-observed soft layer back into the narrower pelvic frame.
    if(key==='glutes'&&side?.widths.pelvis?.[1]>=.5)
     return v*(side.widths.pelvis[1]===1?.00035:.00105)
    const measured=(front.widths[key]?.[1]===1||side?.widths[key]?.[1]===1||(key==='breast'&&side?.widths.chestRelief?.[1]===1))
    // On isolated silhouettes, width grows slowly beyond the last volume
    // key. A fixed penalty can pull even a well-defined large outline
    // back toward the prior. Retain the prior on weak clothing edges.
    const proof=volume?Math.max(front.widths.breast?.[1]??0,side?.widths.breast?.[1]??0,side?.widths.chestRelief?.[1]??0):0
    const section=front.widths[key]?.[1]??0
    return v*(measured?(volume?.0006:.0014):proof>=.46?.0018:section>=.46?.0038:section>=.35?.0065:.009)
   }))
  }
  function fitStages(x,iterations){
   for(const volume of [false,true]){
    const ids=x.map((_,i)=>i).filter(i=>(i===tissue)===volume)
    if(!ids.length)continue
    const step=values=>{
     ids.forEach((i,j)=>x[i]=values[j])
     return residual(x,volume)
    }
    step(minimize(ids.map(i=>x[i]),step,iterations))
   }
   return x
  }
  const x=fitStages(controls.map(()=>0),12)
  // Fairing and Catmull-Clark change section widths and crown height.
  // Re-linearize at the actual connected, refitted surface. Estimate the
  // local bias in camera residuals so centimetres never enter the solve.
  if(refine&&controls.length){
   const candidate=body.fit(low,params,'final')
   if(!candidate.adjusted){
    const actual=objective(measured(solver.connect(candidate)))
    const fast=objective(shape(markers,params))
    calibration=Object.fromEntries(Object.keys(actual).map(key=>[key,
     actual[key].residual.map((d,i)=>d-fast[key].residual[i])]))
    if(tissue>=0)volumeResponse=body.volumeResponse({...params})
    fitStages(x,7)
   }
  }
  if(preset){
   const ref=surfaceSections(shape(markers,templateParams))
   const fit=surfaceSections(shape(markers,params))
   const {params:updated,...info}=relativeFit(preset,ref,fit,front,side,lock,params)
   Object.assign(params,updated);Object.assign(preset,info)
  }
  // The wrist and ankle remain the pivots. Scale the complete template
  // extremity, without moving individual fingers or toes.
  const minimums={},sizes=predict(shape(markers,params),pose,'front').widths
  const {ground,crown,chin}=front.points
  const compact=useSurface?clamp((4-(ground[1]-crown[1])/(chin[1]-crown[1]))/2,0,1):0
  for(const [name,min] of [['hand',Math.max((2.08+.67*compact)*sizes.forearmWidth,3.05*sizes.wristWidth)],
                         ['foot',Math.max((.68+.23*compact)*sizes.shinWidth,1.23*sizes.ankleWidth)]]){
   if(lock.has(name)||sizes[name]>=min)continue
   minimums[name]={requested:params[name],applied:Math.min(3.6,params[name]*min/Math.max(1e-6,sizes[name]))}
   params[name]=minimums[name].applied
  }
  const predicted=projections(shape(markers,params))
  const inferred=Object.keys(params).filter(key=>!controls.some(c=>c.key===key)&&!lock.has(key)&&key!=='heightCm')
  return {original,preset,templateParams,axis,useSurface,minimums,body:params,pose,sidePose:profilePose,observations,template,baseline,predicted,inferred,projections,
   refined:!!calibration,stance,poseFit,lockPose:poseFit.locked}
 }
 // Keep a single pose on the cage and on the subdivided surface.
 // Clearance changes only the A/T angles. Never reduce a body section
 // to force a lowered arm or two inner thighs through each other.
 function protect(result,mesh){
  const stages=(Array.isArray(mesh)?mesh:[mesh]).map(m=>[m,rig.bind(m)])
  const safe=p=>stages.every(([m,b])=>!body.unsafe(rig.preview(m,b,p)))
  const form=measured(...stages.at(-1))
  const candidate=bindStance(form,result.axis??result.observations.front,{pose:result.pose,stance:result.stance,info:result.poseFit})
  if(safe(candidate))return {...result,pose:candidate,sidePose:{...candidate},poseNeedsReview:false}
  if(result.lockPose)return {...result,poseNeedsReview:true}
  const legs=candidate.hipSpread??0
  const open=legs<0?[legs,legs/2,0]:[legs]
  const up=candidate.armRaise
  const reach=result.stance==='A'?[up,...[3,7,13,21,33,49].map(d=>up+d).filter(n=>n<9),Math.max(up,9)]:[up]
  const attempts=new Set()
  for(const armRaise of reach)for(const spread of open){
   const pose={...candidate,armRaise}
   if(spread!==legs){
    if(!spread){delete pose.hipSpread;delete pose.footLevel}
    else {pose.hipSpread=spread;pose.footLevel=-spread}
   }
   const key=armRaise+','+spread
   if(attempts.has(key)||armRaise===up&&spread===legs)continue
   attempts.add(key)
   if(safe(pose))return {...result,pose,sidePose:{...pose},poseNeedsReview:false,poseFit:{...result.poseFit,clearance:true}}
  }
  if(safe(result.pose))return {...result,poseNeedsReview:false,poseFit:{...result.poseFit,clearance:true}}
  return {...result,poseNeedsReview:true}
 }
 function review(result,mesh){
  const skin=rig.bind(mesh)
  const projections=result.projections(measured(mesh,skin),result.pose,result.sidePose)
  const views={}
  for(const [key,projection] of Object.entries(projections)){
   const pose=key==='front'?result.pose:result.sidePose
   const issues={corner:0,fold:0,crossing:0},jointContacts={}
   let allowedContacts=0,tissueContacts=0
   body.unsafe(rig.preview(mesh,skin,pose),({type})=>issues[type]++,({tissue,joint})=>{
    allowedContacts++
    if(tissue)tissueContacts++
    if(joint)jointContacts[joint]=(jointContacts[joint]||0)+1
   })
   const sections={}
   for(const [k,[target,confidence]] of Object.entries(result.observations[key].widths)){
    const actual=projection.widths[k]
    if(actual!==undefined)sections[k]={target,actual,confidence,delta:actual-target,relative:(actual-target)/target}
   }
   views[key]={templateRMS:result.template[key].rms,initialRMS:result.baseline[key].rms,projectedRMS:projection.rms,
    relativeRMS:projection.relative,sections,issues,allowedContacts,tissueContacts,jointContacts}
  }
  return {projections,views}
 }
 // Both resolutions share exactly one pose. In particular, never return
 // a successful high-resolution preview with an invalid control cage.
 function checks(report,observations){
  const tasks=[]
  const add=(view,code,fields,action)=>tasks.push({view,code,fields,action})
  for(const [view,obs] of Object.entries(observations)){
   const cam=report.final.projections[view],p=obs.points
   const extent=p.ground[1]-p.crown[1]
   const residuals=Object.keys(p).filter(k=>cam.errors[k]>.035*extent)
     .sort((a,b)=>cam.errors[b]-cam.errors[a])
   if(residuals.length)add(view,'projection',residuals,'Check visible lengths and sections. Hands may differ if the reference holds the arms at another angle.')
   const weak=Object.keys(p).filter(k=>p[k][2]<.3)
   if(weak.length)add(view,'uncertain',weak,'Verify these marks in the source. Remove occluded joints or lower their weight.')
   if(view==='front'){
    const pair=k=>p['left'+k]&&p['right'+k]
    const vertical=k=>pair(k)?Math.abs(p['left'+k][1]-p['right'+k][1])/extent:0
    const turned=pair('Shoulder')&&Math.abs(p.leftShoulder[0]-p.rightShoulder[0])<.074*extent
    const bent=sides.some(s=>p[s+'Knee']&&p[s+'Hip']&&p[s+'Knee'][1]<p[s+'Hip'][1]+.025*extent)
    if(turned||bent||vertical('Ankle')>.11||vertical('Shoulder')>.075)
     add(view,'pose',[],'Check for a turn, seated pose or foreshortening. Use a separately verified standing front for proportions.')
    const hidden=landmarks.flatMap(k=>sides.map(s=>s+k)).filter(k=>!p[k])
    if(hidden.length)add(view,'missing',hidden,'Add only landmarks that are visible in this view.')
   }
   const miss=Object.keys(obs.widths).filter(k=>cam.widths[k]!=null&&Math.abs(cam.widths[k]/obs.widths[k][0]-1)>.075)
   if(miss.length)add(view,'section',miss,'Check section endpoints against the body. Exclude hair, sleeves and props.')
  }
  if(report.poseFit?.ambiguous||report.poseFit?.ignored.length)
   add('front','stance',report.poseFit.ignored,'Check the front arm and leg directions. Unreliable angles were excluded from the A/T estimate.')
  if(report.poseFit?.clearance)add('front','clearance',[],'Review clearance at the armpits and inner thighs. The stance was opened to prevent collisions.')
  const defaults=['rib','breast','waist','pelvis','glutes'].filter(k=>report.priorOnly.includes(k))
  if(defaults.length)add('body','prior',defaults,'These controls use starting values. Supply independent section widths or lock a reviewed value.')
  if(!observations.side)add('body','depth',[],'Only a front view is available. Treat depth and foreshortened lengths as estimates.')
  if(report.adjusted||report.restArmLift)add('body','rest',Object.keys(report.applied).filter(k=>report.applied[k]!==report.requested[k]),'Compare applied measurements and rest arm clearance before exporting.')
  if(report.poseNeedsReview||report.low.restNeedsReview||report.final.restNeedsReview)
   add('body','surface',[],'Resolve remaining folds or intersections on both meshes before delivery.')
  return tasks
 }
 function run(low,input,options={}){
  const proposed=solve(low,input,options,true)
  const pair=params=>{
   const cage=body.fit(low,params,'low'),head=body.fit(low,params,'final')
   return {cage,head,first:solver.connect(cage),last:solver.connect(head)}
  }
  let meshes=pair(proposed.body),curveFit
  const {front,side}=proposed.observations
  if(proposed.useSurface&&!meshes.head.adjusted){
   // Evaluate in the reference stance even if the output uses another stance.
   const source=fitStance(measured(meshes.last),proposed.axis,'auto')
   const ref=protect({...proposed,pose:source.pose,sidePose:source.pose,stance:source.stance,poseFit:source.info,lockPose:false},[meshes.first,meshes.last])
   const inspect=(m,solve,pose)=>{
    const cameras=proposed.projections(measured(m.last),pose,pose)
    cameras.front.translation[0]=front.points.ground[0]
    return curves.measure(m.last,rig,pose,proposed.observations,cameras,proposed.body.frame*m.last.scale/low.scale,[...(options.lock??[]),...(proposed.preset?.protect??[])],solve)
   }
   const {field,report:before}=inspect(meshes,true,ref.pose)
   curveFit={sourceStance:source.stance,sourcePose:ref.pose,before,after:before,step:0}
   if(field?.some(v=>Math.abs(v)>.001)&&!options.lock?.includes('contour')&&!ref.poseNeedsReview){
    for(const step of [1,.5,.25]){
     const contour=field.map((v,i)=>clamp((proposed.body.contour?.[i]??0)+step*v,-1,1))
     if(proposed.body.contour?.length>field.length)contour.push(...proposed.body.contour.slice(field.length))
     const params={...proposed.body,contour},candidate=pair(params)
     if(candidate.head.adjusted||body.unsafe(candidate.last))continue
     const rebound=protect({...proposed,pose:source.pose,sidePose:source.pose,stance:source.stance,poseFit:source.info,lockPose:false},[candidate.first,candidate.last])
     if(rebound.poseNeedsReview)continue
     const {report:after}=inspect(candidate,false,rebound.pose)
     if(after.relative===null||after.relative>=before.relative||after.matched<before.matched*.98)continue
     meshes=candidate;proposed.body=params
     curveFit.after=after;curveFit.sourcePose=rebound.pose;curveFit.step=step
     break
    }
   }
  }
  // After contour refinement remeasure the welded, subdivided surface.
  // Update only missing dimensions and recheck the visible arcs and both cages.
  const preset=proposed.preset
  if(preset&&Object.keys(preset.applied).length&&!meshes.head.adjusted){
   const base=solver.connect(body.fit(low,proposed.templateParams,'final'))
   const ref=surfaceSections(measured(base),base.scale/low.scale)
   const sections=m=>surfaceSections(measured(m.last),m.last.scale/low.scale)
   const lock=new Set([...(options.lock??[]),...Object.keys(proposed.minimums)])
   const {params,...info}=relativeFit(preset,ref,sections(meshes),front,side,lock,proposed.body)
   Object.assign(preset,info)
   const keys=Object.keys(info.links)
   const changed=keys.some(k=>Math.abs(params[k]/proposed.body[k]-1)>.002)
   preset.step=0
   if(changed)for(const step of [1,.5,.25]){
    const update={...proposed.body}
    for(const k of keys)update[k]+=step*(params[k]-update[k])
    const trial=pair(update)
    if(trial.head.adjusted||body.unsafe(trial.last))continue
    const source=fitStance(measured(trial.last),proposed.axis,'auto')
    const bound=protect({...proposed,pose:source.pose,sidePose:source.pose,stance:source.stance,poseFit:source.info,lockPose:false},[trial.first,trial.last])
    if(bound.poseNeedsReview)continue
    if(curveFit?.after.matched){
     const cameras=proposed.projections(measured(trial.last),bound.pose,bound.pose)
     cameras.front.translation[0]=front.points.ground[0]
     const {report}=curves.measure(trial.last,rig,bound.pose,proposed.observations,cameras,1,[],false)
     // Round the sample budget to whole points. Never drop an entire visible arc.
     const previous=curveFit.after
     if(report.matched<Math.round(previous.matched*.98)||report.relative>previous.relative+.0005)continue
     if(Object.entries(previous.parts).some(([key,p])=>p.matched&&!report.parts[key]?.matched))continue
     curveFit.after=report;curveFit.sourcePose=bound.pose
    }
    proposed.body=update;meshes=trial;preset.step=step
    break
   }
   const final=sections(meshes)
   for(const k of keys)preset.links[k].final=final[k]
  }
  const {first,last,head,cage}=meshes
  const result=protect(proposed,[first,last])
  const {observations,body:request,pose,sidePose,stance,inferred,poseNeedsReview}=result
  const fitMode=proposed.useSurface?(curveFit?.after.matched?'surface-first':'surface-prior'):'landmark-fallback'
  const report={fitMode,curveFit,coverage:proposed.preset,sizeGuards:proposed.minimums,topology:low.info.topology,requested:request,applied:head.bodyParams??body.defaults,
   adjusted:!!head.adjusted,restArmLift:head.restArmLift??0,refined:proposed.refined,heightMode:request.heightCm?'specified':'relative',
   priorOnly:inferred,stance,poseFit:{...result.poseFit,applied:pose},poseNeedsReview,low:review(result,first),final:review(result,last)}
  for(const [key,mesh] of [['low',first],['final',last]]){
   report[key].dimensions=body.dimensions(mesh)
   report[key].restNeedsReview=body.unsafe(mesh)
   report[key].volumes=body.volumeReport(mesh)
   report[key].quads=mesh.f.length
   report[key].addedCageQuads=mesh.binding.patch?.added??{breast:0,glutes:0}
  }
  report.review=checks(report,observations)
  if(fitMode==='surface-prior')report.review.push({view:'body',code:'curves',fields:[],action:'No reliable curve matches. Review the outlines before accepting this estimate.'})
  else if(curveFit){
   const weak=Object.entries(curveFit.after.parts).filter(([,p])=>p.matched<3||p.matched<p.samples*.7).map(([k])=>k)
   if(weak.length)report.review.push({view:'body',code:'curves',fields:weak,action:'Review missing or ambiguous curve sections.'})
  }
  const settings={body:request,topology:low.info.topology,pose}
  if(observations.side)settings.sidePose=sidePose
  return {settings,observations:proposed.preset?proposed.original:observations,report,head,cage}
 }
 return {curves,fitStance,solve,review,protect,checks,edit,clean,labels,sections,measured,predict,register,run}
}
if(typeof module!=='undefined')module.exports=StandingFit
