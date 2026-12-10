'use strict';
const colors={bg:'#101216',ink:'#f1f5f9',muted:'#a8b7c8',blue:'#56bceb',navy:'#2654a9',red:'#e52b43',amber:'#f3bf80'};
function rect(cv,x,y,w,h,r,c){if(cv.roundRect)cv.roundRect(x,y,w,h,r,c);else cv.fillRect(x,y,w,h,c);}
function carbon(cv,mode){cv.fillRect(0,0,1600,520,colors.bg);if(mode!=='carbon')return;for(let y=38;y<520;y+=24)for(let x=0;x<1600;x+=64){let p=x+((y-38)/24%2)*32;if(p>=1600)continue;cv.fillRect(p,y,Math.min(32,1600-p),Math.min(12,520-y),'#181b20');}}
function stripes(cv,x,y,w,h){[colors.blue,colors.navy,colors.red].forEach((c,i)=>cv.fillRect(x+i*(w+3),y,w,h,c));}
function card(cv,x,y,w,h,active){rect(cv,x,y+3,w,h-3,10,'#06080b');rect(cv,x,y,w,h-3,10,active?'#56bceb':'#46515e');rect(cv,x+2,y+2,w-4,h-7,8,active?'#213c53':'#222a35');cv.fillRect(x+12,y+4,w-24,1,'#667888');cv.fillRect(x+12,y+h-6,w-24,1,'#10151d');}
function text(cv,s,x,y,n,c){cv.text(String(s),x,y,n,c||colors.ink,{literal:true});}
module.exports={colors,rect,carbon,stripes,card,text};
