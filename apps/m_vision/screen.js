'use strict';
const T=require('./theme'),pages=require('./state').pages,C=T.colors;
function draw(cv,d){
 const targets=[];const tx=(s,x,y,n,c)=>T.text(cv,s,x,y,n,c);
 const button=(id,title,x,y,w,h,active)=>{T.card(cv,x,y,w,h,active);T.stripes(cv,x+12,y+9,8,3);tx(title,x+13,y+h-15,19);targets.push({id,x,y,w,h});};
 T.carbon(cv,d.theme);cv.fillRect(0,38,1600,47,'#0c1015');T.stripes(cv,26,55,18,19);tx('M_VISION AI',100,72,29);tx('STARTUP V0.2.0',1320,70,20,C.muted);
 if(d.blocked){tx('Pré-visualização bloqueada',400,240,34,C.amber);tx('Sinal de veículo parado obrigatório.',400,280,24,C.muted);return targets;}
 if(d.closed){tx('Aplicação encerrada',400,240,32);return targets;}
 pages.forEach((s,i)=>button('page-'+i,s,20,95+i*59,265,54,d.page===i));
 button('back','Back',20,455,126,48,false);button('shutdown','Shutdown',152,455,133,48,false);
 T.card(cv,302,95,965,408,false);T.card(cv,1282,95,298,408,false);
 tx(d.source,327,128,22,C.amber);tx('ESTADO DOS MÓDULOS',1301,130,18);
 [['ICAM2','Sem vídeo live'],['KAFAS4','Catalogado'],['SAS','Catalogado'],['ENV MODEL','Não ligado'],['IA','Não instalada']].forEach((a,i)=>{tx(a[0],1301,166+i*55,17,C.blue);tx(a[1],1301,188+i*55,18,C.muted);});
 tx('Uso experimental / parado',1301,479,16,C.amber);
 if(d.page<=2){
  const road={x:575,y:146,w:410,h:315},cx=780,cy=370;
  cv.fillRect(road.x,road.y,road.w,road.h,'#353e47');
  [road.x,road.x+road.w-3].forEach(x=>cv.fillRect(x,road.y,3,road.h,'#d0d5da'));
  [712,848].forEach(x=>{for(let y=150;y<448;y+=28)cv.fillRect(x,y,3,15,'#a5afb9');});
  for(const a of d.objects){
   const s=d.page===0?1:Math.max(.4,Math.min(1.1,1-a.x/100)),x=cx+a.y*38*d.zoom*s,y=cy-a.x*5*d.zoom*s,w=Math.max(5,a.width*14*s*d.zoom),h=Math.max(6,a.length*5*s*d.zoom);
   if(x-w/2<road.x+4||x+w/2>road.x+road.w-4||y-h/2<road.y||y+h/2>road.y+road.h)continue;
   T.rect(cv,x-w/2,y-h/2,w,h,5,a.kind==='truck'?'#aab5bf':'#8caabb');
   cv.fillRect(x-w*.3,y-h*.28,w*.6,Math.max(3,h*.24),'#273b50');
  }
  T.rect(cv,cx-17,cy-24,34,48,7,'#e1e8ef');cv.fillRect(cx-12,cy-16,24,17,'#24364d');cv.fillRect(cx-12,cy+18,7,3,C.red);cv.fillRect(cx+5,cy+18,7,3,C.red);
  tx(pages[d.page],327,179,25);tx(d.page===2?'Conceito 3D':'Geometria experimental',327,211,18,C.muted);
  tx(d.page===2?'Sem reconstrução neuronal':'Sem câmaras em direto',327,241,16,C.muted);
  if(d.gap)tx('SEM AMOSTRA',1010,180,18,C.amber);
  tx('Objetos: '+d.objects.length,1010,218,18);
  if(d.rec)tx((d.elapsed/1000).toFixed(1)+' / '+(d.duration/1000).toFixed(1)+' s',1010,246,18,C.muted);
  button('zoom-','Zoom -',327,440,108,48,false);button('zoom+','Zoom +',440,440,108,48,false);
  button('demo','Demo',1005,440,105,48,!d.rec);if(d.rec)button('play',d.playing?'Pausa':'Play',1120,440,130,48,d.playing);
 }else if(d.page===3){
  tx('Inventário local — sem subscrição ADAS',327,180,25);tx(d.diag,327,217,20,C.muted);tx('Logs recentes',327,255,22);
  d.logs.slice(-5).forEach((s,i)=>tx(s,327,282+i*29,18,C.muted));if(d.err)tx(d.err,327,470,18,C.amber);
 }else if(d.page===4){
  tx('Personalização',327,180,28);button('theme',d.theme==='carbon'?'Carbono: ON':'Grafite: ON',327,205,280,55,true);tx('Zoom: '+d.zoom.toFixed(1)+'x',327,300,22);button('zoom-','Zoom -',327,320,140,52,false);button('zoom+','Zoom +',480,320,140,52,false);
 }else{tx('M_Vision AI Startup V0.2.0',327,180,31);tx('BMW ID7 / G31 LCI',327,225,22,C.muted);tx('Aplicação independente da M_Tube',327,260,22);tx('DKOMBI e HUD: fases posteriores',327,300,20,C.muted);tx('Sem controlo do veículo. Sem assistência à condução.',327,350,21,C.amber);}
 return targets;
}
module.exports={draw};
