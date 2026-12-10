'use strict';
const assert=require('assert'),rec=require('../apps/m_vision/recording'),state=require('../apps/m_vision/state'),screen=require('../apps/m_vision/screen');
const data=JSON.stringify(require('../fixtures/offline-demo.json')),r=rec.parse(data);
assert.strictEqual(r.duration,1000);assert.strictEqual(rec.at(r,300).t,250);assert.strictEqual(rec.at(r,1001),null);assert.throws(()=>rec.parse('{"schema":1,"frames":[]}'));
const s=state.create();assert.strictEqual(s.snapshot(0).source,'SIMULAÇÃO');assert(s.load(data,0));assert(s.snapshot(0).source.startsWith('OFFLINE'));s.action('play',100);assert.strictEqual(s.snapshot(400).elapsed,300);s.pause(400);assert.strictEqual(s.snapshot(700).elapsed,300);s.action('demo',800);assert.strictEqual(s.snapshot(800).source,'SIMULAÇÃO');
const texts=[],cv={fillRect(){},roundRect(){},text(t){texts.push(t);}};
for(let i=0;i<6;i++){s.action('page-'+i,0);const targets=screen.draw(cv,s.snapshot(0));assert(targets.length>=8);for(const t of targets)assert(t.x>=0&&t.y>=38&&t.x+t.w<=1600&&t.y+t.h<=520);}
assert.strictEqual(screen.draw(cv,{...s.snapshot(0),blocked:true}).length,0);assert(texts.includes('SIMULAÇÃO'));s.action('shutdown',0);assert(s.closed());
console.log('V0.2 replay, labeling, layout and shutdown tests passed');
