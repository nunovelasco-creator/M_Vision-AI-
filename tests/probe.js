'use strict';
const assert=require('assert'),P=require('../apps/m_vision/probe'),L=require('../apps/m_vision/probe-local');
(async()=>{let t=1000,ok=true,shutdown=0,saved=null;const p=P.create({now:()=>t,allowed:()=>ok,local:()=>({}),watch:async(i,h)=>{h[Object.keys(h)[0]]({PositionX:2,VIN:'abc',text:'private'});return {available:true,shutdown:()=>shutdown++};},save:r=>{saved=r;return {usb:true,local:true,file:'M_Vision_AI_Report.json'};}});
await p.start();assert(p.snapshot().groups.every(g=>g.receiving>0));assert(!saved);t+=P.limit;p.tick();assert(saved&&!saved.validatedObjectCoordinates&&!saved.videoDecoded);assert(shutdown===20);assert(!JSON.stringify(saved).includes('abc'));assert(!JSON.stringify(saved).includes('private'));assert(p.snapshot().saved.usb);
await p.start();ok=false;p.tick();assert(!p.snapshot().active);assert.strictEqual(await p.start(),false);
assert.deepStrictEqual(L.usbMounts('/dev/sda1 /media/usb vfat rw,relatime 0 0\n/dev/sda2 /mnt ext4 rw 0 0\n/dev/sdb1 /media/ro vfat ro 0 0',()=>true),['/media/usb']);
console.log('Probe tests passed');})().catch(e=>{console.error(e);process.exitCode=1;});
