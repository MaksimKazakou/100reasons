(window.G=window.G||{}).match3=async(box,o,win)=>{const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),C=7,R=8,goal=+p.goal||[300,500,800][d]*5,W=Math.min(innerWidth-40,440),cs=W/C,sl=ms=>new Promise(r=>setTimeout(r,ms));
const imgs=[];for(let i=1;i<=6;i++)imgs.push(await o.u(p['img'+i]));
const em=['🍓','🍋','🫐','🍇','🍑','🥝'],col=['#f8a5c2','#ffe08a','#b9c6f5','#d6b3f0','#ffc9a8','#bde5a8'];
box.innerHTML=`<h3>Три в ряд</h3><p class="hint" id="m" style="margin:4px 0"></p><div id="bd" style="position:relative;width:${W}px;height:${R*cs}px;margin:0 auto;box-sizing:content-box;touch-action:none;user-select:none;background:#fff5f8;border-radius:16px;border:3px solid #fff;box-shadow:0 8px 24px rgba(190,90,130,.25);overflow:hidden"></div><p class="hint">Меняй соседние картинки местами и собирай по три и больше одинаковых</p>`;
const bd=box.querySelector('#bd'),m=box.querySelector('#m'),rnd=()=>Math.random()*6|0;let g,busy=0,score=0,sel=null,end=0;
const upd=()=>m.textContent=`Очки: ${score} из ${goal}`;
const mk=t=>{const e=document.createElement('div');e.style.cssText=`position:absolute;left:0;top:0;width:${cs}px;height:${cs}px;padding:3px;transition:transform .22s ease,opacity .22s`;const n=document.createElement('div');n.style.cssText=`width:100%;height:100%;border-radius:12px;overflow:hidden;background:${col[t]};display:grid;place-items:center;font-size:${cs*.55}px;box-shadow:0 2px 6px rgba(0,0,0,.14)`;
 if(imgs[t]){const im=new Image();im.src=imgs[t];im.style.cssText='width:100%;height:100%;object-fit:cover;pointer-events:none';n.appendChild(im)}else n.textContent=em[t];e.appendChild(n);bd.appendChild(e);return{t,e,n,r:0,c:0}};
const place=(t,r,c)=>{t.r=r;t.c=c;t.e.style.transform=`translate(${c*cs}px,${r*cs}px)`};
const matches=()=>{const s=new Set(),A=(r,c)=>g[r][c];for(let r=0;r<R;r++)for(let c=0;c<C-2;c++){const a=A(r,c),b=A(r,c+1),e=A(r,c+2);if(a&&b&&e&&a.t==b.t&&b.t==e.t){s.add(a);s.add(b);s.add(e)}}
 for(let c=0;c<C;c++)for(let r=0;r<R-2;r++){const a=A(r,c),b=A(r+1,c),e=A(r+2,c);if(a&&b&&e&&a.t==b.t&&b.t==e.t){s.add(a);s.add(b);s.add(e)}}return s};
const swapT=(r1,c1,r2,c2)=>{const A=g[r1][c1],B=g[r2][c2];g[r1][c1]=B;g[r2][c2]=A;place(A,r2,c2);place(B,r1,c1)};
const findMove=()=>{for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const[dr,dc]of[[0,1],[1,0]]){const r2=r+dr,c2=c+dc;if(r2>=R||c2>=C)continue;const A=g[r][c],B=g[r2][c2];g[r][c]=B;g[r2][c2]=A;const ok=matches().size>0;g[r][c]=A;g[r2][c2]=B;if(ok)return[r,c,r2,c2]}return null};
const fill=()=>{bd.innerHTML='';g=Array.from({length:R},()=>Array(C).fill(null));for(let r=0;r<R;r++)for(let c=0;c<C;c++){let t;do{t=rnd()}while((c>1&&g[r][c-1].t==t&&g[r][c-2].t==t)||(r>1&&g[r-1][c].t==t&&g[r-2][c].t==t));const tl=mk(t);g[r][c]=tl;place(tl,r,c)}};
const fresh=()=>{do{fill()}while(!findMove())};fresh();upd();
const resolve=async()=>{let chain=0;for(;;){const s=matches();if(!s.size)break;chain++;score+=s.size*10+(chain-1)*20;upd();s.forEach(t=>{t.e.style.transform+=' scale(0)';t.e.style.opacity=0;g[t.r][t.c]=null});await sl(260);s.forEach(t=>t.e.remove());
 for(let c=0;c<C;c++){let w=R-1;for(let r=R-1;r>=0;r--){const t=g[r][c];if(t){if(r!=w){g[w][c]=t;g[r][c]=null;place(t,w,c)}w--}}
  for(let r=w;r>=0;r--){const t=mk(rnd());g[r][c]=t;t.e.style.transition='none';t.r=r;t.c=c;t.e.style.transform=`translate(${c*cs}px,${(r-w-1)*cs}px)`;void t.e.offsetWidth;t.e.style.transition='';place(t,r,c)}}
 await sl(320)}};
const tryMove=async(r1,c1,r2,c2)=>{if(busy||end)return;busy=1;if(sel){sel.n.style.outline='';sel=null}swapT(r1,c1,r2,c2);await sl(240);
 if(!matches().size){swapT(r1,c1,r2,c2);await sl(240);busy=0;return}
 await resolve();if(score>=goal){end=1;m.textContent='Готово! ♥';return setTimeout(win,500)}
 if(!findMove()){m.textContent='Нет ходов — перемешиваю';await sl(500);fresh();upd()}busy=0};
if(o.debug)o.debug({move:()=>{if(busy||end)return false;const mv=findMove();if(mv){tryMove(...mv);return true}return false},busy:()=>busy,score:()=>score});
let dn=null;const cell=e=>{const r=bd.getBoundingClientRect();return[Math.floor((e.clientY-r.top)/cs),Math.floor((e.clientX-r.left)/cs)]};
bd.onpointerdown=e=>{if(busy)return;const[r,c]=cell(e);if(r<0||c<0||r>=R||c>=C)return;dn={r,c,x:e.clientX,y:e.clientY,sw:0}};
bd.onpointermove=e=>{if(!dn||dn.sw||busy)return;const a=e.clientX-dn.x,b=e.clientY-dn.y;if(Math.max(Math.abs(a),Math.abs(b))<cs*.4)return;dn.sw=1;const[dr,dc]=Math.abs(a)>Math.abs(b)?[0,a>0?1:-1]:[b>0?1:-1,0],r2=dn.r+dr,c2=dn.c+dc;if(r2>=0&&c2>=0&&r2<R&&c2<C)tryMove(dn.r,dn.c,r2,c2)};
bd.onpointerup=()=>{if(!dn)return;const q=dn;dn=null;if(q.sw||busy)return;
 if(sel&&Math.abs(sel.r-q.r)+Math.abs(sel.c-q.c)==1){tryMove(sel.r,sel.c,q.r,q.c);return}
 if(sel)sel.n.style.outline='';sel=g[q.r][q.c];sel.n.style.outline='3px solid #ee86a8'};
};
