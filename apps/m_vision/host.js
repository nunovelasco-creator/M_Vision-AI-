'use strict';
const scene=require('./scene');
const modes=['Bird View','M Radar','Reality AI (concept)','Diagnostics'];
function gate(){let stamp=-1,speed=null;return {
 update(v,now){const n=v&&v.speedVehicleCentreOfGravity;if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>=65535){stamp=-1;speed=null;return;}speed=n*.015625;stamp=now;},
 allowed(now){return stamp>=0&&now>=stamp&&now-stamp<=3000&&speed===0;},
 clear(){stamp=-1;speed=null;}
};}
function start(ctx){
 const g=gate();let closed=false,mode=0;
 function stop(){closed=true;g.clear();}
 if(ctx.app&&ctx.app.on)ctx.app.on('shutdown',stop);
 if(ctx.onPanic)ctx.onPanic(on=>{if(on!==false)stop();});
 if(ctx.signals&&typeof ctx.signals.watch==='function'){
  try{Promise.resolve(ctx.signals.watch('de.bmw.infotainment.vehicle.Vehicle2','1',{statusCarSpeed2:v=>g.update(v,Date.now())},ctx.log,{pollMs:1000})).catch(()=>g.clear());}catch(e){g.clear();}
 }
 const boxes=modes.map((label,i)=>({label,i,x:25,y:110+i*68,w:340,h:55}));
 function choose(i){if(!closed&&g.allowed(Date.now()))mode=i;}
 ctx.loop('MAIN',4,()=>{
  if(closed)return;
  // Do not paint or handle input without positive foreground ownership.
  if(!ctx.display||typeof ctx.display.active!=='function'||ctx.display.active('MAIN')!==true)return;
  const cv=ctx.canvas(1600,520).clear('#10151d');
  const label=(s,x,y,n,c)=>cv.text(s,x,y,n,c,{literal:true});
  cv.fillRect(25,65,30,5,'#62b5ea');cv.fillRect(58,65,30,5,'#2856a5');cv.fillRect(91,65,30,5,'#e33249');
  label('M_Vision AI | STARTUP 0.1.0',136,70,25,'#ffffff');
  if(!g.allowed(Date.now())){
   label('PREVIEW BLOCKED — stationary signal required',100,235,32,'#f3bf80');
   return ctx.ui.image('MAIN_GFX',cv);
  }
  for(const b of boxes){
   cv.fillRect(b.x,b.y,b.w,b.h,b.i===mode?'#25426c':'#202b39');label(b.label,b.x+14,b.y+36,21,'#ffffff');
   if(typeof cv.target==='function')cv.target(b.x,b.y,b.w,b.h,()=>{choose(b.i);},'mode-'+b.i,10);
  }
  label('SIMULATION ONLY / NO LIVE SENSORS',405,105,23,'#f3bf80');
  if(mode===3){
   label('ICAM2: not connected',430,175,25,'#cbd5e1');label('KAFAS / SAS: not connected',430,225,25,'#cbd5e1');
   label('Neural inference: not installed',430,275,25,'#cbd5e1');label('BMW catalog: offline inspection only',430,325,25,'#cbd5e1');
  }else{
   cv.fillRect(760,125,360,360,'#323b46');
   [835,940,1045].forEach(x=>{for(let y=135;y<470;y+=35)cv.fillRect(x,y,3,18,'#c9d1da');});
   const now=Date.now(),f=scene.accept(scene.demo(now),now);
   for(const a of f.objects){const p=scene.project(a.x,a.y,modes[mode]),w=a.width*15*p.scale,h=a.length*5*p.scale;cv.fillRect(p.x-w/2,p.y-h/2,w,h,'#8eabbc');}
   cv.fillRect(923,331,34,40,'#e2e8f0');cv.fillRect(928,339,24,17,'#24364d');
   label(modes[mode],1150,190,24,'#ffffff');label('Synthetic geometry',1150,230,20,'#a8b7c8');
   label('No camera pixels or AI',1150,265,20,'#a8b7c8');
  }
  return ctx.ui.image('MAIN_GFX',cv);
 });
 return {stop};
}
module.exports={start,gate};
