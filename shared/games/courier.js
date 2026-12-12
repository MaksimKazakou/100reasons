(window.G=window.G||{}).courier=async(box,o,win)=>{const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),W=320,H=480,DMG=[24,34,50][d],SPD=135,RG=80,
css=Math.max(280,Math.min(innerWidth-36,520,(innerHeight-230)*W/H)),k=css/W,dpr=Math.min(2,window.devicePixelRatio||1),S=k*dpr,
L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const ci=await L(await o.u(p.courier)),ti=await L(await o.u(p.tower)),bg=await L(await o.u(p.bg));
box.innerHTML=`<h3>Проведи курьера</h3><canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${W*k}px;height:${H*k}px;touch-action:none;cursor:crosshair"></canvas><p class="hint">Курьер идёт за курсором (или пальцем). Проведи его вверх мимо башен, чтобы он не погиб</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d');x.setTransform(S,0,0,S,0,0);
const T=[[62,385],[258,385],[160,285],[48,185],[272,185],[160,92]].map(([a,b])=>({x:a,y:b,cd:Math.random()*.8})),shots=[],C={x:W/2,y:H-30,hp:100};let ptx=C.x,pty=C.y,end=0,dead=0,flash=0,last=performance.now();
const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
c.onpointermove=e=>{if(e.pointerType=='mouse'||e.buttons)[ptx,pty]=pos(e)};c.onpointerdown=e=>{[ptx,pty]=pos(e)};
if(o.debug)o.debug({C:()=>C,T,go:(a,b)=>{ptx=a;pty=b},dead:()=>dead});
(function f(now){if(end)return;const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!dead){const dx=ptx-C.x,dy=pty-C.y,dist=Math.hypot(dx,dy);if(dist>2){const st=Math.min(dist,SPD*dt);C.x+=dx/dist*st;C.y+=dy/dist*st}
  T.forEach(t=>{t.cd-=dt;if(Math.hypot(C.x-t.x,C.y-t.y)<RG&&t.cd<=0){t.cd=1.05;shots.push({x:t.x,y:t.y-14})}});
  for(let i=shots.length-1;i>=0;i--){const s=shots[i],dx=C.x-s.x,dy=C.y-s.y,dist=Math.hypot(dx,dy);if(dist<10){shots.splice(i,1);C.hp-=DMG;flash=14}else{s.x+=dx/dist*300*dt;s.y+=dy/dist*300*dt}}
  if(C.hp<=0){dead=1;setTimeout(()=>{C.x=W/2;C.y=H-30;C.hp=100;ptx=C.x;pty=C.y;shots.length=0;dead=0},900)}
  if(C.y<28){end=1;setTimeout(win,350)}}
 if(bg){const q=Math.max(W/bg.width,H/bg.height),sw=W/q,sh=H/q;x.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,0,0,W,H)}else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cfe9c8');g.addColorStop(1,'#f3e7c9');x.fillStyle=g;x.fillRect(0,0,W,H)}
 x.fillStyle='rgba(255,255,255,.5)';x.fillRect(0,0,W,28);x.fillStyle='#6e4458';x.font='15px Nunito';x.textAlign='center';x.fillText('финиш ↑',W/2,19);
 T.forEach(t=>{x.fillStyle='rgba(230,70,80,.13)';x.beginPath();x.arc(t.x,t.y,RG,0,7);x.fill();x.strokeStyle='rgba(230,70,80,.45)';x.lineWidth=2;x.stroke();
  if(ti){const q=Math.min(58/ti.width,64/ti.height);x.drawImage(ti,t.x-ti.width*q/2,t.y-ti.height*q/2,ti.width*q,ti.height*q)}else{x.font='40px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🗼',t.x,t.y)}});
 shots.forEach(s=>{x.fillStyle='#ff5a5a';x.beginPath();x.arc(s.x,s.y,5,0,7);x.fill()});
 if(!dead){if(ci){const q=Math.min(40/ci.width,40/ci.height);x.drawImage(ci,C.x-ci.width*q/2,C.y-ci.height*q/2,ci.width*q,ci.height*q)}else{x.font='32px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🦅',C.x,C.y)}
  x.fillStyle='#fff';x.fillRect(C.x-18,C.y-30,36,5);x.fillStyle=C.hp<40?'#e0506a':'#5cc46a';x.fillRect(C.x-18,C.y-30,36*Math.max(0,C.hp)/100,5)}
 else{x.font='28px Nunito';x.textAlign='center';x.fillStyle='#d9648c';x.fillText('Курьер погиб! Заново',W/2,H/2)}
 if(flash>0){flash--;x.fillStyle=`rgba(255,60,60,${flash/40})`;x.fillRect(0,0,W,H)}
 requestAnimationFrame(f)})(performance.now())};
