(window.G=window.G||{}).tetris=async(box,o,win)=>{
const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),
  goal=+p.goal||[6,10,15][d],           // сколько линий нужно собрать
  base=[800,620,480][d],                // стартовая скорость падения (мс)
  C=10,RW=20,CS=24,PW=104,W=C*CS+PW,H=RW*CS,
  K=Math.max(.8,Math.min((innerWidth-36)/W,(innerHeight-330)/H,1.6)),
  dpr=Math.min(2,window.devicePixelRatio||1),S=K*dpr,
  L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const bg=await L(await o.u(p.bg));

const SH={
 I:[[0,1],[1,1],[2,1],[3,1]],
 O:[[1,0],[2,0],[1,1],[2,1]],
 T:[[1,0],[0,1],[1,1],[2,1]],
 S:[[1,0],[2,0],[0,1],[1,1]],
 Z:[[0,0],[1,0],[1,1],[2,1]],
 J:[[0,0],[0,1],[1,1],[2,1]],
 L:[[2,0],[0,1],[1,1],[2,1]]};
const COL={I:'#7fd6e8',O:'#ffd978',T:'#c79bf2',S:'#9fdf9a',Z:'#ff9aa8',J:'#8fb3ff',L:'#ffb878'};
const N={I:4,O:4,T:3,S:3,Z:3,J:3,L:3};

