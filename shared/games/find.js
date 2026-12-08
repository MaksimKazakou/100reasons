(window.G=window.G||{}).find=async(box,o,win)=>{const p=o.p,cfg=[{w:1800,h:1400,n:240},{w:2400,h:1800,n:400},{w:3000,h:2200,n:620}][o.d-1]||{w:1800,h:1400,n:240},
VW=Math.min(innerWidth-24,720),VH=Math.max(300,Math.min(innerHeight-260,520)),card=box.closest('.card');if(card)card.style.maxWidth='800px';
const tu=await o.u(p.target),bu=await o.u(p.bg),fu=[];for(let i=1;i<=8;i++){const u=await o.u(p['obj'+i]);if(u)fu.push(u)}
const FE=['🌲','🍄','🌸','🦋','🐞','🍂','🌻','🪨','🌿','🐝','🍀','🌼'],rnd=(a,b)=>a+Math.random()*(b-a);
box.innerHTML=`<h3>Найди предмет</h3><div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:6px 0"><span class="hint" style="margin:0">Найди:</span><div id="tg" style="width:68px;height:68px;display:grid;place-items:center;font-size:48px;background:#fff;border:2px solid var(--line);border-radius:16px;overflow:hidden"></div></div>
<div id="fv" style="position:relative;width:${VW}px;height:${VH}px;margin:0 auto;overflow:hidden;border-radius:18px;touch-action:none;border:3px solid #fff;box-shadow:0 8px 24px rgba(190,90,130,.25);cursor:grab"><div id="fi" style="position:absolute;left:0;top:0;width:${cfg.w}px;height:${cfg.h}px;${bu?`background:url(${bu}) center/cover`:'background:linear-gradient(135deg,#e6f5d6,#f5ecd0)'}"></div></div><p class="hint" id="fm">Двигай поле пальцем и ищи. Когда найдёшь, нажми на предмет</p>`;
const fv=box.querySelector('#fv'),fi=box.querySelector('#fi'),tg=box.querySelector('#tg'),fm=box.querySelector('#fm');
const mk=(u,em,sz,x,y,rot)=>{const e=document.createElement('div');e.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;display:grid;place-items:center;font-size:${sz*.82}px;line-height:1;transform:rotate(${rot}deg);pointer-events:none`;
 if(u){const im=new Image();im.src=u;im.style.cssText='width:100%;height:100%;object-fit:contain';e.appendChild(im)}else e.textContent=em;return e};
if(tu){const im=new Image();im.src=tu;im.style.cssText='width:100%;height:100%;object-fit:contain';tg.appendChild(im)}else tg.textContent='🦊';
const TS=[56,50,46][o.d-1]||56,tx=rnd(80,cfg.w-80-TS),ty=rnd(80,cfg.h-80-TS),items=[];
for(let i=0;i<cfg.n;i++){const sz=rnd(38,70);let x=rnd(0,cfg.w-sz),y=rnd(0,cfg.h-sz);if(Math.hypot(x-tx,y-ty)<26){x+=60}items.push(mk(fu.length?fu[Math.random()*fu.length|0]:null,FE[Math.random()*FE.length|0],sz,x,y,rnd(-40,40)))}
items.splice(Math.random()*items.length|0,0,mk(tu,'🦊',TS,tx,ty,rnd(-20,20)));items.forEach(e=>fi.appendChild(e));
let ox=0,oy=0,sx,sy,bx,by,dn=0,mvd=0,miss=0;const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pan=()=>{ox=cl(ox,VW-cfg.w,0);oy=cl(oy,VH-cfg.h,0);fi.style.transform=`translate(${ox}px,${oy}px)`};
fv.onpointerdown=e=>{dn=1;mvd=0;sx=e.clientX;sy=e.clientY;bx=ox;by=oy;fv.setPointerCapture(e.pointerId);fv.style.cursor='grabbing'};
fv.onpointermove=e=>{if(!dn)return;const a=e.clientX-sx,b=e.clientY-sy;if(Math.abs(a)+Math.abs(b)>8)mvd=1;ox=bx+a;oy=by+b;pan()};
fv.onpointerup=e=>{if(!dn)return;dn=0;fv.style.cursor='grab';if(mvd)return;const r=fv.getBoundingClientRect(),wx=e.clientX-r.left-ox,wy=e.clientY-r.top-oy;
 if(Math.hypot(wx-(tx+TS/2),wy-(ty+TS/2))<Math.max(30,TS/2+10)){const ring=document.createElement('div');ring.style.cssText=`position:absolute;left:${tx+TS/2-44}px;top:${ty+TS/2-44}px;width:88px;height:88px;border:4px solid #ee86a8;border-radius:50%;box-shadow:0 0 18px #fff`;fi.appendChild(ring);fm.textContent='Нашла! ♥';setTimeout(win,900)}
 else{miss++;fm.textContent='Не то, ищи дальше';if(miss==8){const h=document.createElement('div');h.style.cssText=`position:absolute;left:${tx+TS/2-230}px;top:${ty+TS/2-230}px;width:460px;height:460px;border:4px dashed rgba(238,134,168,.8);border-radius:50%;pointer-events:none`;fi.appendChild(h);fm.textContent='Подсказка: предмет где-то внутри пунктирного круга'}}};
fv.onwheel=e=>{e.preventDefault();ox-=e.deltaX;oy-=e.deltaY;pan()};pan()};
