'use strict';
const fs=require('fs');
const terms=/environmentalmodel|objectfusion|objectrecognition|laneboundaries|lanecenterlines|freespace|landmarks|icam2|kafas|sas2018|dasvideo|dkombi|0x(?:d00[23467]|d018|d024|d026|f13[89a])/i;
function scan(input){
 const found=[];let nodes=0;
 function walk(v,depth){
  if(++nodes>250000||depth>32)throw Error('catalog limits exceeded');
  if(!v||typeof v!=='object')return;
  for(const k of Object.keys(v)){
   if(terms.test(k)&&found.length<200)found.push({term:k.slice(0,180),evidence:'key match only'});
   const x=v[k];if(typeof x==='string'&&terms.test(x)&&found.length<200)found.push({term:x.match(terms)[0],evidence:'value match only'});
   else if(x&&typeof x==='object')walk(x,depth+1);
  }
 }
 walk(input,0);return {status:'CATALOG_HINTS_ONLY',matches:found,liveConfirmed:false};
}
if(require.main===module){
 const p=process.argv[2];if(!p)throw Error('provide exported catalog JSON');
 if(fs.statSync(p).size>32*1024*1024)throw Error('catalog too large');
 console.log(JSON.stringify(scan(JSON.parse(fs.readFileSync(p,'utf8'))),null,2));
}
module.exports={scan};