box.innerHTML=`<h3>Тетрис</h3>
<canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${W*K}px;height:${H*K}px;touch-action:none;border-radius:16px;border:2px solid var(--line);background:#fff"></canvas>
<div id="tt" style="display:flex;justify-content:center;gap:8px;margin-top:10px;flex-wrap:wrap">
${[['l','◀'],['r','▶'],['rot','⟳'],['dn','▼'],['hd','⤓']].map(([k,t])=>`<button type="button" class="b" data-k="${k}" style="margin:0;padding:6px 16px;font-size:1.5rem;touch-action:manipulation;user-select:none">${t}</button>`).join('')}
</div>
<p class="hint">Собери ${goal} ${goal%10==1&&goal!=11?'линию':(goal%10>1&&goal%10<5&&(goal<10||goal>20))?'линии':'линий'}. ◀ ▶ — двигать, ⟳ — повернуть, ▼ — ускорить, ⤓ — сбросить вниз. Клавиши: стрелки и пробел.</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d');x.setTransform(S,0,0,S,0,0);

let grid,cur,nxt,bag=[],lines,end=0,msg=0,wait=0,timer=null;
const next=()=>{if(!bag.length){bag=Object.keys(SH).sort(()=>Math.random()-.5)}return bag.pop()};
const rot=(cells,n)=>cells.map(([a,b])=>[n-1-b,a]);            // поворот по часовой
const spawn=()=>{const t=nxt||next();nxt=next();
  cur={t,cells:SH[t].map(a=>a.slice()),x:3,y:0,n:N[t]};
  if(hit(cur.cells,cur.x,cur.y))return false;return true};
const hit=(cells,px,py)=>cells.some(([a,b])=>{const X=px+a,Y=py+b;return X<0||X>=C||Y>=RW||(Y>=0&&grid[Y][X])});
const reset=()=>{grid=Array.from({length:RW},()=>Array(C).fill(0));lines=0;bag=[];nxt=null;spawn()};
reset();

const move=(dx)=>{if(end||wait)return;if(!hit(cur.cells,cur.x+dx,cur.y)){cur.x+=dx;draw()}};
const turn=()=>{if(end||wait||cur.t=='O')return;const r=rot(cur.cells,cur.n);
  for(const k of [0,-1,1,-2,2]){if(!hit(r,cur.x+k,cur.y)){cur.cells=r;cur.x+=k;draw();return}}};
const lock=()=>{cur.cells.forEach(([a,b])=>{const X=cur.x+a,Y=cur.y+b;if(Y>=0)grid[Y][X]=cur.t});
  let cl=0;for(let y=RW-1;y>=0;){if(grid[y].every(v=>v)){grid.splice(y,1);grid.unshift(Array(C).fill(0));cl++}else y--}
  lines+=cl;
  if(lines>=goal){end=1;cur=null;draw();return setTimeout(win,500)}
  if(!spawn()){msg=40;wait=1}};
const down=()=>{if(end||wait)return;if(!hit(cur.cells,cur.x,cur.y+1)){cur.y++;draw();return true}lock();draw();return false};
const drop=()=>{if(end||wait)return;while(!hit(cur.cells,cur.x,cur.y+1))cur.y++;lock();draw()};

const ghostY=()=>{let y=cur.y;while(!hit(cur.cells,cur.x,y+1))y++;return y};
const cell=(a,b,col,al=1,sz=CS)=>{x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.roundRect(a*CS+1,b*CS+1,sz-2,sz-2,5);x.fill();
  if(al==1){x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.roundRect(a*CS+3,b*CS+3,sz-6,5,3);x.fill()}x.globalAlpha=1};

const draw=()=>{
  x.clearRect(0,0,W,H);
  // поле
  x.save();x.beginPath();x.rect(0,0,C*CS,H);x.clip();
  if(bg){const q=Math.max(C*CS/bg.width,H/bg.height),sw=C*CS/q,sh=H/q;x.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,0,0,C*CS,H);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,0,C*CS,H)}
  else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff4f7');g.addColorStop(1,'#f6e9fb');x.fillStyle=g;x.fillRect(0,0,C*CS,H)}
  x.strokeStyle='rgba(238,134,168,.18)';x.lineWidth=1;
  for(let i=1;i<C;i++){x.beginPath();x.moveTo(i*CS,0);x.lineTo(i*CS,H);x.stroke()}
  for(let j=1;j<RW;j++){x.beginPath();x.moveTo(0,j*CS);x.lineTo(C*CS,j*CS);x.stroke()}
  for(let j=0;j<RW;j++)for(let i=0;i<C;i++)if(grid[j][i])cell(i,j,COL[grid[j][i]]);
  if(cur){const gy=ghostY();cur.cells.forEach(([a,b])=>cell(cur.x+a,gy+b,COL[cur.t],.28));
    cur.cells.forEach(([a,b])=>cell(cur.x+a,cur.y+b,COL[cur.t]))}
  x.restore();
  // боковая панель
  const px=C*CS;x.fillStyle='#fff';x.fillRect(px,0,PW,H);x.strokeStyle='#f7d0de';x.lineWidth=2;x.beginPath();x.moveTo(px,0);x.lineTo(px,H);x.stroke();
  x.textAlign='center';x.fillStyle='#d9648c';x.font='19px "Marck Script",cursive';x.fillText('Дальше',px+PW/2,28);
  if(nxt){const cs=SH[nxt],mx=Math.max(...cs.map(a=>a[0]))+1,my=Math.max(...cs.map(a=>a[1]))+1,ox=px+(PW-mx*CS*.8)/2,oy=44;
    cs.forEach(([a,b])=>{x.fillStyle=COL[nxt];x.beginPath();x.roundRect(ox+a*CS*.8+1,oy+b*CS*.8+1,CS*.8-2,CS*.8-2,4);x.fill()})}
  x.fillStyle='#d9648c';x.font='19px "Marck Script",cursive';x.fillText('Линии',px+PW/2,170);
  x.fillStyle='#6e4458';x.font='28px "Marck Script",cursive';x.fillText(lines+' / '+goal,px+PW/2,210);
  x.font='15px Nunito,sans-serif';x.fillStyle='#b08a9d';
  const bw=PW-24;x.fillStyle='#f7d0de';x.beginPath();x.roundRect(px+12,228,bw,10,5);x.fill();
  x.fillStyle='#ee86a8';x.beginPath();x.roundRect(px+12,228,Math.max(10,bw*Math.min(1,lines/goal)),10,5);x.fill();
  if(msg>0){msg--;x.fillStyle='rgba(255,255,255,.8)';x.fillRect(0,H/2-34,C*CS,68);x.fillStyle='#d9648c';x.font='30px "Marck Script",cursive';x.fillText('Ой! Заново',C*CS/2,H/2+10)}
};

const tick=()=>{timer=null;if(end||!document.body.contains(c))return;
  if(wait){wait=0;reset();draw();return timer=setTimeout(tick,600)}
  down();timer=setTimeout(tick,Math.max(130,base-lines*(d==0?30:d==1?38:42)))};
if(o.debug)o.debug({state:()=>({grid,cur,lines,goal,end,wait}),move,turn,down,drop,lock});

// управление: клавиатура
addEventListener('keydown',e=>{if(!document.body.contains(c))return;
  const k={ArrowLeft:()=>move(-1),ArrowRight:()=>move(1),ArrowUp:turn,ArrowDown:down,' ':drop,a:()=>move(-1),d:()=>move(1),w:turn,s:down}[e.key];
  if(k){e.preventDefault();k()}});
// кнопки (с автоповтором для ◀ ▶ ▼)
box.querySelectorAll('#tt button').forEach(bt=>{const k=bt.dataset.k,f={l:()=>move(-1),r:()=>move(1),rot:turn,dn:down,hd:drop}[k],rep=k=='l'||k=='r'||k=='dn';let iv=null,to=null;
  const stop=()=>{clearTimeout(to);clearInterval(iv);iv=to=null};
  bt.onpointerdown=e=>{e.preventDefault();f();if(rep){to=setTimeout(()=>{iv=setInterval(f,k=='dn'?55:85)},230)}};
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>bt.addEventListener(ev,stop));
  bt.oncontextmenu=e=>e.preventDefault()});
// жесты по полю: тап — повернуть, свайп влево/вправо — двигать, вниз — ускорить, быстрый свайп вниз — сбросить
let sx,sy,st,acc=0,moved=0;
c.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;st=Date.now();acc=0;moved=0;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy,step=CS*K;
  if(Math.abs(dx)>=step&&Math.abs(dx)>Math.abs(dy)){move(dx>0?1:-1);sx=e.clientX;moved=1}
  else if(dy>=step&&Math.abs(dy)>Math.abs(dx)){down();sy=e.clientY;moved=1}};
c.onpointerup=e=>{if(sx==null)return;const dy=e.clientY-sy,dt=Date.now()-st;
  if(!moved&&Math.abs(e.clientX-sx)<10&&Math.abs(dy)<10)turn();
  else if(dy>CS*K*2&&dt<220&&!moved)drop();sx=null};
c.onpointercancel=()=>{sx=null};

draw();timer=setTimeout(tick,700)};
