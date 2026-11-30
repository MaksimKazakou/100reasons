(window.G=window.G||{}).lockpick=async(box,o,win)=>{const S=300,H=350,tb=[70,55,42][o.d-1]||70,u=await o.u(o.p.lock),
img=await new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
box.innerHTML=`<h3>Взлом замка</h3><canvas width=${S} height=${H}></canvas><p class="hint" id="m">Води отмычкой влево-вправо, зажми — поворачивай замок. Нужно открыть 3 замка</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d'),m=box.querySelector('#m'),rnd=()=>Math.random()*130-65,tol=()=>tb*(1-.2*stage);
let stage=0,picks=3,sw=rnd(),a=0,t=0,hp=100,hold=0,end=0,sh=0;
const mvp=e=>{const r=c.getBoundingClientRect();a=Math.max(-90,Math.min(90,((e.clientX-r.left)/r.width-.5)*180))};
c.onpointermove=mvp;c.onpointerdown=e=>{hold=1;mvp(e)};addEventListener('pointerup',()=>hold=0);
addEventListener('keydown',e=>{if(!document.body.contains(c))return;if(e.code=='Space'){e.preventDefault();hold=1}if(e.key=='ArrowLeft')a=Math.max(-90,a-4);if(e.key=='ArrowRight')a=Math.min(90,a+4)});addEventListener('keyup',e=>{if(e.code=='Space')hold=0});
(function f(){if(end)return;const mx=Math.min(1,1.6*(1-Math.abs(a-sw)/tol()));sh=0;
if(hold){t+=.009;if(t>mx){t=Math.max(0,mx);hp-=1.5;sh=1}}else t=Math.max(0,t-.03);
if(hp<=0){picks--;hp=100;t=0;if(picks<=0){stage=0;picks=3;sw=rnd();m.textContent='Все отмычки сломались. Начнём сначала ♥'}else m.textContent='Отмычка сломалась. Берём новую'}
if(t>=1){stage++;if(stage>=3){end=1;return setTimeout(win,350)}sw=rnd();t=0;hp=100;m.textContent='Замок открыт! Следующий — сложнее'}
x.clearRect(0,0,S,H);x.save();if(sh)x.translate(Math.random()*4-2,Math.random()*4-2);
x.fillStyle='#8a6a7a';x.beginPath();x.arc(150,150,118,0,7);x.fill();
x.save();x.translate(150,150);x.rotate(t*Math.PI/2);x.beginPath();x.arc(0,0,106,0,7);x.save();x.clip();
if(img){const k=Math.max(212/img.width,212/img.height),w=img.width*k,h=img.height*k;x.drawImage(img,-w/2,-h/2,w,h)}else{x.fillStyle='#f7c8d8';x.fillRect(-106,-106,212,212);x.strokeStyle='#e57fa3';x.lineWidth=4;for(let r=30;r<106;r+=26){x.beginPath();x.arc(0,0,r,0,7);x.stroke()}}
x.restore();x.fillStyle='#2a1a30';x.beginPath();x.arc(0,-6,13,0,7);x.fill();x.fillRect(-5,-6,10,34);x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(0,0,106,0,7);x.stroke();x.restore();
const r=(a*.5+(sh?(Math.random()*4-2):0))*Math.PI/180;x.strokeStyle='#cfcfd6';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(150,335);x.lineTo(150+Math.sin(r)*190,335-Math.cos(r)*190);x.stroke();
x.restore();x.fillStyle='#fff';x.fillRect(0,0,S,34);x.fillStyle='#6e4458';x.font='16px Nunito';x.textAlign='left';x.fillText(`Замок ${stage+1}/3`,10,22);x.textAlign='right';x.fillText('🔧'.repeat(picks),S-10,22);
x.fillStyle='#ffe3ec';x.fillRect(80,8,140,8);x.fillStyle='#ee86a8';x.fillRect(80,8,1.4*hp,8);
requestAnimationFrame(f)})()};
