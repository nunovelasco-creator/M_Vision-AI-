'use strict';
const kinds=['car','truck','motorcycle','pedestrian','cyclist','unknown'];
function finite(v,min,max){return typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;}
function accept(frame,now){
 if(!frame||frame.schema!==1||!['simulation','offline-recording','validated-live'].includes(frame.source)||!finite(frame.time,0,now)||now-frame.time>500||!Array.isArray(frame.objects)||frame.objects.length>64)return null;
 const ids=new Set();
 const objects=[];
 for(const a of frame.objects){
  if(!a||typeof a.id!=='string'||a.id.length<1||a.id.length>64||ids.has(a.id)||!kinds.includes(a.kind)||!finite(a.x,-120,120)||!finite(a.y,-60,60)||!finite(a.length,.1,30)||!finite(a.width,.1,5)||!finite(a.yaw,-180,180)||!finite(a.confidence,0,1))return null;
  ids.add(a.id);objects.push({id:a.id,kind:a.kind,x:a.x,y:a.y,length:a.length,width:a.width,yaw:a.yaw,confidence:a.confidence});
 }
 return {schema:1,source:frame.source,time:frame.time,objects};
}
function demo(now){return {schema:1,source:'simulation',time:now,objects:[
 {id:'demo-a',kind:'car',x:19,y:0,length:4.7,width:1.9,yaw:0,confidence:1},
 {id:'demo-b',kind:'truck',x:35,y:-3.5,length:10,width:2.5,yaw:0,confidence:1},
 {id:'demo-c',kind:'car',x:7,y:3.5,length:4.4,width:1.8,yaw:0,confidence:1},
 {id:'demo-d',kind:'motorcycle',x:-5,y:-3.5,length:2.1,width:.8,yaw:0,confidence:1}
]};}
function project(x,y,mode){
 const s=mode==='Bird View'?1:Math.max(.4,Math.min(1.3,1-x/100));
 return {x:940+y*30*s,y:350-x*5*s,scale:s};
}
module.exports={accept,demo,project};
