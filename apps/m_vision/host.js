'use strict';
const state=require('./state'),screen=require('./screen'),probe=require('./probe'),local=require('./probe-local');
function gate(){let stamp=-1,speed=null;return {
 update(v,now){const n=v&&v.speedVehicleCentreOfGravity;if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>=65535){stamp=-1;speed=null;return;}speed=n*.015625;stamp=now;},
 allowed(now){return stamp>=0&&now>=stamp&&now-stamp<=3000&&speed===0;},clear(){stamp=-1;speed=null;}
};}
function start(ctx){
 const g=gate(),s=state.create();let closed=false,targets=[];
 function focus(){try{return !closed&&ctx.display.active('MAIN')===true&&ctx.ui.hasFocus('MAIN')===true;}catch(e){return false;}}
 const p=probe.create({allowed:()=>focus()&&g.allowed(Date.now()),watch:(iface,handlers)=>ctx.signals.watch(iface,'1',handlers,ctx.log),local:local.local,save:r=>local.save(ctx,r)});
 function stop(){clearInterval(probeTimer);p.stop();closed=true;g.clear();targets=[];s.action('shutdown',Date.now());}
 const probeTimer=setInterval(()=>p.tick(),250);if(probeTimer.unref)probeTimer.unref();
 if(ctx.app&&ctx.app.on)ctx.app.on('shutdown',stop);
 if(ctx.onPanic)ctx.onPanic(on=>{if(on!==false)stop();});
 if(ctx.signals&&typeof ctx.signals.watch==='function'){try{Promise.resolve(ctx.signals.watch('de.bmw.infotainment.vehicle.Vehicle2','1',{statusCarSpeed2:v=>g.update(v,Date.now())},ctx.log,{pollMs:1000})).catch(()=>g.clear());}catch(e){g.clear();}}
 function choose(id){if(!focus()||!g.allowed(Date.now())||!targets.some(t=>t.id===id))return false;if(id==='probe-start'){p.start().catch(()=>{});return true;}if(id==='probe-export'){p.exportLast();return true;}s.action(id,Date.now());if(s.closed()){stop();if(ctx.ui.close)ctx.ui.close('MAIN');}return true;}
 if(ctx.onTap)ctx.onTap((x,y)=>{const b=targets.find(a=>x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h);if(b)choose(b.id);});
 // Fixed app-private recording only; no external file traversal or vehicle requests.
 try{const fs=require('fs'),path=require('path');if(ctx.dataDir){const p=path.join(ctx.dataDir,'recording.json'),st=fs.lstatSync(p);if(st.isFile()&&st.size<=2*1024*1024)s.load(fs.readFileSync(p,'utf8'),Date.now());}}catch(e){}
 try{const fs=require('fs'),p='/etc/oap/someip/someip-interfaces.json',st=fs.statSync(p);if(st.size<=8*1024*1024){const raw=fs.readFileSync(p,'utf8');const terms=['environmentalmodel','objectfusion','objectrecognition','icam2','kafas','laneboundaries'];const v=raw.toLowerCase();s.setDiagnostic(terms.filter(t=>v.indexOf(t)!==-1).length+' / '+terms.length+' termos no catálogo; não prova receção');}}catch(e){s.setDiagnostic('Catálogo indisponível neste runtime');}
 ctx.loop('MAIN',4,()=>{
  p.tick();if(!focus()){targets=[];s.pause(Date.now());return;}
  const now=Date.now(),blocked=!g.allowed(now);
  if(blocked)s.pause(now);
  const cv=ctx.canvas(1600,520).clear('#101216');
  targets=screen.draw(cv,Object.assign(s.snapshot(now),{blocked,probe:p.snapshot()}));
  if(cv.target)targets.forEach(t=>cv.target(t.x,t.y,t.w,t.h,()=>choose(t.id),t.id,10));
  return ctx.ui.image('MAIN_GFX',cv);
 });
 return {stop};
}
module.exports={start,gate};
