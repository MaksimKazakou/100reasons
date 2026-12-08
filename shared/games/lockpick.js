(window.G=window.G||{}).lockpick=async(box,o,win)=>{const W=300,H=310,tb=[70,55,42][o.d-1]||70,hintOn=false,css=Math.max(280,Math.min(innerWidth-36,520)),k=css/W,dpr=Math.min(2,window.devicePixelRatio||1),S=k*dpr,u=await o.u(o.p.lock),
img=await new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
box.innerHTML=`<h3>Взлом замка</h3><canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${css}px;height:${H*k}px;touch-action:none"></canvas><div id="hot" style="min-height:1.5em;font-size:1.1rem;color:#d9648c"></div>
<button class="btn b" id="turn" style="user-select:none;-webkit-user-select:none;touch-action:none;margin:4px auto 0">Повернуть замок (держи)</button>
<p class="hint" id="m">Веди пальцем вокруг замка: отмычка поворачивается за ним. Ищи положение, где замок проворачивается дальше всего. Держи кнопку, чтобы повернуть. Нужно открыть 3 замка</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d'),m=box.querySelector('#m'),hot=box.querySelector('#hot'),tn=box.querySelector('#turn'),rnd=()=>Math.random()*130-65,tol=()=>tb*(1-.2*stage);
let stage=0,picks=3,sw=rnd(),a=0,t=0,hp=100,hold=0,end=0,sh=0;
const aim=e=>{const r=c.getBoundingClientRect(),dx=e.clientX-(r.left+r.width*.5),dy=e.clientY-(r.top+r.height*150/H);let v=Math.atan2(dx,dy)*180/Math.PI;if(dy<0)v=dx<0?-90:90;a=Math.max(-90,Math.min(90,v))};
c.onpointermove=e=>{if(e.pointerType=='mouse'||e.buttons)aim(e)};c.onpointerdown=e=>{aim(e);if(e.pointerType=='mouse')hold=1};
addEventListener('pointerup',e=>{if(e.pointerType=='mouse')hold=0});
tn.onpointerdown=e=>{e.preventDefault();hold=1;try{tn.setPointerCapture(e.pointerId)}catch(_){}};tn.onpointerup=tn.onpointercancel=tn.onlostpointercapture=()=>hold=0;
addEventListener('keydown',e=>{if(!document.body.contains(c))return;if(e.code=='Space'){e.preventDefault();hold=1}if(e.key=='ArrowLeft')a=Math.max(-90,a-4);if(e.key=='ArrowRight')a=Math.min(90,a+4)});addEventListener('keyup',e=>{if(e.code=='Space')hold=0});
x.setTransform(S,0,0,S,0,0);
(function f(){if(end)return;const diff=Math.abs(a-sw),mx=Math.min(1,1.6*(1-diff/tol())),close=Math.max(0,1-diff/(tol()*1.3));sh=0;
if(hold){t+=.009;if(t>mx){t=Math.max(0,mx);hp-=[1,1.3,1.6][(o.d||1)-1]||1.3;sh=1}}else t=Math.max(0,t-.03);
if(hp<=0){picks--;hp=100;t=0;if(picks<=0){stage=0;picks=3;sw=rnd();m.textContent='Все отмычки сломались. Начнём сначала ♥'}else m.textContent='Отмычка сломалась. Берём новую'}
if(t>=1){stage++;if(stage>=3){end=1;hot.textContent='';return setTimeout(win,350)}sw=rnd();t=0;hp=100;m.textContent='Замок открыт! Следующий — сложнее'}
hot.textContent=hintOn?(mx>=1?'Горячо! Держи кнопку':mx>.6?'Тепло':'Холодно'):'';
x.clearRect(0,0,W,H);x.save();if(sh)x.translate(Math.random()*4-2,Math.random()*4-2);
x.strokeStyle=hintOn?`rgb(${110+145*close|0},${160+40*close|0},${230-170*close|0})`:'#8a6a7a';x.lineWidth=10;x.beginPath();x.arc(150,150,118,0,7);x.stroke();
x.fillStyle='#8a6a7a';x.beginPath();x.arc(150,150,113,0,7);x.fill();
x.save();x.translate(150,150);x.rotate(t*Math.PI/2);x.beginPath();x.arc(0,0,106,0,7);x.save();x.clip();
if(img){const kk=Math.max(212/img.width,212/img.height),w=img.width*kk,h=img.height*kk;x.drawImage(img,-w/2,-h/2,w,h)}else{x.fillStyle='#f7c8d8';x.fillRect(-106,-106,212,212);x.strokeStyle='#e57fa3';x.lineWidth=4;for(let r=30;r<106;r+=26){x.beginPath();x.arc(0,0,r,0,7);x.stroke()}}
x.restore();x.fillStyle='#2a1a30';x.beginPath();x.arc(0,-6,13,0,7);x.fill();x.fillRect(-5,-6,10,34);x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(0,0,106,0,7);x.stroke();x.restore();
const r=(a+(sh?(Math.random()*5-2.5):0))*Math.PI/180,P=q=>[150+Math.sin(r)*q,150+Math.cos(r)*q];
x.lineCap='round';x.strokeStyle='#8e8e99';x.lineWidth=5;x.beginPath();x.moveTo(...P(0));x.lineTo(...P(125));x.stroke();
x.strokeStyle='#cfcfd8';x.lineWidth=2.5;x.beginPath();x.moveTo(...P(0));x.lineTo(...P(125));x.stroke();
x.strokeStyle='#5b4a6a';x.lineWidth=11;x.beginPath();x.moveTo(...P(112));x.lineTo(...P(142));x.stroke();
x.fillStyle='#fff';x.beginPath();x.arc(...P(0),4,0,7);x.fill();
x.restore();x.fillStyle='#fff';x.fillRect(0,0,W,34);x.fillStyle='#6e4458';x.font='16px Nunito';x.textAlign='left';x.fillText(`Замок ${stage+1}/3`,10,22);x.textAlign='right';x.fillText('🔧'.repeat(picks),W-10,22);
x.fillStyle='#ffe3ec';x.fillRect(80,8,140,8);x.fillStyle=hp<35?'#e0506a':'#ee86a8';x.fillRect(80,8,1.4*hp,8);
requestAnimationFrame(f)})()};
