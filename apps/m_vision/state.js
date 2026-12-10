'use strict';
const scene=require('./scene'),recording=require('./recording');
const pages=['Bird View','M Radar','Reality AI','Diagnóstico','Definições','Sobre'];
function create(){
 let page=0,theme='carbon',zoom=1,rec=null,start=0,playing=false,offset=0,diag='NOT CHECKED',err='',closed=false;
 const journal=[];
 function log(s){journal.push(String(s).slice(0,120));if(journal.length>8)journal.shift();}
 function action(id,now){
  if(closed)return;
  if(/^page-[0-5]$/.test(id))page=Number(id.slice(5));
  else if(id==='back')page=0;
  else if(id==='theme')theme=theme==='carbon'?'graphite':'carbon';
  else if(id==='zoom+')zoom=Math.min(1.4,zoom+.1);
  else if(id==='zoom-')zoom=Math.max(.6,zoom-.1);
  else if(id==='demo'){rec=null;playing=false;offset=0;err='';log('SIMULATION SELECTED');}
  else if(id==='play'&&rec){if(playing){offset=Math.min(rec.duration,offset+Math.max(0,now-start));playing=false;}else{if(offset>=rec.duration)offset=0;start=now;playing=true;}}
  else if(id==='shutdown'){closed=true;playing=false;rec=null;log('SHUTDOWN');}
 }
 function load(s,now){try{rec=recording.parse(s);offset=0;start=now;playing=false;err='';log('OFFLINE RECORDING LOADED');return true;}catch(e){err='Ficheiro inválido';log('IMPORT REJECTED');return false;}}
 function snapshot(now){
  const t=rec?Math.min(rec.duration,offset+(playing?Math.max(0,now-start):0)):0;
  if(rec&&playing&&t>=rec.duration){offset=rec.duration;playing=false;}
  const f=rec?recording.at(rec,t):scene.demo(now);
  return {page,theme,zoom,source:rec?'OFFLINE / NÃO VALIDADO':'SIMULAÇÃO',objects:f?f.objects:[],gap:!f,playing,rec:!!rec,elapsed:t,duration:rec?rec.duration:0,diag,err,closed,logs:journal.slice()};
 }
 return {action,load,snapshot,setDiagnostic:s=>{diag=String(s).slice(0,100);log('CATALOG '+diag);},pause(now){if(playing)action('play',now);},closed:()=>closed};
}
module.exports={create,pages};
