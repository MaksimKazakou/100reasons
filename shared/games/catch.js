(window.G=window.G||{}).catch=async(box,o,win)=>{const p=o.p,goal=+p.goal||[12,18,25][o.d-1]||12,W=320,H=440,
css=Math.max(300,Math.min(innerWidth-36,560,Math.floor((innerHeight-190)*W/H))),k=css/W,dpr=Math.min(2,window.devicePixelRatio||1),S=k*dpr,card=box.closest('.card');if(card)card.style.maxWidth='760px';
const L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const ch=await L(await o.u(p.char)),bg=await L(await o.u(p.bg)),its=[];for(let i=1;i<=7;i++){const im=await L(await o.u(p['item'+i]));if(im)its.push(im)}
const em=['🍎','⭐','💎','🍓','🎁','🍬','🌸'];
box.innerHTML=`<h3>Лови подарки</h3><div class="cw" style="position:relative;width:${css}px;height:${H*k}px;margin:0 auto"><canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${css}px;height:${H*k}px"></canvas></div><p class="hint">Двигай персонажа и лови всё, что падает. Упустишь хоть один — всё заново. Нужно собрать ${goal}</p>`;
const cw=box.querySelector('.cw'),c=cw.querySelector('canvas'),x=c.getContext('2d');x.setTransform(S,0,0,S,0,0);const CH=ch?58:40,CW=ch?CH*ch.width/ch.height:50;
// персонаж отдельным элементом, чтобы работала анимация .gif
let chEl=null;if(ch){chEl=new Image();chEl.src=ch.src;chEl.style.cssText=`position:absolute;bottom:0;width:${CW*k}px;height:${CH*k}px;object-fit:contain;pointer-events:none`;cw.appendChild(chEl)}
let bx=W/2,hs=[],sc=0,t=0,end=0,flash=0;
const mv=e=>{const r=c.getBoundingClientRect();bx=Math.max(CW/2,Math.min(W-CW/2,(e.clientX-r.left)*W/r.width))};c.onpointermove=mv;c.onpointerdown=mv;
(function f(){if(end)return;t++;if(t%Math.max(24,52-(sc*.45|0))==0)hs.push({x:24+Math.random()*(W-48),y:-24,k:Math.random()*(its.length||7)|0,r:Math.random()*6.28,vr:(Math.random()<.5?-1:1)*(.04+Math.random()*.08)});
const sp=2.2+Math.min(3.2,sc*.05);hs.forEach(h=>{h.y+=sp;h.r+=h.vr});
let miss=false;hs=hs.filter(h=>{if(h.y>H-CH+8&&h.y<H-6&&Math.abs(h.x-bx)<CW/2+14){sc++;return false}if(h.y>H+20){miss=true;return false}return true});
if(miss){sc=0;hs=[];t=0;flash=70}
if(bg){const kk=Math.max(W/bg.width,H/bg.height),sw=W/kk,sh=H/kk;x.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,0,0,W,H)}else{x.fillStyle='#fff';x.fillRect(0,0,W,H)}
hs.forEach(h=>{x.save();x.translate(h.x,h.y);x.rotate(h.r);if(its.length){const im=its[h.k],q=Math.min(40/im.width,40/im.height);x.drawImage(im,-im.width*q/2,-im.height*q/2,im.width*q,im.height*q)}else{x.font='30px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(em[h.k],0,0)}x.restore()});
if(chEl)chEl.style.left=((bx-CW/2)*k)+'px';else{x.font='38px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🧺',bx,H-22)}
x.textBaseline='alphabetic';x.fillStyle='#fff';x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=4;x.textAlign='center';x.font='20px Nunito';const tx=`${sc}/${goal}`;x.strokeText(tx,W/2,26);x.fillText(tx,W/2,26);
if(flash>0){flash--;x.font='26px Nunito';x.strokeText('Упало! Начинаем заново',W/2,H/2);x.fillText('Упало! Начинаем заново',W/2,H/2)}
if(sc>=goal){end=1;return setTimeout(win,300)}requestAnimationFrame(f)})()};
