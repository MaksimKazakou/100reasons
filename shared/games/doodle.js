(window.G=window.G||{}).doodle=async(box,o,win)=>{const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),W=320,H=480,goal=+p.goal||[80,120,160][d]*4,
K=Math.max(.8,Math.min((innerWidth-36)/W,(innerHeight-230)/H,1.7)),dpr=Math.min(2,window.devicePixelRatio||1),S=K*dpr,
L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const ch=await L(await o.u(p.char)),bg=await L(await o.u(p.bg)),PH=ch?Math.min(54,ch.height*(54/Math.max(ch.height,1))):42,PWd=ch?Math.min(60,PH*ch.width/ch.height):40;
box.innerHTML=`<h3>Прыжки вверх</h3><canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${W*K}px;height:${H*K}px;touch-action:none"></canvas><p class="hint">Двигай пальцем или стрелками влево-вправо. Персонаж прыгает сам, залезь на высоту ${goal} м</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d');x.setTransform(S,0,0,S,0,0);
let px,py,v,tx,pl,sc,dead=0,end=0,flash=0,keyx=0;
const spawn=()=>{while(pl.length&&pl[pl.length-1].y>-40||!pl.length){const last=pl.length?pl[pl.length-1].y:H-30;const mv=sc>40&&Math.random()<Math.min(.4,sc/400);pl.push({x:30+Math.random()*(W-60),y:last-(52+Math.random()*(38+Math.min(28,sc/6))),w:58,mv,vx:mv?(Math.random()<.5?-1:1)*(1+Math.random()):0})}};
const init=()=>{px=W/2;py=H-70;v=-10.2;tx=px;sc=0;pl=[{x:W/2,y:H-30,w:90,mv:0,vx:0}];spawn();dead=0};init();
if(o.debug)o.debug({px:()=>px,py:()=>py,v:()=>v,pl:()=>pl,set:q=>tx=q,PH,W,H});
const mvp=e=>{const r=c.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*W};c.onpointermove=e=>{if(e.pointerType=='mouse'||e.buttons)mvp(e)};c.onpointerdown=mvp;
addEventListener('keydown',e=>{if(!document.body.contains(c))return;if(e.key=='ArrowLeft'||e.key=='a')keyx=-1;if(e.key=='ArrowRight'||e.key=='d')keyx=1});addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight','a','d'].includes(e.key))keyx=0});
(function f(){if(end)return;
if(!dead){if(keyx)tx=px+keyx*40;px+=Math.max(-8,Math.min(8,(tx-px)*.28));if(px<-10)px+=W+20;if(px>W+10)px-=W+20;
 const prev=py+PH/2;v+=.38;py+=v;const feet=py+PH/2;
 pl.forEach(q=>{if(q.mv){q.x+=q.vx;if(q.x<q.w/2||q.x>W-q.w/2)q.vx*=-1}});
 if(v>0)for(const q of pl){if(prev<=q.y+3&&feet>=q.y&&Math.abs(px-q.x)<q.w/2+PWd*.3){v=-10.2;break}}
 if(py<H*.42){const dy=H*.42-py;py=H*.42;pl.forEach(q=>q.y+=dy);sc+=dy/10}
 pl=pl.filter(q=>q.y<H+20);spawn();
 if(py>H+50){dead=1;flash=60;setTimeout(()=>{init()},700)}
 if(sc>=goal){end=1;return setTimeout(win,300)}}
if(bg){const q=Math.max(W/bg.width,H/bg.height),sw=W/q,sh=H/q;x.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,0,0,W,H)}else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cfe8f7');g.addColorStop(1,'#fde0ee');x.fillStyle=g;x.fillRect(0,0,W,H)}
pl.forEach(q=>{x.fillStyle=q.mv?'#b9a4f0':'#f48fb1';x.beginPath();x.roundRect(q.x-q.w/2,q.y,q.w,11,6);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.roundRect(q.x-q.w/2+4,q.y+2,q.w-8,3,2);x.fill()});
if(ch)x.drawImage(ch,px-PWd/2,py-PH/2,PWd,PH);else{x.font='38px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🐰',px,py)}
x.textAlign='left';x.textBaseline='alphabetic';x.font='20px Nunito';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.35)';x.fillStyle='#fff';const tx2=`${Math.floor(sc)} / ${goal} м`;x.strokeText(tx2,10,26);x.fillText(tx2,10,26);
if(flash>0){flash--;x.textAlign='center';x.font='28px Nunito';x.strokeText('Упала! Заново',W/2,H/2);x.fillText('Упала! Заново',W/2,H/2)}
requestAnimationFrame(f)})()};
