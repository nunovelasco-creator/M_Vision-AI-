'use strict';
const T=require('./theme'),pages=require('./state').pages,C=T.colors;
const VIEW={x:112,y:85,w:1390,h:418};
const modules=[
 {icon:'camera',name:'ICAM2',state:'Sem vídeo live',led:'#77818e'},
 {icon:'target',name:'KAFAS4',state:'Catalogado — não ligado',led:'#e9ae55'},
 {icon:'wheel',name:'SAS',state:'Catalogado — não ligado',led:'#e9ae55'},
 {icon:'layers',name:'Environmental Model',state:'Não ligado',led:'#77818e'},
 {icon:'chip',name:'IA',state:'Não instalada',led:'#77818e'}
];
function glyph(cv,k,x,y,c){
 const r=(a,b,w,h)=>cv.fillRect(x+a,y+b,w,h,c);
 const l=(a,b,d,e)=>{if(cv.line)cv.line(x+a,y+b,x+d,y+e,2,c);else{const n=Math.max(Math.abs(d-a),Math.abs(e-b),1);for(let i=0;i<=n;i++)r(Math.round(a+(d-a)*i/n),Math.round(b+(e-b)*i/n),2,2);}};
 const ring=(a,b,rad)=>{for(let i=0;i<32;i++){const t=i*Math.PI/16;r(Math.round(a+Math.cos(t)*rad),Math.round(b+Math.sin(t)*rad),2,2);}};
 switch(k){
 case 'bird':l(-8,-15,8,-15);l(-8,15,8,15);l(-8,-15,-8,15);l(8,-15,8,15);r(-5,-7,11,3);r(-5,5,11,3);break;
 case 'radar':ring(0,0,14);ring(0,0,8);r(-1,-1,3,3);l(0,0,10,-10);break;
 case 'camera':l(-14,-9,14,-9);l(-14,10,14,10);l(-14,-9,-14,10);l(14,-9,14,10);ring(0,0,6);r(-8,-13,8,4);break;
 case 'target':ring(0,0,11);l(-16,0,-6,0);l(6,0,16,0);l(0,-16,0,-6);l(0,6,0,16);break;
 case 'wheel':ring(0,0,13);ring(0,0,3);l(-12,-3,0,0);l(12,-3,0,0);l(0,0,0,12);break;
 case 'layers':for(let i=0;i<3;i++){const z=-10+i*8;l(-14,z,0,z-5);l(0,z-5,14,z);l(14,z,0,z+5);l(0,z+5,-14,z);}break;
 case 'chip':l(-10,-10,10,-10);l(-10,10,10,10);l(-10,-10,-10,10);l(10,-10,10,10);for(let i=-6;i<=6;i+=6){r(i,-15,2,5);r(i,11,2,5);r(-15,i,5,2);r(11,i,5,2);}r(-4,-4,8,8);break;
 case 'diag':l(-11,0,11,0);l(0,-11,0,11);ring(0,0,14);break;
 case 'settings':ring(0,0,8);for(let i=0;i<8;i++){const t=i*Math.PI/4;l(Math.round(9*Math.cos(t)),Math.round(9*Math.sin(t)),Math.round(14*Math.cos(t)),Math.round(14*Math.sin(t)));}break;
 case 'info':ring(0,0,13);r(-1,-7,3,3);r(-1,-1,3,8);break;
 case 'back':l(12,0,-12,0);l(-12,0,-3,-9);l(-12,0,-3,9);break;
 case 'power':for(let i=3;i<30;i++){const a=i*Math.PI/16-Math.PI/2;r(Math.round(Math.cos(a)*12),Math.round(Math.sin(a)*12),2,2);}l(0,-15,0,-3);break;
 }
}
function draw(cv,d){
 const targets=[];const tx=(s,x,y,n,c)=>T.text(cv,s,x,y,n,c);
 const button=(id,title,x,y,w,h,active)=>{T.card(cv,x,y,w,h,active);tx(title,x+10,y+h-14,17);targets.push({id,x,y,w,h});};
 const iconButton=(id,key,x,y,w,h,active)=>{T.card(cv,x,y,w,h,active);if(active)T.stripes(cv,x+9,y+7,5,3);glyph(cv,key,x+w/2,y+h/2-1,active?C.blue:C.ink);targets.push({id,x,y,w,h});};
 T.carbon(cv,d.theme);cv.fillRect(0,38,1600,41,'#0c1015');T.stripes(cv,18,50,12,16);tx('M_VISION AI',68,67,24);tx(pages[d.page]||'',260,67,22,C.muted);tx('STARTUP V0.3.0',1390,66,17,C.muted);
 if(d.blocked){tx('Pré-visualização bloqueada',400,240,34,C.amber);tx('Sinal de veículo parado obrigatório.',400,280,24,C.muted);return targets;}
 if(d.closed){tx('Aplicação encerrada',400,240,32);return targets;}
 ['bird','radar','chip','diag','settings','info'].forEach((k,i)=>iconButton('page-'+i,k,12,85+i*50,88,46,d.page===i));
 iconButton('back','back',12,391,88,48,false);iconButton('shutdown','power',12,449,88,48,false);
 T.card(cv,VIEW.x,VIEW.y,VIEW.w,VIEW.h,false);
 T.card(cv,1514,85,74,418,false);
 modules.forEach((m,i)=>{const y=119+i*75;glyph(cv,m.icon,1542,y,C.ink);T.rect(cv,1563,y-5,10,10,5,m.led);if(i<4)cv.fillRect(1526,y+34,50,1,'#384350');});
 tx(d.source,132,115,19,C.amber);
 if(d.page<=2){
  const road={x:145,y:130,w:1324,h:310},cx=807,cy=370;
  cv.fillRect(road.x,road.y,road.w,road.h,d.page===1?'#152331':'#353e47');
  [road.x,road.x+road.w-3].forEach(x=>cv.fillRect(x,road.y,3,road.h,'#d0d5da'));
  [cx-220,cx+220].forEach(x=>{for(let y=135;y<430;y+=28)cv.fillRect(x,y,3,15,'#a5afb9');});
  for(const a of d.objects){
   const s=d.page===0?1:Math.max(.4,Math.min(1.1,1-a.x/100)),x=cx+a.y*63*d.zoom*s,y=cy-a.x*5*d.zoom*s,w=Math.max(5,a.width*24*s*d.zoom),h=Math.max(6,a.length*7*s*d.zoom);
   if(x-w/2<road.x+4||x+w/2>road.x+road.w-4||y-h/2<road.y||y+h/2>road.y+road.h)continue;
   T.rect(cv,x-w/2,y-h/2,w,h,5,a.kind==='truck'?'#aab5bf':'#8caabb');
   cv.fillRect(x-w*.3,y-h*.28,w*.6,Math.max(3,h*.24),'#273b50');
  }
  T.rect(cv,cx-23,cy-29,46,58,8,'#e1e8ef');cv.fillRect(cx-17,cy-20,34,21,'#24364d');cv.fillRect(cx-17,cy+21,9,4,C.red);cv.fillRect(cx+8,cy+21,9,4,C.red);
  tx(d.page===2?'Conceito — sem IA ativa':'Geometria experimental',1000,115,16,C.muted);
  if(d.gap)tx('SEM AMOSTRA',132,470,18,C.amber);else tx('Objetos: '+d.objects.length,132,470,18,C.muted);
  if(d.rec)tx((d.elapsed/1000).toFixed(1)+' / '+(d.duration/1000).toFixed(1)+' s',320,470,18,C.muted);
  button('zoom-','−',1090,448,65,45,false);button('zoom+','+',1162,448,65,45,false);
  button('demo','Demo',1234,448,110,45,!d.rec);if(d.rec)button('play',d.playing?'Pausa':'Play',1351,448,130,45,d.playing);
 }else if(d.page===3){
  tx('Diagnóstico dos módulos — receção experimental',132,155,25);
  modules.forEach((m,i)=>{const y=188+i*40;T.rect(cv,135,y-12,10,10,5,m.led);glyph(cv,m.icon,169,y-5,C.ink);tx(m.name,195,y,19);tx(m.state,465,y,19,C.muted);});
  tx('LED âmbar: catalogado / cinzento: inativo ou não validado',132,410,17,C.muted);tx(d.diag,132,440,18,C.muted);
  if(d.logs.length)tx(d.logs[d.logs.length-1],132,470,16,C.muted);
  if(d.probe){const p=d.probe;tx('Car Radar / recolha de dados',815,185,24,C.blue);tx(p.status+(p.active?' · '+p.seconds+' s':''),815,220,19,C.amber);
   p.groups.forEach((g,i)=>tx(g.group+': '+g.receiving+' com dados / '+g.available+' disponíveis / '+g.tried+' testadas',815,250+i*31,17,C.muted));
   if(!p.active)button('probe-start','Recolher e exportar',815,350,310,48,false);
   if(!p.active&&p.saved)button('probe-export','Exportar novamente',1135,350,340,48,false);
   if(p.saved)tx(p.saved.file,815,425,16,C.muted);
  }
 }else if(d.page===4){
  tx('Personalização',132,170,28);button('theme',d.theme==='carbon'?'Carbono: ON':'Grafite: ON',132,195,280,55,true);tx('Zoom: '+d.zoom.toFixed(1)+'x',132,295,22);button('zoom-','Zoom -',132,320,140,52,false);button('zoom+','Zoom +',285,320,140,52,false);
 }else{tx('M_Vision AI Startup V0.3.0',132,175,31);tx('BMW ID7 / G31 LCI',132,225,22,C.muted);tx('Aplicação independente da M_Tube',132,260,22);tx('DKOMBI e HUD: fases posteriores',132,300,20,C.muted);tx('Sem controlo do veículo. Sem assistência à condução.',132,350,21,C.amber);}
 return targets;
}
module.exports={draw,VIEW,modules};
