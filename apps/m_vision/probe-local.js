'use strict';
const fs=require('fs'),path=require('path');
function read(p,max){try{const s=fs.readFileSync(p,'utf8');return s.length<=max?s:null;}catch(e){return null;}}
function local(){
 const raw=read('/etc/oap/someip/someip-interfaces.json',8*1024*1024),matches=[];
 const pattern=/environmentalmodel|objectfusion|objectrecognition|laneboundaries|lanecenterlines|freespace|landmarks|icam|dasvideo|kafas|sas2018|blindspot|radar|surround|0x(?:d00[23467]|d018|d024|d026|f13[89a])/i;
 if(raw){try{let n=0;function walk(v,depth){if(++n>150000||depth>20||matches.length>=200||!v||typeof v!=='object')return;for(const k of Object.keys(v)){if(matches.length>=200)break;if(pattern.test(k)&&/^[a-zA-Z0-9_.:-]{1,160}$/.test(k))matches.push(k);const x=v[k];if(typeof x==='string'&&pattern.test(x)&&/^[a-zA-Z0-9_.:-]{1,160}$/.test(x))matches.push(x);else if(x&&typeof x==='object')walk(x,depth+1);}}walk(JSON.parse(raw),0);}catch(e){}}
 const net={};const nr=read('/proc/net/dev',65536);if(nr)nr.split('\n').slice(2).forEach(l=>{const a=l.trim().split(':');if(a.length===2&&/^[a-zA-Z0-9_.-]{1,24}$/.test(a[0])){const b=a[1].trim().split(/\s+/).map(Number);if(b.length>=16&&Number.isFinite(b[0])&&Number.isFinite(b[8]))net[a[0]]={rxBytes:b[0],txBytes:b[8]};}});
 const processes=[];try{for(const p of fs.readdirSync('/proc').filter(s=>/^\d+$/.test(s)).slice(0,2048)){const v=read('/proc/'+p+'/comm',100);if(v&&/icam|dasvideo|avb|camera|video/i.test(v)){const s=v.trim();if(/^[a-zA-Z0-9_.-]{1,32}$/.test(s)&&processes.indexOf(s)<0)processes.push(s);}}}catch(e){}
 return {catalogReadable:!!raw,catalogMatches:Array.from(new Set(matches)),network:net,videoProcessNames:processes,note:'Counters and process names are not evidence of camera frames'};
}
function unescape(s){return s.replace(/\\040/g,' ');}
function usbMounts(raw,isUsb){
 const out=[];for(const l of (raw||'').split('\n')){const a=l.split(' ');if(a.length<4)continue;const dev=a[0],mount=unescape(a[1]);
  if(!/^\/dev\/sd[a-z]+[0-9]+$/.test(dev)||!/^\/(?:media|run\/media|mnt\/usb|var\/opt\/usb)(?:\/|$)/.test(mount)||mount.split('/').includes('..')||!a[3].split(',').includes('rw')||!isUsb(dev))continue;
  out.push(mount);
 }return out;
}
function isUsb(dev){try{const name=dev.split('/').pop();return /\/usb[0-9]+\//.test(fs.realpathSync('/sys/class/block/'+name));}catch(e){return false;}}
function save(ctx,report){
 const data=JSON.stringify(report,null,2),name='M_Vision_AI_Report.json';if(data.length>512*1024)throw Error('report too large');
 function write(dir){try{if(!dir||!fs.statSync(dir).isDirectory())return false;const p=path.join(dir,name);if(fs.existsSync(p)&&!fs.lstatSync(p).isFile())return false;const temp=p+'.tmp';fs.writeFileSync(temp,data,{flag:'wx',mode:384});try{fs.renameSync(temp,p);}catch(e){try{fs.unlinkSync(temp);}catch(e){}throw e;}return true;}catch(e){return false;}}
 const result={local:write(ctx.dataDir),usb:false,file:name};
 for(const m of usbMounts(read('/proc/mounts',128*1024),isUsb)){if(write(m)){result.usb=true;break;}}
 return result;
}
module.exports={local,save,usbMounts};
