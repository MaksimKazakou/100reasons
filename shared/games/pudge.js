(window.G=window.G||{}).pudge=async(box,o,win)=>{const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),goal=+p.goal||[12,18,25][d],A=400,SPD=150+d*15,HS=360+d*40,
css=Math.max(300,Math.min(innerWidth-36,560,innerHeight-240)),k=css/A,dpr=Math.min(2,window.devicePixelRatio||1),S=k*dpr,
L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const ch=await L(await o.u(p.char)),pd=await L(await o.u(p.pudge)),hk=await L(await o.u(p.hook)),bg=await L(await o.u(p.bg));
box.innerHTML=`<h3>Увернись от хука</h3><canvas width=${Math.round(A*S)} height=${Math.round(A*S)} style="width:${css}px;height:${css}px;touch-action:none;cursor:crosshair"></canvas><p class="hint">Правая кнопка мыши (или тап пальцем) — идти в эту точку. Пудж бросает хуки, уворачивайся! Нужно увернуться ${goal} раз</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d');x.setTransform(S,0,0,S,0,0);
const P={x:A/2,y:A/2,tx:A/2,ty:A/2},hooks=[];let pud=null,lives=3,dodged=0,end=0,flash=0,mark=0,last=performance.now(),cd=1.2,msg=0;
const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*A,(e.clientY-r.top)/r.height*A]};
const go=e=>{[P.tx,P.ty]=pos(e);mark=.5};c.oncontextmenu=e=>{e.preventDefault();go(e)};c.onpointerdown=e=>{if(e.button==0||e.pointerType=='touch')go(e)};
if(o.debug)o.debug({P:()=>P,hooks:()=>hooks,pud:()=>pud,go:(a,b)=>{P.tx=a;P.ty=b},lives:()=>lives,dodged:()=>dodged});
const newPudge=()=>{const s=Math.random()*4|0,t=40+Math.random()*(A-80);pud={x:[t,A-26,t,26][s],y:[26,t,A-26,t][s],t:0}};
const reset=()=>{lives=3;dodged=0;hooks.length=0;pud=null;cd=1;P.x=P.tx=P.ty=P.y=A/2;msg=70};
(function f(now){if(end)return;const dt=Math.min(.05,(now-last)/1000);last=now;
 // игрок идёт к точке
 const dx=P.tx-P.x,dy=P.ty-P.y,dist=Math.hypot(dx,dy);if(dist>2){const st=Math.min(dist,SPD*dt);P.x+=dx/dist*st;P.y+=dy/dist*st}
 // Пудж целится и бросает
 cd-=dt;if(!pud&&cd<=0)newPudge();
 if(pud){pud.t+=dt;const ang=Math.atan2(P.y-pud.y,P.x-pud.x);pud.ang=ang;if(pud.t>=.55){hooks.push({ox:pud.x,oy:pud.y,x:pud.x,y:pud.y,vx:Math.cos(ang),vy:Math.sin(ang),len:0});pud=null;cd=Math.max(.8,1.7-dodged*.04)}}
 // хуки летят
 for(let i=hooks.length-1;i>=0;i--){const h=hooks[i];h.x+=h.vx*HS*dt;h.y+=h.vy*HS*dt;h.len+=HS*dt;
  if(Math.hypot(h.x-P.x,h.y-P.y)<24){hooks.splice(i,1);lives--;flash=24;if(lives<=0)reset();continue}
  if(h.len>620||h.x<-30||h.y<-30||h.x>A+30||h.y>A+30){hooks.splice(i,1);dodged++;if(dodged>=goal){end=1;setTimeout(win,350)}}}
 // рисуем
 if(bg){const q=Math.max(A/bg.width,A/bg.height),sw=A/q,sh=A/q;x.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,0,0,A,A)}else{x.fillStyle='#e4efd2';x.fillRect(0,0,A,A);x.strokeStyle='rgba(120,160,100,.25)';x.lineWidth=1;for(let i=0;i<=A;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,A);x.moveTo(0,i);x.lineTo(A,i);x.stroke()}}
 if(mark>0){mark-=dt;x.strokeStyle='rgba(60,160,80,.8)';x.lineWidth=2;x.beginPath();x.arc(P.tx,P.ty,10+mark*10,0,7);x.stroke()}
 if(pud){x.strokeStyle='rgba(220,60,60,'+(.15+pud.t*.7)+')';x.lineWidth=2;x.setLineDash([8,6]);x.beginPath();x.moveTo(pud.x,pud.y);x.lineTo(pud.x+Math.cos(pud.ang)*620,pud.y+Math.sin(pud.ang)*620);x.stroke();x.setLineDash([])}
 hooks.forEach(h=>{x.strokeStyle='#6b4a3a';x.lineWidth=3;x.beginPath();x.moveTo(h.ox,h.oy);x.lineTo(h.x,h.y);x.stroke();
  if(hk){const q=Math.min(34/hk.width,34/hk.height);x.save();x.translate(h.x,h.y);x.rotate(Math.atan2(h.vy,h.vx));x.drawImage(hk,-hk.width*q/2,-hk.height*q/2,hk.width*q,hk.height*q);x.restore()}else{x.font='26px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🪝',h.x,h.y)}});
 const pp=pud||hooks[hooks.length-1],px=pud?pud.x:(hooks.length?hooks[hooks.length-1].ox:null),py=pud?pud.y:(hooks.length?hooks[hooks.length-1].oy:null);
 if(px!=null){if(pd){const q=Math.min(60/pd.width,60/pd.height);x.drawImage(pd,px-pd.width*q/2,py-pd.height*q/2,pd.width*q,pd.height*q)}else{x.font='44px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🧟',px,py)}}
 if(ch){const q=Math.min(46/ch.width,46/ch.height);x.drawImage(ch,P.x-ch.width*q/2,P.y-ch.height*q/2,ch.width*q,ch.height*q)}else{x.font='38px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🧝',P.x,P.y)}
 if(flash>0){flash--;x.fillStyle=`rgba(255,60,60,${flash/60})`;x.fillRect(0,0,A,A)}
 x.textBaseline='alphabetic';x.textAlign='left';x.font='20px Nunito';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.4)';x.fillStyle='#fff';const tx=`${dodged}/${goal}   ${'♥'.repeat(Math.max(0,lives))}`;x.strokeText(tx,10,26);x.fillText(tx,10,26);
 if(msg>0){msg--;x.textAlign='center';x.font='26px Nunito';x.strokeText('Хук попал! Заново',A/2,A/2);x.fillText('Хук попал! Заново',A/2,A/2)}
 requestAnimationFrame(f)})(performance.now())};
