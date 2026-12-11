'use strict';
const candidates=require('./probe-candidates');
const limit=30000;
function sample(v,depth,budget){
 if(depth>4||budget.n--<=0)return null;
 if(typeof v==='number')return Number.isFinite(v)?v:null;
 if(typeof v==='boolean'||v===null)return v;
 // Do not export arbitrary text, identifiers, or binary strings.
 if(typeof v==='string')return '[text omitted]';
 if(!v||typeof v!=='object')return null;
 if(Array.isArray(v))return v.slice(0,12).map(x=>sample(x,depth+1,budget));
 const out=Object.create(null);for(const k of Object.keys(v).slice(0,24)){
  if(!/^[a-zA-Z0-9_]{1,80}$/.test(k)||/vin|serial|password|token|key|location|latitude|longitude|gps|address|imei|mac|account|user|phone|ssid/i.test(k))continue;
  out[k]=sample(v[k],depth+1,budget);
 }return out;
}
function create(o){
 let run=null,epoch=0,report=null,status='Pronto',saved=null;
 const now=o.now||Date.now;
 function dispose(r){for(const sub of r.subs){try{if(sub&&sub.shutdown)Promise.resolve(sub.shutdown()).catch(()=>{});}catch(e){}}r.subs=[];}
 function end(reason,save){
  const r=run;if(!r)return;run=null;epoch++;dispose(r);
  report={schema:1,version:'0.3.0',started:r.started,ended:now(),reason,validatedObjectCoordinates:false,videoDecoded:false,uds:'not executed: unverified object DIDs',interfaces:r.entries,localStart:r.localStart,localEnd:o.local(),limits:{durationMs:limit,maxSamplesPerField:3,stringsOmitted:true}};
  status=reason==='complete'?'Recolha concluída':'Recolha interrompida';
  if(save&&o.allowed()){try{saved=o.save(report);status=saved.usb?'Exportado para USB':saved.local?'Guardado localmente; USB indisponível':'Falha ao guardar';}catch(e){status='Falha ao guardar';}}
 }
 async function start(){
  if(run||!o.allowed())return false;
  const e=++epoch,r={started:now(),subs:[],entries:candidates.map(c=>({group:c.group,iface:c.iface,state:'not tried',fields:c.fields.map(name=>({name,count:0,samples:[]}))})),localStart:o.local()};
  run=r;status='A recolher (30 s)';saved=null;
  for(let i=0;i<candidates.length;i++){
   if(run!==r||e!==epoch||!o.allowed()||now()-r.started>=limit)break;
   const c=candidates[i],entry=r.entries[i],handlers={};entry.state='checking';
   for(const f of entry.fields)handlers[f.name]=v=>{
    if(run!==r||e!==epoch||!o.allowed()||now()-r.started>=limit)return;
    f.count++;entry.state='data received';
    if(f.samples.length<3)f.samples.push({ms:now()-r.started,value:sample(v,0,{n:100})});
   };
   try{const sub=await o.watch(c.iface,handlers);
    if(run!==r||e!==epoch){if(sub&&sub.shutdown)try{await sub.shutdown();}catch(e){}break;}
    if(sub)r.subs.push(sub);
    if(entry.state!=='data received')entry.state=sub&&sub.available?'provider available':sub&&sub.error?'not available / error':'no provider yet';
   }catch(e){entry.state='not available / error';}
  }
  return true;
 }
 function tick(){if(!run)return;if(!o.allowed())end('focus or stationary condition lost',false);else if(now()-run.started>=limit)end('complete',true);}
 function snapshot(){const entries=run?run.entries:report?report.interfaces:[];return {status,active:!!run,seconds:run?Math.max(0,Math.ceil((limit-(now()-run.started))/1000)):0,groups:['ADAS','BSM','CHASSIS'].map(group=>{const a=entries.filter(x=>x.group===group);return {group,tried:a.filter(x=>x.state!=='not tried').length,available:a.filter(x=>x.state==='provider available'||x.state==='data received').length,receiving:a.filter(x=>x.state==='data received').length};}),saved};}
 function exportLast(){if(!run&&report&&o.allowed()){try{saved=o.save(report);status=saved.usb?'Exportado para USB':saved.local?'Guardado localmente; USB indisponível':'Falha ao guardar';}catch(e){status='Falha ao guardar';}}}
 return {start,tick,snapshot,exportLast,stop:()=>end('cancelled',false)};
}
module.exports={create,sample,limit};
