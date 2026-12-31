'use strict'
// Estimate a draft in the same image coordinate system as the body. The
// existing Face Lab estimator works in a box around the eyes and chin.
const {fit}=require('../Engine/face.cjs')
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a))
function sample(img,roi){
 const width=384,height=Math.round(width*roi.h/roi.w)
 const data=new Uint8ClampedArray(width*height*4)
 const ix=(x,y)=>4*(clamp(y,0,img.height-1)*img.width+clamp(x,0,img.width-1))
 for(let j=0;j<height;j++){
  const y=roi.y+(j+.5)*roi.h/height-.5,v=Math.floor(y),b=y-v
  for(let i=0;i<width;i++){
   const x=roi.x+(i+.5)*roi.w/width-.5,u=Math.floor(x),a=x-u
   const tl=ix(u,v),tr=ix(u+1,v),bl=ix(u,v+1),br=ix(u+1,v+1)
   for(let k=0;k<4;k++)data[4*(j*width+i)+k]=(1-b)*((1-a)*img.data[tl+k]+a*img.data[tr+k])+b*((1-a)*img.data[bl+k]+a*img.data[br+k])
  }
 }
 return {width,height,data}
}
function estimate(image,front,guide){
 const {chin,crown}=front.points
 const h=chin[1]-crown[1],left=guide?.hints?.rightEye,right=guide?.hints?.leftEye
 const both=left?.[2]>.18&&right?.[2]>.18&&right[0]-left[0]>.135*h&&right[0]-left[0]<.64*h
 const ex=both?(left[0]+right[0])/2:(chin[0]+crown[0])/2
 const ey=both?(left[1]+right[1])/2:crown[1]+.615*h
 const span=both?right[0]-left[0]:.32*h
 const warnings=[]
 const reject=reason=>({status:'keep-source',warnings:[...warnings,reason]})
 if(!both)warnings.push('Eye centres were inferred from the body marks. Check both eyes.')
 if(h<50||span<15)return reject('Provide a larger face crop or a solved face. There are too few source pixels for the eye line.')
 if(both&&Math.abs(left[1]-right[1])>.22*span||ey<.32*h+crown[1]||ey>chin[1]-.1*h)
  return reject('Check the head angle, crown, chin and eye line before fitting the face.')
 const w=clamp(span*2.45,.66*h,1.13*h)
 const rect={x:ex-w/2,y:ey-.183*w,w,h:clamp(chin[1]-ey+.255*w,.5*w,1.08*w)}
 if(rect.x<0||rect.y<0||rect.x+w>image.width||rect.y+rect.h>image.height)
  return reject('The face box extends beyond the image. Check the crop.')
 const {pts,palette,weak}=fit.estimate(sample(image,rect),rect)
 const drift=Math.hypot(pts.chin[0]-chin[0],pts.chin[1]-chin[1])/h
 const eyeDrift=Math.hypot(pts.iris[0]-ex-span/2,pts.iris[1]-ey)/span
 if(drift<.12&&chin[2]>=.95)pts.chin=chin.slice(0,2)
 const parameters={ears:1}
 // Whole-body models often shrink drawn eyes. Use their mouth only as a
 // secondary cue and leave lid apertures to the image-space fitter.
 const face=guide?.face68
 if(face&&[48,54,62,66].every(i=>face[i]?.[2]>.36)){
  const width=face[54][0]-face[48][0],gap=face[66][1]-face[62][1]
  const t=fit.transform(pts)
  if(gap>Math.max(2,.13*width)&&gap<.235*h&&width>.10*h&&width<.45*h&&
    Math.abs(face[62][1]-pts.lip[1])<.085*h&&Math.abs(face[62][0]-ex)<.093*h){
   parameters.mouthGap=clamp(gap/t.W,0,.26)
   pts.lip=[pts.lip[0],face[62][1]]
   pts.mouth=[pts.lip[0]+.5*width,(face[48][1]+face[54][1])/2]
   warnings.push('Check the estimated open mouth and expression against the original.')
  }
 }
 const {limited,relative}=fit.fit(pts,parameters)
 if(weak)warnings.push('Low eye or lash contrast. Place the lid and iris marks manually.')
 if(eyeDrift>.22||drift>.13)warnings.push('Body and facial landmarks disagree. Check the eye line and chin.')
 if(limited.length)warnings.push('Check limited controls for '+limited.join(', ')+'.')
 const accepted=both&&!weak&&eyeDrift<=.22&&drift<=.13&&relative<=.135&&limited.length<5
 warnings.push('Verify the jaw, eyelids, brows, mouth and ear silhouette on the source. Ear placement follows the matched preset.')
 const draft={format:'face-landmarks/v1',parameters,palette,points:pts}
 return {status:accepted?'draft-applied':'keep-source',warnings,rect,eyeDrift,chinDrift:drift,relative,limited,draft}
}
module.exports=estimate
