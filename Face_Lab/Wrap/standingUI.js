// Local, dependency-free standing reference editor for the offline viewer.
function StandingPanel({root,body,solver,shape,setShape,low,head,install,redraw,show,orient,save,notify}){
 const rig=StandingRig(),reader=StandingImage(),engine=StandingFit(body,rig,solver),poseReader=StandingPose()
 root.innerHTML=`
 <style>
 #standing{margin:12px 0;font-size:13px;line-height:1.4}
 #standing details{border:1px solid var(--border);border-radius:11px;margin:8px 0;padding:0 11px;background:#fbfcfd}
 #standing details[open]{padding-bottom:10px}
 #standing summary{padding:11px 0;cursor:pointer;font-weight:650;color:var(--ink)}
 #standing .ss-row{display:flex;gap:7px;align-items:center;margin:7px 0;flex-wrap:wrap}
 #standing .ss-row label{display:flex;gap:5px;align-items:center}
 #standing .ss-grow{flex:1}
 #standing [hidden]{display:none!important}
 #standing button,#standing select,#standing input[type=number]{color:var(--ink);border:1px solid var(--border);border-radius:8px;background:white;padding:7px 9px;font-size:12px;min-height:32px;font-family:inherit}
 #standing button:hover,#standing button:focus-visible{border-color:var(--teal);color:var(--teal)}
 #standing .ss-styles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 #standing button[aria-pressed=true]{background:var(--foam);color:var(--teal);border-color:var(--teal)}
 #standing .ss-main{background:var(--teal);color:white;font-weight:600;border-color:var(--teal)}
 #standing .ss-main:hover,#standing .ss-main:focus-visible{color:white;background:#07544f}
 #standing button:disabled{cursor:default;opacity:.52}
 #standing select{min-width:0;max-width:100%}
 #standing input[type=number]{font-family:var(--mono);max-width:79px;min-width:0}
 #standing canvas{width:100%;display:block;border:1px solid var(--border);border-radius:9px;background:white;touch-action:none;cursor:crosshair}
 #standing .ss-hint{color:var(--light);font-size:12px;line-height:1.55;margin:6px 0}
 #standing .ss-result{font-size:12px;display:block;white-space:pre-line;line-height:1.55;color:var(--teal);font-weight:550}
 #standing .ss-result[data-warning=true]{color:#974619}
 #standing .ss-fields label{display:grid;grid-template-columns:minmax(98px,1.15fr) minmax(50px,1.55fr) 65px;align-items:center;gap:6px;min-height:35px;font-size:12px}
 #standing .ss-fields input{width:100%;min-width:0}
 #standing .ss-widths label{display:grid;grid-template-columns:minmax(90px,1fr) minmax(40px,76px) 32px;align-items:center;gap:7px;margin:4px 0}
 </style>
 <div id="ssStyles" class="ss-styles" aria-label="Body proportions"></div>
 <div class="ss-row"><label>Heads tall <input type="number" id="ssHeads" step=".1" min="1.1" aria-label="Target heads tall"></label><button id="ssSet">Set</button>
 <label title="Keep face and body indices stable across characters. Leave unchecked for local quad refinement of limbs, breasts and glutes."><input id="ssFixed" type="checkbox">Fixed topology</label></div>
 <details id="ssPanel">
 <summary>Fit a standing reference</summary>
 <p class="ss-hint">Start with a front-facing A or T stance on a plain background. Check the mirrored curves before fitting the body. Add a matching profile for depth. Images stay on this device.</p>
 <div class="ss-row"><button id="ssFront" class="ss-grow">Load front</button><button id="ssSide" class="ss-grow">Load profile</button><button id="ssImport">Load marks</button></div>
 <input hidden type="file" id="ssImage" accept="image/png,image/jpeg,image/webp"><input hidden type="file" id="ssJSON" accept=".json">
 <div id="ssEditor" hidden>
 <div class="ss-row"><select id="ssView" aria-label="Reference view"><option value="front">Front</option><option value="side">Profile</option></select>
 <label id="ssFacing"><input type="checkbox" id="ssLeft">Faces left</label><button id="ssRemove">Remove view</button></div>
 <div class="ss-row"><button id="ssPredict">Load landmarks</button><button id="ssInspect" hidden>Save landmark guide</button>
 <input hidden type="file" id="ssRaw" accept=".json" multiple></div>
 <div class="ss-row"><select id="ssMode" aria-label="Edit reference"><option value="curves">Body curves</option><option value="marks">Joint landmarks</option></select><button id="ssTrace">Retrace unlocked</button></div>
 <details><summary id="ssCoveredSummary">Covered regions</summary>
 <p class="ss-hint">Check regions hidden by clothes or hair. The scaled preset replaces their outlines and section widths for this view. Clear a check to restore visible or reviewed contours.</p>
 <div class="ss-row" id="ssRegions"></div><button id="ssDetect">Estimate coverage</button></details>
 <canvas id="ssCanvas" aria-label="Reference with editable landmarks and projected cage"></canvas>
 <div id="ssGuideTools">
 <p class="ss-hint">Trace a straight neck line to the collarbone with at most a slight inward taper. Follow the outer slope with the separate trapezius guide. Drag either side to edit both. Hollow points have no weight. Check the lower bust arc by hand. Use joint landmarks for wrists and ankles.</p>
 <div class="ss-row"><select id="ssCurve" aria-label="Body curve" class="ss-grow"></select>
 <label><input type="checkbox" id="ssUse">Fit</label><label><input type="checkbox" id="ssLock">Lock</label></div>
 <div class="ss-row"><span id="ssWhich"></span><label>Weight <input id="ssNodeWeight" type="number" min="0" max="1" step="any"></label>
 <button id="ssAddNode">+ Point</button><button id="ssDropNode">− Point</button></div>
 <div class="ss-row"><button id="ssConfirm" title="Set all points on the selected curve to full weight">Confirm curve</button><button id="ssBackNode">Undo edit</button></div>
 </div>
 <div id="ssPointTools" hidden>
 <p class="ss-hint" id="ssHelp">Drag a dot or choose a landmark and click the image. Left and right refer to the character. Ignore hats and heels.</p>
 <div class="ss-row"><select class="ss-grow" id="ssMark" aria-label="Landmark"></select><button id="ssIgnore">Omit</button><button id="ssRevert">Restore marks</button></div>
 <div class="ss-row"><label>X <input type="number" id="ssX" step="any"></label><label>Y <input type="number" id="ssY" step="any"></label>
 <label>Weight <input type="number" id="ssWeight" min="0" max="1" step=".05"></label></div>
 </div>
 <details><summary>Section measurements</summary>
 <p class="ss-hint">Measure the rib cage and full bust separately. Use the narrowest waist and full hip span. Measure each limb across its axis. Use depth in profile. Clear covered sections.</p>
 <div class="ss-widths" id="ssSections"></div></details>
 <div class="ss-row"><label><input type="checkbox" id="ssSeed">Start from current proportions</label>
 <label>Stance <select id="ssStance"><option value="auto">Auto (A / T)</option><option value="A">A-pose</option><option value="T">T-pose</option></select></label></div>
 <p class="ss-hint">Auto reads the arm and leg directions. Choose A or T to set the target stance. Omit joints hidden by hair or clothing.</p>
 <div class="ss-row"><button class="ss-main ss-grow" id="ssFit">Fit surface and bind</button><button id="ssExport">Save marks</button></div>
 </div>
 <output id="ssInfo" class="ss-result" aria-live="polite"></output>
 <div id="ssFiles" class="ss-row" hidden><button id="ssReport">Fit report</button><button id="ssOverlay">Overlay SVG</button><button id="ssUndo">Undo fit</button></div>
 </details>
 <details id="ssMotion">
 <summary>Manual rig preview</summary>
 <div class="ss-row"><label><input type="checkbox" id="ssPreview">Preview pose</label>
 <select id="ssPose" aria-label="Pose view"><option value="front">Front pose</option><option value="side">Profile pose</option></select></div>
 <div id="ssPoses" class="ss-row"></div>
 <div class="ss-row"><select id="ssChain" aria-label="Joint group" class="ss-grow"><option value="body">Spine and head</option><option value="both">Both sides</option><option value="left">Character left</option><option value="right">Character right</option></select><button id="ssCheck">Check surface</button></div>
 <div class="ss-fields" id="ssJoints"></div>
 <details id="ssFine"><summary>Individual finger joints</summary><div class="ss-fields" id="ssDigits"></div>
 <button id="ssClearDigits">Use curl angles</button></details>
 <p class="ss-hint">Angles use degrees relative to the rest mesh. Joint changes do not reshape the rest body. The regular OBJ and GLB buttons save the rest mesh.</p>
 <output id="ssStatus" class="ss-result" aria-live="polite"></output>
 </details>
 <div class="ss-row"><button class="ss-grow" id="ssRest">Rigged GLB ↓</button><button class="ss-grow" id="ssPoseFile">Posed GLB ↓</button></div>`
 const ui=id=>root.querySelector('#ss'+id)
 const handler=(id,event,fn)=>ui(id).addEventListener(event,async e=>{
  try{await fn(e)}catch(err){notify(err.message)}
 })
 const on=(id,fn)=>handler(id,'click',fn)
 const button=(node,label,fn)=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=label;b.addEventListener('click',fn);node.append(b);return b
 }
 const label=s=>(s[0].toUpperCase()+s.slice(1)).replace(/[A-Z]/g,(m,i)=>i?' '+m.toLowerCase():m)
 const fields=Object.fromEntries(body.fields.map(([k,v])=>[k,v]))
 const output=(key,s,warning=false)=>{ui(key).textContent=s;ui(key).dataset.warning=warning}
 const download=(data,name)=>{
  const a=document.createElement('a')
  const content=name.endsWith('.json')?JSON.stringify(data,null,2):data
  const type=name.endsWith('.svg')?'image/svg+xml':name.endsWith('.glb')?'model/gltf-binary':'application/json'
  a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
 }
 const poses={front:{},side:{}},current=()=>ui('Pose').value
 const topology=()=>ui('Fixed').checked?'fixed':'adaptive'
 let cache=null,checked=null,busy=false,report=null,previous=null
 function clearCheck(){
  cache=null;checked=null;output('Status','')
 }
 function resetPose(){
  poses.front={};poses.side={}
  ui('Preview').checked=false;ui('Pose').value='front'
  clearCheck();jointUI()
 }
 function changed(){
  clearCheck()
  if(report){report=null;ui('Files').hidden=true;output('Info','Fit changed. Solve again to update the comparison.');draw()}
 }
 function invalidate(){changed();redraw(true)}
 function refresh(){clearCheck();redraw(false)}
 function metrics(mesh){
  if(document.activeElement!==ui('Heads'))ui('Heads').value=body.dimensions(mesh).headsTall.toFixed(2)
  for(const b of ui('Styles').children){
   const p=body.styles[b.textContent]
   b.setAttribute('aria-pressed',body.fields.every(([k])=>k==='heightCm'||shape()[k]===(p[k]??body.defaults[k])))
  }
  if(checked&&checked!==mesh)clearCheck()
 }
 for(const [key,p] of Object.entries(body.styles))button(ui('Styles'),key,()=>{
  setShape({...p,heightCm:shape().heightCm})
 })
 on('Set',()=>{
  const target=+ui('Heads').value
  if(!Number.isFinite(target)||target<=1)throw Error('Enter a head count above 1.')
  const m=head(),d=body.dimensions(solver.connect(m))
  const headSize=(m.bodyParams?.headSize??1)*(d.headsTall-1)/(target-1)
  setShape({...shape(),headSize})
 })
 handler('Heads','keydown',e=>{if(e.key==='Enter')ui('Set').click()})
 handler('Fixed','change',invalidate)
 function jointUI(){
  const group=ui('Chain').value,pose=poses[current()]
  const node=ui('Joints');node.replaceChildren()
  ui('Digits').replaceChildren();ui('Fine').hidden=group==='body'
  const fingerNames=new Set(rig.fine.map(row=>row[0]))
  const dependents=[]
  function effective(side,key){
   const value=k=>pose[side]?.[k]??pose[k]
   if(value(key)!=null)return value(key)
   const m=/^(thumb|index|middle|ring|little)(Base|Mid|Tip)$/.exec(key)
   if(!m)return 0
   const curl=value(m[1]+'Curl')??0,thumb=m[1]==='thumb'
   return curl*(m[2]==='Tip'?.65:m[2]==='Mid'?(thumb?.72:1):(thumb?.42:.84))
  }
  for(const [k,text,min,max] of group==='body'?rig.trunk:rig.limb.concat(rig.fine)){
   const row=document.createElement('label')
   row.textContent=text
   const slider=document.createElement('input'),num=document.createElement('input')
   slider.type='range';slider.step='.1'
   num.type='number';num.min=-180;num.max=180;num.step='any'
   const read=()=>{
    const left=effective('left',k),right=effective('right',k)
    const split=group==='both'&&left!==right
    const value=group==='left'?left:group==='right'?right:group==='both'?(left+right)/2:pose[k]??0
    slider.min=Math.min(min,value);slider.max=Math.max(max,value);slider.value=value
    num.placeholder=split?'Mixed':'';num.value=split?'':+value.toFixed(2)
   }
   read()
   if(fingerNames.has(k))dependents.push(read)
   slider.setAttribute('aria-label',text);num.setAttribute('aria-label',text+' in degrees')
   function set(v){
    if(!Number.isFinite(v)||Math.abs(v)>180){jointUI();return}
    if(group==='left'||group==='right')(pose[group]??={})[k]=v
    else{
     pose[k]=v
     if(group==='both')for(const s of ['left','right'])if(pose[s])delete pose[s][k]
    }
    ui('Preview').checked=true
    slider.min=Math.min(min,v);slider.max=Math.max(max,v);slider.value=num.value=v
    if(k.endsWith('Curl'))for(const update of dependents)update()
    changed();refresh()
   }
   slider.oninput=()=>set(slider.valueAsNumber);num.onchange=()=>set(num.valueAsNumber)
   row.append(slider,num);(fingerNames.has(k)?ui('Digits'):node).append(row)
  }
 }
 on('ClearDigits',()=>{
  const p=poses[current()],group=ui('Chain').value
  for(const [k] of rig.fine){
   if(group==='both'){
    delete p[k]
    for(const side of ['left','right'])if(p[side])delete p[side][k]
   }else if(p[group])delete p[group][k]
  }
  jointUI();changed();refresh()
 })
 for(const [key,p] of Object.entries(rig.poses))button(ui('Poses'),key==='A'?'A-pose':key==='T'?'T-pose':key,()=>{
  poses[current()]={...p}
  ui('Preview').checked=true;jointUI();changed();refresh()
 })
 handler('Chain','change',jointUI)
 function selectPose(key){
  ui('Pose').value=key;ui('Preview').checked=true
  orient(key==='side'?90*(views.side?.obs.direction??1):0)
  jointUI();refresh()
 }
 handler('Pose','change',()=>selectPose(current()))
 handler('Preview','change',refresh)
 function preview(mesh){
  if(!ui('Preview').checked)return mesh
  if(cache?.mesh===mesh)return cache.view
  const view=rig.preview(mesh,rig.bind(mesh),poses[current()],solver.appearance(mesh))
  cache={mesh,view}
  return view
 }
 function check(){
  const mesh=solver.connect(head()),pose=poses[current()],skin=rig.bind(mesh)
  const issues={corner:0,fold:0,crossing:0}
  const touched=new Set()
  const bad=body.unsafe(rig.preview(mesh,skin,pose),e=>issues[e.type]++,e=>touched.add(e.tissue?'rib cage':e.joint))
  const contacts=[...touched].join(', ')
  output('Status',bad?'Review this pose. Corners '+issues.corner+' · Folds '+issues.fold+' · Crossings '+issues.crossing:
   (contacts?'Only permitted '+contacts+' contacts detected.':'No folds or intersections detected on the checked body and neck.'),bad)
  checked=mesh
  return {mesh,pose,skin,bad}
 }
 on('Check',check)
 for(const key of ['Rest','PoseFile'])on(key,async()=>{
  const posed=key==='PoseFile'
  const {mesh,skin,pose,bad}=check()
  if(bad&&posed)notify('Pose may intersect. Review the surface before use.')
  const skinData=posed?{...skin,transforms:rig.evaluate(skin,pose).transforms}:skin
  const bytes=await FittedGLB(solver,mesh,save,skinData)
  download(bytes,posed?(current()==='side'?'Body_Profile.glb':'Body_Posed.glb'):'Body_Rigged.glb')
 })
 function settings(){
  const data={body:shape(),topology:topology()}
  if(ui('Preview').checked||Object.keys(poses.front).length)data.pose=rig.normalize(poses.front)
  if(Object.keys(poses.side).length)data.sidePose=rig.normalize(poses.side)
  return data
 }
 function validate(data){
  if(data.topology!==undefined&&!['adaptive','fixed'].includes(data.topology))throw Error('Invalid topology.')
  return {front:rig.normalize(data.pose),side:rig.normalize(data.sidePose)}
 }
 function restore(data){
  Object.assign(poses,validate(data))
  ui('Fixed').checked=data.topology==='fixed'
  ui('Pose').value='front';ui('Preview').checked=!!data.pose
  jointUI();invalidate()
 }
 // Reference images live in memory only. The editable observation JSON
 // uses the displayed source's original pixel coordinates at every zoom.
 const views={},canvas=ui('Canvas'),g=canvas.getContext('2d'),active=()=>ui('View').value
 let pending='front',drag=null,selected=false
 for(const k of engine.labels)ui('Mark').add(new Option(label(k),k))
 const snapshot=()=>Object.fromEntries(Object.entries(views).map(([k,v])=>[k,engine.clean(v.obs,k)]))
 function pristine(){
  report=null;previous=null;ui('Files').hidden=true
  output('Info',views[active()]?.info||'')
 }
 function resetField(){
  const v=views[active()],key=ui('Mark').value,p=v?.obs.points[key]
  if(!v)return
  ui('X').value=p?+p[0].toFixed(2):''
  ui('Y').value=p?+p[1].toFixed(2):''
  ui('Weight').value=p?p[2]:1
  ui('Ignore').disabled=!p||['crown','chin','ground'].includes(key)
 }
 const {curves}=engine
 let node=0,curveDrag=null
 const editing=()=>ui('Mode').value==='curves'
 const line=()=>views[active()]?.obs.curves?.[ui('Curve').value]
 function controls(){
  const c=line(),locked=!c||c.locked
  node=Math.max(0,Math.min(node,(c?.points.length??1)-1))
  ui('GuideTools').hidden=!editing()
  ui('PointTools').hidden=editing()
  ui('Use').checked=!!c?.enabled;ui('Use').disabled=locked
  ui('Lock').checked=!!c?.locked;ui('Lock').disabled=!c
  ui('AddNode').disabled=locked||c.points.length>=40
  ui('DropNode').disabled=locked||node===0||node===c.points.length-1
  ui('Confirm').disabled=locked
  ui('NodeWeight').disabled=locked
  ui('NodeWeight').value=c?+c.points[node][2].toFixed(3):0
  ui('Which').textContent=c?'Point '+(node+1)+' / '+c.points.length:'No curve'
  ui('BackNode').disabled=!views[active()]?.backup
 }
 function remember(){
  const v=views[active()]
  v.backup=structuredClone(v.obs.curves)
 }
 function updateGuide(){pristine();controls();draw()}
 function regions(key){
  const {obs,source}=views[key],areas=obs.covered??[]
  ui('CoveredSummary').textContent='Covered regions · '+(areas.length?areas.map(k=>curves.regions[k][0]).join(', '):'None')
  ui('Detect').disabled=!source
  ui('Regions').replaceChildren()
  for(const k of curves.available(key)){
   const label=document.createElement('label'),box=document.createElement('input')
   box.type='checkbox';box.checked=areas.includes(k)
   box.onchange=()=>{
    obs.covered=box.checked?[...areas,k]:areas.filter(x=>x!==k)
    regions(key);updateGuide()
   }
   label.append(box,curves.regions[k][0]);ui('Regions').append(label)
  }
 }
 on('Detect',()=>{
  const key=active(),{obs,source}=views[key]
  detect(obs,key,source);regions(key);updateGuide()
 })
 function populate(key){
  regions(key)
  ui('Curve').replaceChildren()
  for(const k of Object.keys(views[key].obs.curves??{}))ui('Curve').add(new Option(curves.keys(key)[k][0],k))
  node=0;controls()
 }
 function detect(obs,key,source){
  const c=document.createElement('canvas')
  c.width=obs.width;c.height=obs.height
  const ctx=c.getContext('2d');ctx.drawImage(source,0,0)
  const pixels=ctx.getImageData(0,0,c.width,c.height)
  let mask
  try{mask=reader.segment(pixels)}catch{return}
  obs.covered=curves.detect(obs,key,pixels,mask)
 }
 function trace(obs,key,source){
  let mask
  if(source){
   const c=document.createElement('canvas')
   c.width=obs.width;c.height=obs.height
   const ctx=c.getContext('2d');ctx.drawImage(source,0,0)
   try{mask=reader.segment(ctx.getImageData(0,0,c.width,c.height))}catch{}
  }
  return curves.trace(obs,key,mask)
 }
 function paint(obs,r){
  const key=active(),cx=obs.points.ground[0],colors=curves.keys(key)
  g.save()
  for(const [k,c] of Object.entries(obs.curves)){
   const focus=k===ui('Curve').value
   for(const d of key==='front'?[1,-1]:[1]){
    const map=x=>d===1?x:2*cx-x
    const path=curves.sample(c)
    g.strokeStyle=colors[k][1];g.lineWidth=(focus?3:1.9)*r;g.lineCap='round'
    g.globalAlpha=c.enabled&&!curves.hidden(obs,k)?1:.16
    for(let i=1;i<path.length;i++){
     const [a,b]=path[i-1],[x,y,w]=path[i]
     g.setLineDash(w<.06?[2*r,3*r]:[]);g.lineDashOffset=i*r
     g.beginPath();g.moveTo(map(a),b);g.lineTo(map(x),y);g.stroke()
    }
    g.setLineDash([])
    c.points.forEach(([x,y,w],i)=>{
     const selected=focus&&node===i
     g.fillStyle=selected?'#111927':w<.06?'white':colors[k][1]
     g.strokeStyle=selected||w>=.06?'white':colors[k][1];g.lineWidth=1.1*r
     g.beginPath();g.arc(map(x),y,(selected?5.5:focus?4:2.4)*r,0,2*Math.PI);g.fill();g.stroke()
    })
   }
  }
  g.restore()
 }
 handler('Mode','change',()=>{controls();draw()})
 handler('Curve','change',()=>{node=0;controls();draw()})
 for(const [id,key] of [['Use','enabled'],['Lock','locked']])handler(id,'change',()=>{
  remember();line()[key]=ui(id).checked;updateGuide()
 })
 on('AddNode',()=>{
  const p=line().points,i=Math.min(node,p.length-2)
  remember();p.splice(i+1,0,curves.at(p,i+.5));node=i+1;updateGuide()
 })
 on('DropNode',()=>{remember();line().points.splice(node,1);updateGuide()})
 on('Confirm',()=>{remember();for(const q of line().points)q[2]=1;updateGuide()})
 handler('NodeWeight','change',()=>{
  const w=ui('NodeWeight').valueAsNumber
  if(w>=0&&w<=1){remember();line().points[node][2]=w;updateGuide()}else controls()
 })
 on('BackNode',()=>{
  const v=views[active()];v.obs.curves=v.backup;delete v.backup;populate(active());updateGuide()
 })
 on('Trace',()=>{
  const v=views[active()],all=trace(v.obs,active(),v.source)
  remember()
  for(const [k,c] of Object.entries(all))if(!v.obs.curves[k]?.locked)v.obs.curves[k]=c
  populate(active());updateGuide()
 })
 function pickGuide(e,obs,p,radius){
  let best=radius,hit
  for(const [k,c] of Object.entries(obs.curves))for(const d of active()==='front'?[1,-1]:[1]){
   c.points.forEach(([x,y],i)=>{
    const dist=Math.hypot((d===1?x:2*obs.points.ground[0]-x)-p[0],y-p[1])
    if(dist<best||dist===best&&k===ui('Curve').value){hit={k,i,d};best=dist}
   })
  }
  if(!hit)return
  ui('Curve').value=hit.k;node=hit.i
  if(!line().locked){remember();curveDrag=hit;drag=e.pointerId;canvas.setPointerCapture(drag)}
  controls();draw()
 }
 function moveGuide([x,y]){
  const {obs}=views[active()],cx=obs.points.ground[0]
  x=active()==='front'?Math.max(cx,cx+curveDrag.d*(x-cx)):Math.max(0,x)
  const point=[Math.min(x,obs.width),Math.max(0,Math.min(y,obs.height)),1]
  if(curves.move(obs.curves,curveDrag.k,node,point))updateGuide()
 }
 function draw(){
  const v=views[active()]
  if(!v)return
  const {obs,source,layer}=v
  const w=obs.width,h=obs.height
  const d=Math.min(1000/w,960/h,3)
  const ratio=Math.min(1.24,h/w)
  canvas.width=Math.round(d*h/ratio);canvas.height=Math.round(d*h)
  const ox=(canvas.width-d*w)/2
  v.origin=ox;v.scale=d
  g.clearRect(0,0,canvas.width,canvas.height)
  g.save();g.translate(ox,0);g.scale(d,d)
  if(source)g.drawImage(source,0,0,w,h)
  const distance=canvas.width/(Math.max(250,canvas.clientWidth)*d)
  if(report&&layer){
   g.save();g.scale(1/layer.mask.scale,1/layer.mask.scale)
   g.fillStyle='rgba(0,152,133,.32)';g.fill(layer.path);g.restore()
   const p=layer.camera.points
   g.strokeStyle='#00796b';g.lineWidth=1.8*distance
   for(const s of ['left','right']){
    g.beginPath()
    for(const key of ['Wrist','Elbow','Shoulder','Hip','Knee','Ankle'])g.lineTo(...p[s+key])
    g.stroke()
   }
   for(const [k,q] of Object.entries(obs.points)){
    g.strokeStyle='#ff9845';g.lineWidth=1.3*distance
    if(k!=='ground'){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(...p[k]);g.stroke()}
    g.fillStyle='#047666';g.beginPath();g.arc(...p[k],3*distance,0,2*Math.PI);g.fill()
   }
  }
  if(editing())paint(obs,distance)
  else for(const [key,[x,y]] of Object.entries(obs.points)){
   const focus=key===ui('Mark').value
   if(key==='ground'||key==='crown'||key==='chin'){
    g.strokeStyle=focus?'#bc4e28':'#ad5f4270';g.lineWidth=distance;g.setLineDash([3*distance,3*distance])
    g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();g.setLineDash([])
   }
   g.fillStyle=focus?'#143b74':'#cb4f29'
   g.strokeStyle='white';g.lineWidth=1.5*distance
   g.beginPath();g.arc(x,y,(focus?6:4)*distance,0,2*Math.PI);g.fill();g.stroke()
  }
  g.restore()
 }
 function measurements(){
  const {obs}=views[active()]
  const node=ui('Sections');node.replaceChildren()
  for(const key of engine.sections){
   if(active()==='side'?key.endsWith('Width')||key==='hand':key==='chestRelief')continue
   const row=document.createElement('label'),num=document.createElement('input')
   row.textContent=key==='foot'?(active()==='side'?'Foot length':'Foot width'):key==='hand'?'Hand length':key==='breast'?(active()==='side'?'Bust depth':'Bust span'):key==='rib'?'Underbust':fields[key]??'Chest relief'
   num.type='number';num.min='0';num.step='any';num.placeholder='Unmeasured'
   num.value=obs.widths[key]?+obs.widths[key][0].toFixed(2):''
   num.onchange=()=>{
    if(!num.value)delete obs.widths[key]
    else if(num.valueAsNumber>0&&num.valueAsNumber<=Math.max(obs.width,obs.height))obs.widths[key]=[num.valueAsNumber,1]
    else{notify('Enter a positive width within the image.');measurements();return}
    pristine();draw()
   }
   row.append(num,'px');node.append(row)
  }
 }
 function switchTo(key){
  ui('View').value=key;ui('Editor').hidden=!views[key]
  ui('Predict').disabled=!views[key]?.source
  ui('Inspect').hidden=!views[key]?.guide
  for(const option of ui('View').options)option.disabled=!views[option.value]
  if(!views[key])return
  ui('Facing').hidden=key!=='side';ui('Left').checked=views[key].obs.direction===-1
  ui('Fit').disabled=!views.front
  ui('Export').disabled=!views.front
  ui('Mark').value='crown';selected=false
  if(!report)output('Info',views[key].info)
  else selectPose(key)
  populate(key);resetField();measurements();draw()
 }
 function accept(key,obs,source,info){
  const measured=engine.clean(obs,key)
  if(!measured.width||!measured.height)throw Error('Marks need a width and height for editing.')
  measured.curves??=trace(measured,key,source)
  if(source&&measured.covered===undefined)detect(measured,key,source)
  views[key]={source,info,obs:measured,original:structuredClone(measured)}
 }
 for(const view of ['front','side'])on(view==='front'?'Front':'Side',()=>{
  pending=view;ui('Image').click()
 })
 handler('Image','change',async e=>{
  const file=e.target.files[0],key=pending;e.target.value=''
  if(!file)return
  const source=await createImageBitmap(file)
  try{
   const {width,height}=source
   if(width*height>24e6)throw Error('Use an image under 24 megapixels.')
   const c=document.createElement('canvas');c.width=width;c.height=height
   const ctx=c.getContext('2d');ctx.drawImage(source,0,0)
   let obs,info
   try{
    obs=reader.observe(ctx.getImageData(0,0,width,height),key)
    info=obs.warnings.join(' ')
   }catch(err){
    // Still allow manual registration if automatic extraction fails.
    obs={width,height,points:{crown:[width/2,.06*height],chin:[width/2,.21*height],ground:[width/2,.94*height]}}
    info=err.message+' Place the three height marks and visible joints manually.'
   }
   const old=views[key]
   accept(key,obs,source,info);old?.source?.close()
   pristine();switchTo(key)
  }catch(error){source.close();throw error}
 })
 on('Import',()=>ui('JSON').click())
 on('Predict',()=>ui('Raw').click())
 handler('Raw','change',async e=>{
  const files=Array.from(e.target.files),key=active(),v=views[key]
  e.target.value=''
  if(!files.length||!v?.source)return
  if(files.length>16||files.some(f=>f.size>1e6))throw Error('Select up to 16 small prediction files.')
  const predictions=(await Promise.all(files.map(async f=>JSON.parse((await f.text()).replace(/^\uFEFF/,''))))).flat()
  if(v!==views[key])return
  const {width,height}=v.source
  const {hints,guide}=poseReader.combine({width,height},predictions)
  const c=document.createElement('canvas');c.width=width;c.height=height
  const ctx=c.getContext('2d');ctx.drawImage(v.source,0,0)
  const data=ctx.getImageData(0,0,width,height).data
  const obs=reader.observe({data,width,height,hints,hands:guide.hands,direction:v.obs.direction},key)
  if(guide.hands)obs.hands=guide.hands
  const check=[...new Set(guide.conflicts.concat(guide.uncertain))]
  const info=obs.warnings.concat(check.length?['Review '+check.map(label).join(', ')+'.']:[]).join(' ')
  accept(key,obs,v.source,info);views[key].guide=guide
  pristine();switchTo(key)
 })
 on('Inspect',()=>download(views[active()].guide,active()+'-pose-guide.json'))
 handler('JSON','change',async e=>{
  const file=e.target.files[0];e.target.value=''
  if(!file)return
  if(file.size>1000000)throw Error('Use the observation JSON.')
  const data=JSON.parse(await file.text())
  const ready={}
  for(const key of ['front','side']){
   if(key==='side'&&!data[key])continue
   const obs=engine.clean(data[key],key)
   const im=views[key]?.source
   if(!obs.width||!obs.height||im&&(im.width!==obs.width||im.height!==obs.height))throw Error('Check image and observation sizes.')
   ready[key]=obs
  }
  for(const [key,obs] of Object.entries(ready))accept(key,obs,views[key]?.source,'Imported marks. Verify the visible joints.')
  if(!ready.side){views.side?.source?.close();delete views.side}
  pristine();switchTo('front')
 })
 on('Remove',()=>{
  const key=active();views[key]?.source?.close();delete views[key]
  pristine();switchTo(views.front?'front':'side')
 })
 on('Revert',()=>{
  const v=views[active()];delete v.backup;v.obs=structuredClone(v.original);pristine();switchTo(active())
 })
 handler('View','change',()=>switchTo(active()))
 handler('Left','change',()=>{views.side.obs.direction=ui('Left').checked?-1:1;pristine();draw()})
 handler('Mark','change',()=>{selected=true;resetField();draw()})
 function move(x,y,w=1){
  const {obs}=views[active()]
  if(![x,y,w].every(Number.isFinite)||w<=0||w>1){resetField();return}
  obs.points[ui('Mark').value]=[Math.max(0,Math.min(obs.width,x)),Math.max(0,Math.min(obs.height,y)),w]
  pristine();resetField();draw()
 }
 for(const k of ['X','Y','Weight'])handler(k,'change',()=>{
  if(ui('X').value&&ui('Y').value)move(ui('X').valueAsNumber,ui('Y').valueAsNumber,ui('Weight').valueAsNumber)
 })
 on('Ignore',()=>{delete views[active()].obs.points[ui('Mark').value];pristine();resetField();draw()})
 function pointer(event){
  const rect=canvas.getBoundingClientRect(),{origin,scale}=views[active()]
  return [((event.clientX-rect.left)*canvas.width/rect.width-origin)/scale,(event.clientY-rect.top)*canvas.height/rect.height/scale]
 }
 canvas.onpointerdown=e=>{
  const {obs,scale}=views[active()],p=pointer(e)
  let near=null,best=13*canvas.width/(scale*canvas.clientWidth)
  if(editing())return pickGuide(e,obs,p,best)
  if(!selected)for(const [k,q] of Object.entries(obs.points)){
   const d=Math.hypot(q[0]-p[0],q[1]-p[1])
   if(d<best){near=k;best=d}
  }
  if(near)ui('Mark').value=near
  if(!near&&!selected&&obs.points[ui('Mark').value])return
  selected=false;canvas.setPointerCapture(e.pointerId);drag=e.pointerId
  if(!near)move(...p);else{resetField();draw()}
 }
 canvas.onpointermove=e=>{if(drag===e.pointerId)curveDrag?moveGuide(pointer(e)):move(...pointer(e))}
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;curveDrag=null}
 on('Export',()=>download(snapshot(),'Observations.json'))
 handler('Stance','change',pristine)
 on('Fit',async()=>{
  if(busy)return
  busy=true;ui('Fit').disabled=true
  output('Info','Fitting the surface, then binding the joints…')
  try{
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
   const input=snapshot(),before=settings()
   const options={heightCm:shape().heightCm}
   if(ui('Seed').checked)options.body=shape()
   options.stance=ui('Stance').value
   const fit=engine.run(low(),input,options)
   const mesh=solver.connect(fit.head),skin=rig.bind(mesh),lines=[]
   for(const [key,v] of Object.entries(views)){
    const camera=fit.report.final.projections[key],pose=key==='front'?fit.settings.pose:fit.settings.sidePose
    const mask=reader.compare(rig.preview(mesh,skin,pose),key,v.obs,camera)
    v.layer={camera,mask,path:new Path2D(mask.outline)}
    const ratio=(camera.relative*100).toFixed(2)
    const widths=Object.entries(fit.report.final.views[key].sections)
    const reviewed=widths.filter(([,s])=>s.confidence>=.5)
    const worst=reviewed.sort((a,b)=>Math.abs(b[1].relative)-Math.abs(a[1].relative))[0]
    const error=worst&&Math.abs(worst[1].relative)>.04
     ?' · Check '+(fields[worst[0]]??label(worst[0]))+' ('+(100*worst[1].relative).toFixed(1)+'%)':''
    lines.push((key==='front'?'Front':'Profile')+' · '+ratio+'% of figure height'+error)
   }
   restore(fit.settings);setShape(fit.settings.body);install(fit.cage,fit.head)
   previous=before;report=fit.report
   ui('Files').hidden=false
   const warn=report.poseNeedsReview||report.final.restNeedsReview||report.low.restNeedsReview

   const prior=report.review.find(q=>q.code==='prior')
   const action=report.review.find(q=>['curves','stance','pose','projection','section','clearance'].includes(q.code))
   const stance=report.poseFit
   const match=stance.usedArms.length?' · arm target '+stance.target.toFixed(1)+'° from vertical':' · template arms'
   const distance=report.curveFit?.after.matched?
    'Guide error before / after · '+[report.curveFit.before,report.curveFit.after].map(x=>(100*x.relative).toFixed(2)+'%').join(' / '):
    'No matched curves. Review the guides before accepting the surface.'
   output('Info',distance+'\n'+report.stance+'-pose'+match+'\nProjected joint and landmark RMS\n'+lines.join('\n')+'\nTeal shows the fitted surface.'+
    (report.coverage?'\nPreset scale · torso / arms / legs · '+['scale','armScale','legScale'].map(k=>Math.round(100*report.coverage[k])+'%').join(' / '):'')+
    (Object.keys(report.sizeGuards).length?'\nMinimum size applied to '+Object.keys(report.sizeGuards).join(' and ')+'.':'')+
    (stance.clearance?' Stance opened for clearance.':'')+
    (warn?' Surface needs review.':'')+
    (report.restArmLift?' Rest arms raised by '+report.restArmLift+'° for clearance.':'')+
    (prior?'\nStarting values kept for '+prior.fields.map(k=>fields[k]??label(k)).join(', ')+'.':'')+
    (!views.side?'\nFront only. Depth is estimated.':'')+
    (action?'\n'+action.action:''),warn)
   show();selectPose(active());draw()
  }catch(err){output('Info',err.message,true)}
  finally{busy=false;ui('Fit').disabled=!views.front}
 })
 on('Undo',()=>{
  const data=previous
  restore(data);setShape(data.body);pristine();draw()
 })
 on('Report',()=>download(report,'StandingReport.json'))
 on('Overlay',()=>{
  const v=views[active()]
  download(reader.overlay(v.obs,v.layer.camera,v.layer.mask),active()+'.svg')
 })
 resetPose()
 return {busy:()=>busy,preview,topology,settings,validate,restore,metrics,changed,resetPose,active:()=>ui('Preview').checked}
}
if(typeof module!=='undefined')module.exports=StandingPanel
