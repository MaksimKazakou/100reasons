(window.G=window.G||{}).snake=async(box,o,win)=>{const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),C=15,RW=20,CS=20,W=C*CS,H=RW*CS,goal=+p.goal||[10,15,20][d],wrap=d==0,
K=Math.max(.8,Math.min((innerWidth-36)/W,(innerHeight-250)/H,1.7)),dpr=Math.min(2,window.devicePixelRatio||1),S=K*dpr,
L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const bg=await L(await o.u(p.bg)),hd=await L(await o.u(p.head)),fd=await L(await o.u(p.food));
box.innerHTML=`<h3>Змейка</h3><canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${W*K}px;height:${H*K}px;touch-action:none"></canvas><p class="hint">Проведи пальцем или нажми стрелки, чтобы повернуть. Съешь ${goal} ${wrap?'(стены проходимы)':'(в стену не врезайся)'}</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d');x.setTransform(S,0,0,S,0,0);
let sn,dir,nx,food,score,msg=0,end=0,wait=0;
const place=()=>{do{food={x:Math.random()*C|0,y:Math.random()*RW|0}}while(sn.some(s=>s.x==food.x&&s.y==food.y))};
const reset=()=>{sn=[{x:7,y:12},{x:7,y:13},{x:7,y:14}];dir={x:0,y:-1};nx=dir;score=0;place()};reset();
const turn=(a,b)=>{if(a==-dir.x&&b==-dir.y&&(a||b))return;if(a||b)nx={x:a,y:b}};
if(o.debug)o.debug({head:()=>sn[0],food:()=>food,sn:()=>sn,turn,C,RW});
addEventListener('keydown',e=>{if(!document.body.contains(c))return;const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];if(m){e.preventDefault();turn(...m)}});
let sx,sy,dn=0;c.onpointerdown=e=>{dn=1;sx=e.clientX;sy=e.clientY};addEventListener('pointerup',()=>dn=0);
c.onpointermove=e=>{if(!dn)return;const a=e.clientX-sx,b=e.clientY-sy;if(Math.max(Math.abs(a),Math.abs(b))<18)return;if(Math.abs(a)>Math.abs(b))turn(a>0?1:-1,0);else turn(0,b>0?1:-1);sx=e.clientX;sy=e.clientY};
const draw=()=>{if(bg){const q=Math.max(W/bg.width,H/bg.height),sw=W/q,sh=H/q;x.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,0,0,W,H)}else{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#e6f5d6');g.addColorStop(1,'#f5ecd0');x.fillStyle=g;x.fillRect(0,0,W,H)}
 if(fd){const q=Math.min(CS*1.4/fd.width,CS*1.4/fd.height);x.drawImage(fd,(food.x+.5)*CS-fd.width*q/2,(food.y+.5)*CS-fd.height*q/2,fd.width*q,fd.height*q)}else{x.font=CS*1.1+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🍎',(food.x+.5)*CS,(food.y+.5)*CS)}
 for(let i=sn.length-1;i>=0;i--){const s=sn[i],t=i/Math.max(1,sn.length-1);x.fillStyle=`rgb(${238-(238-248)*t|0},${134+(188-134)*t|0},${168+(208-168)*t|0})`;x.beginPath();x.roundRect(s.x*CS+1,s.y*CS+1,CS-2,CS-2,7);x.fill()}
 const h=sn[0];if(hd){const q=Math.min(CS*1.8/hd.width,CS*1.8/hd.height);x.save();x.translate((h.x+.5)*CS,(h.y+.5)*CS);x.rotate(Math.atan2(dir.y,dir.x)+Math.PI/2);x.drawImage(hd,-hd.width*q/2,-hd.height*q/2,hd.width*q,hd.height*q);x.restore()}
 else{x.fillStyle='#fff';[[-.22,-.15],[.22,-.15]].forEach(([a,b])=>{x.beginPath();x.arc((h.x+.5+a*dir.y*0+(dir.y?a:0))*CS+(dir.x?dir.x*4:0),(h.y+.5+(dir.x?a:0))*CS+(dir.y?dir.y*4:0)-1,3,0,7);x.fill()})}
 x.textAlign='left';x.textBaseline='alphabetic';x.font='20px Nunito';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.4)';x.fillStyle='#fff';const tx=`${score}/${goal}`;x.strokeText(tx,10,26);x.fillText(tx,10,26);
 if(msg>0){msg--;x.textAlign='center';x.font='26px Nunito';x.strokeText('Ой! Заново',W/2,H/2);x.fillText('Ой! Заново',W/2,H/2)}};
const tick=()=>{if(end)return;if(wait){wait=0;reset();draw();return setTimeout(tick,500)}
 dir=nx;let h={x:sn[0].x+dir.x,y:sn[0].y+dir.y};if(wrap){h.x=(h.x+C)%C;h.y=(h.y+RW)%RW}
 const dead=h.x<0||h.y<0||h.x>=C||h.y>=RW||sn.slice(0,-1).some(s=>s.x==h.x&&s.y==h.y);
 if(dead){msg=40;wait=1;draw();return setTimeout(tick,700)}
 sn.unshift(h);if(h.x==food.x&&h.y==food.y){score++;if(score>=goal){end=1;draw();return setTimeout(win,300)}place()}else sn.pop();
 draw();setTimeout(tick,Math.max(75,[175,145,120][d]-score*4))};
draw();setTimeout(tick,600)};
