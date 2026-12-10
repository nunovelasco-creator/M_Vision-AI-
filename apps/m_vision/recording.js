'use strict';
const scene=require('./scene');
function parse(text){
 if(typeof text!=='string'||text.length>2*1024*1024)throw Error('RECORDING_SIZE');
 const r=JSON.parse(text);
 if(!r||r.schema!==1||!Array.isArray(r.frames)||!r.frames.length||r.frames.length>1200)throw Error('RECORDING_SCHEMA');
 let last=-1;const frames=r.frames.map(f=>{
  if(!f||!Number.isInteger(f.t)||f.t<0||f.t<=last||f.t>120000)throw Error('RECORDING_TIME');
  last=f.t;const clean=scene.accept({schema:1,source:'offline-recording',time:f.t,objects:f.objects},f.t);
  if(!clean)throw Error('RECORDING_OBJECTS');return {t:f.t,objects:clean.objects};
 });
 if(frames[0].t!==0)throw Error('RECORDING_START');
 return {frames,duration:last};
}
function at(r,t){
 if(!r||!Number.isFinite(t)||t<0||t>r.duration)return null;
 let lo=0,hi=r.frames.length-1;while(lo<hi){const m=Math.ceil((lo+hi)/2);if(r.frames[m].t<=t)lo=m;else hi=m-1;}
 const f=r.frames[lo];return t-f.t<=500?f:null;
}
module.exports={parse,at};
