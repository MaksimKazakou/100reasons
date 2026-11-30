(window.G=window.G||{}).maze=async(box,o,win)=>{const n=[15,21,27][o.d-1]||15,p=o.p,card=box.closest('.card');if(card)card.style.maxWidth='900px';
const W=Math.min(innerWidth-36,820,Math.max(340,innerHeight-190)),vc=Math.min(n,Math.max(8,Math.floor(W/30))),s0=W/vc,pad=Math.ceil(s0*.3),s=vc==n?(W-2*pad)/n:s0,WS=n*s+2*pad,dpr=Math.min(2,window.devicePixelRatio||1),
L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const bg=await L(await o.u(p.bg)),cu=await o.u(p.character),fu=await o.u(p.finish);
box.innerHTML=`<h3>Лабиринт</h3><div class="mz" style="position:relative;width:${W}px;height:${W}px;margin:0 auto;overflow:hidden;touch-action:none"><canvas width=${W*dpr} height=${W*dpr} style="width:${W}px;height:${W}px;border:0;border-radius:0;box-shadow:none"></canvas></div><p class="hint">Веди пальцем или стрелками к финишу. Стрелка на краю показывает, где он</p>`;
const mz=box.querySelector('.mz'),c=mz.querySelector('canvas'),x=c.getContext('2d');
const mk=(u,em,sz)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;width:${sz}px;height:${sz}px;display:grid;place-items:center;font-size:${sz*.8}px;pointer-events:none;z-index:2`;
 if(u){const im=new Image();im.style.cssText='width:100%;height:100%;object-fit:contain';im.onerror=()=>{im.remove();d.textContent=em};im.src=u;d.appendChild(im)}else d.textContent=em;mz.appendChild(d);return d};
const FS=s*.95,PS=s*1.5,fin=mk(fu,'🏰',FS),pl=mk(cu,'💗',PS),ar=document.createElement('div');ar.style.cssText='position:absolute;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;background:#fff;color:#d9648c;display:none;place-items:center;font-size:22px;box-shadow:0 3px 10px rgba(0,0,0,.35);z-index:3';ar.textContent='➤';mz.appendChild(ar);
const g=Array.from({length:n},()=>Array.from({length:n},()=>({v:0,w:[1,1,1,1]}))),dx=[0,1,0,-1],dy=[-1,0,1,0],st=[[0,0]];g[0][0].v=1;
while(st.length){const i=Math.random()<.75?st.length-1:Math.random()*st.length|0,[a,b]=st[i],nb=[0,1,2,3].filter(k=>{const q=a+dx[k],r=b+dy[k];return q>=0&&r>=0&&q<n&&r<n&&!g[r][q].v});if(!nb.length){st.splice(i,1);continue}const k=nb[Math.random()*nb.length|0],q=a+dx[k],r=b+dy[k];g[b][a].w[k]=0;g[r][q].w[(k+2)%4]=0;g[r][q].v=1;st.push([q,r])}
const wc=document.createElement('canvas');wc.width=wc.height=Math.ceil(WS*dpr);const w=wc.getContext('2d');w.scale(dpr,dpr);w.fillStyle=bg?'#2f6b3a':'#fff';w.fillRect(0,0,WS,WS);w.fillStyle='#fff';w.fillRect(pad,pad,n*s,n*s);
if(bg){const IS=n*s,k=Math.max(IS/bg.width,IS/bg.height),sw=IS/k,sh=IS/k;w.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,pad,pad,IS,IS)}
w.translate(pad,pad);w.lineCap='round';(bg?[['#173f22',s*.3],['#2f7a3d',s*.22],['#68b872',s*.08]]:[['#3f8f4a',Math.max(3,s*.16)]]).forEach(([col,lw])=>{w.strokeStyle=col;w.lineWidth=lw;
g.forEach((r,j)=>r.forEach((t,i)=>{const X=i*s,Y=j*s;w.beginPath();if(t.w[0]){w.moveTo(X,Y);w.lineTo(X+s,Y)}if(t.w[1]){w.moveTo(X+s,Y);w.lineTo(X+s,Y+s)}if(t.w[2]){w.moveTo(X,Y+s);w.lineTo(X+s,Y+s)}if(t.w[3]){w.moveTo(X,Y);w.lineTo(X,Y+s)}w.stroke()}))});
let px=0,py=0,vx=0,vy=0,end=0,stop=0;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const fr=()=>{vx+=(px-vx)*.3;vy+=(py-vy)*.3;if(Math.abs(px-vx)<.01)vx=px;if(Math.abs(py-vy)<.01)vy=py;
 const cx=cl(pad+(vx+.5)*s-W/2,0,WS-W),cy=cl(pad+(vy+.5)*s-W/2,0,WS-W);x.drawImage(wc,cx*dpr,cy*dpr,W*dpr,W*dpr,0,0,W*dpr,W*dpr);
 const place=(e,i,j,z)=>{e.style.left=(pad+(i+.5)*s-cx-z/2)+'px';e.style.top=(pad+(j+.5)*s-cy-z/2)+'px'};place(fin,n-1,n-1,FS);place(pl,vx,vy,PS);
 const fx=pad+(n-.5)*s-cx,fy=pad+(n-.5)*s-cy;if(fx<0||fx>W||fy<0||fy>W){ar.style.display='grid';ar.style.left=cl(fx,24,W-24)+'px';ar.style.top=cl(fy,24,W-24)+'px';ar.style.transform=`rotate(${Math.atan2(fy-W/2,fx-W/2)}rad)`}else ar.style.display='none';
 if(!stop)requestAnimationFrame(fr)};
const mv=k=>{if(end||g[py][px].w[k])return false;px+=dx[k];py+=dy[k];if(px==n-1&&py==n-1){end=1;setTimeout(()=>{stop=1;win()},500)}return true};
addEventListener('keydown',e=>{const k=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);if(k>=0&&document.body.contains(c)){e.preventDefault();mv(k)}});
let ox,oy,dn=0;mz.onpointerdown=e=>{dn=1;ox=e.clientX;oy=e.clientY};addEventListener('pointerup',()=>dn=0);
mz.onpointermove=e=>{if(!dn)return;const a=e.clientX-ox,b=e.clientY-oy;if(Math.max(Math.abs(a),Math.abs(b))<s*.7)return;mv(Math.abs(a)>Math.abs(b)?(a>0?1:3):(b>0?2:0));ox=e.clientX;oy=e.clientY};
fr()};
