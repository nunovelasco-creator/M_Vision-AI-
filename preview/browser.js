const s=req('state').create(),screen=req('screen'),canvas=document.getElementById('screen'),c=canvas.getContext('2d');let targets=[],focus=-1;
const cv={fillRect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);},roundRect(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.fill();},text(v,x,y,n,col){c.font=n+'px system-ui';c.fillStyle=col;c.fillText(v,x,y);}};
function draw(){targets=screen.draw(cv,s.snapshot(Date.now()));if(focus>=0&&targets[focus]){const a=targets[focus];c.strokeStyle='#56bceb';c.lineWidth=2;c.strokeRect(a.x,a.y,a.w,a.h);}if(!s.closed())requestAnimationFrame(draw);}
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1600/r.width,y=(e.clientY-r.top)*520/r.height;const i=targets.findIndex(t=>x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h);if(i>=0){focus=i;s.action(targets[i].id,Date.now());}});
canvas.addEventListener('keydown',e=>{if(!targets.length)return;if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Enter'].includes(e.key)){e.preventDefault();if(e.key==='Enter'){if(targets[focus])s.action(targets[focus].id,Date.now());}else focus=(Math.max(0,focus)+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+targets.length)%targets.length;}});
document.getElementById('recording').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;const ok=f.size<=2*1024*1024&&s.load(await f.text(),Date.now());document.getElementById('status').textContent=ok?'Importado — offline não validado':'Importação rejeitada';});
const picker=document.getElementById('videoFile'), report=document.getElementById('cameraEvidence');let clip=null;
function disposeClip(){if(!clip)return;const {video,url}=clip;clip=null;video.pause();video.removeAttribute('src');video.load();URL.revokeObjectURL(url);}
picker.addEventListener('change',e=>{
 const file=e.target.files[0];if(!file)return;
 disposeClip();
 const old=document.getElementById('video'), video=old.cloneNode(false);old.replaceWith(video);
 const url=URL.createObjectURL(file);clip={video,url};
 report.textContent='A abrir a gravação local…';
 const isActive=()=>clip&&clip.video===video;
 video.addEventListener('loadedmetadata',()=>{if(isActive())report.textContent='Metadados lidos. Ainda sem imagem descodificada.';});
 video.addEventListener('loadeddata',()=>{if(!isActive()||!video.videoWidth||!video.videoHeight)return;const length=Number.isFinite(video.duration)?' · '+video.duration.toFixed(1)+' s':'';report.textContent='Primeiro fotograma descodificado · '+video.videoWidth+' × '+video.videoHeight+length+' · gravação local, não é direto.';});
 video.addEventListener('error',()=>{if(isActive())report.textContent='Sem imagem: o navegador não conseguiu abrir ou descodificar este ficheiro.';});
 video.src=url;
});
window.addEventListener('pagehide',e=>{if(!e.persisted)disposeClip();});draw();
