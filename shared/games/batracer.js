(window.G=window.G||{}).batracer=async(box,o,win)=>{const p=o.p,inf=!!o.endless,goal=inf?1e9:(+p.goal||[8,12,16][o.d-1]||8),W=320,H=440,gap=[175,155,138][o.d-1]||175,OW=52,
css=Math.max(300,Math.min(innerWidth-36,560,Math.floor((innerHeight-190)*W/H))),k=css/W,dpr=Math.min(2,window.devicePixelRatio||1),S=k*dpr,card=box.closest('.card');if(card)card.style.maxWidth='760px';
const L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const f1=await L(await o.u(p.char1)),f2=await L(await o.u(p.char2)),bg=await L(await o.u(p.bg)),pi=await L(await o.u(p.pipe)),fr=[f1,f2].filter(Boolean);
box.innerHTML=`<h3>Bat Racer${inf?' · бесконечный режим':''}</h3><canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${css}px;height:${H*k}px"></canvas><p class="hint">Нажимай на экран или пробел — персонаж взмахнёт крыльями и подпрыгнет. ${inf?'Продержись как можно дольше':'Пролети '+goal+' препятствий'}</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d');x.setTransform(S,0,0,S,0,0);
// фон без шва: правый край плавно переходит в начало картинки
let tile=null,tw=0;if(bg){const Wf=Math.round(bg.width*H/bg.height*S),Hp=Math.round(H*S),Fp=Math.round(Math.min(110*S,Wf/3)),Tp=Wf-Fp;tile=document.createElement('canvas');tile.width=Tp;tile.height=Hp;tw=Tp/S;const tc=tile.getContext('2d');
 tc.drawImage(bg,0,0,bg.width*Tp/Wf,bg.height,0,0,Tp,Hp);
 const sc2=document.createElement('canvas');sc2.width=Fp;sc2.height=Hp;const s2=sc2.getContext('2d');s2.drawImage(bg,bg.width*Tp/Wf,0,bg.width*Fp/Wf,bg.height,0,0,Fp,Hp);
 s2.globalCompositeOperation='destination-in';const gr=s2.createLinearGradient(0,0,Fp,0);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');s2.fillStyle=gr;s2.fillRect(0,0,Fp,Hp);tc.drawImage(sc2,0,0)}
let y,v,ps,sc,t,fl=0,go=0,end=0,over=0,best=0;try{best=+localStorage.r100bat||0}catch(e){}
const init=()=>{y=H/2;v=0;ps=[];sc=0;t=0;over=0;go=0;fl=0};init();
const flap=()=>{if(over){init();loop()}go=1;v=-6.6;fl=14};
c.onpointerdown=e=>{e.preventDefault();flap()};
addEventListener('keydown',e=>{if(e.code=='Space'&&document.body.contains(c)){e.preventDefault();if(!e.repeat)flap()}});
const col=(px,y0,len,flip)=>{if(len<=0)return;if(!pi){x.fillStyle='#3b2766';x.beginPath();x.roundRect(px,y0-(flip?len:0),OW,len,10);x.fill();return}
 const s3=OW/pi.width,sh=len/s3;x.save();x.translate(px,y0);if(flip)x.scale(1,-1);if(sh<=pi.height)x.drawImage(pi,0,0,pi.width,sh,0,0,OW,len);else x.drawImage(pi,0,0,OW,len);x.restore()};
const txt=(s,px,py,sz)=>{x.font=sz+'px Nunito';x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.4)';x.fillStyle='#fff';x.strokeText(s,px,py);x.fillText(s,px,py)};
function loop(){if(end||over)return;t++;if(fl>0)fl--;let dead=false;
if(go){v=Math.min(8,v+.4);y+=v;if(!ps.length||ps[ps.length-1].x<W-190)ps.push({x:W+20,g:60+Math.random()*(H-gap-120),p:0});
dead=y<14||y>H-14;ps.forEach(q=>{q.x-=Math.min(inf?5.5:4.4,2.6+sc*.04);if(!q.p&&q.x+OW<70){q.p=1;sc++}if(84>q.x+4&&56<q.x+OW-4&&(y-12<q.g||y+12>q.g+gap))dead=true});ps=ps.filter(q=>q.x>-OW-10)}
else{y=H/2+Math.sin(t*.08)*7;v=0}
if(tile){let bx=-((t*1.2)%tw);for(;bx<W;bx+=tw)x.drawImage(tile,bx,0,tw,H)}else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a3a8c');g.addColorStop(1,'#f3a6c4');x.fillStyle=g;x.fillRect(0,0,W,H)}
ps.forEach(q=>{col(q.x,q.g,q.g+10,true);col(q.x,q.g+gap,H-q.g-gap+10,false)});
x.save();x.translate(70,y);x.rotate(v*.05);
if(fr.length){const im=fr[Math.floor(t/(fl>0?4:10))%fr.length],h=46,w=h*im.width/im.height;x.drawImage(im,-w/2,-h/2,w,h)}else{x.font='32px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🦇',0,0)}
x.restore();if(!go)txt('Нажми, чтобы лететь',W/2,H/2+80,26);txt(inf?`Счёт ${sc} · рекорд ${best}`:`${sc}/${goal}`,W/2,28,22);
if(sc>=goal){end=1;return setTimeout(win,300)}
if(dead){if(inf){best=Math.max(best,sc);try{localStorage.r100bat=best}catch(e){}over=1;x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);txt('Конец игры',W/2,H/2-30,34);txt(`Счёт ${sc} · рекорд ${best}`,W/2,H/2+10,22);txt('Нажми, чтобы сыграть ещё',W/2,H/2+50,20);return}init()}
requestAnimationFrame(loop)}
loop()};
