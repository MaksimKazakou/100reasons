(window.G=window.G||{}).shell=async(box,o,win)=>{const p=o.p,sl=ms=>new Promise(r=>setTimeout(r,ms)),RS=[{n:3,sw:9,ms:440},{n:4,sw:12,ms:340},{n:5,sw:16,ms:260}],W=Math.min(innerWidth-40,560),CH=96;
const iu=await o.u(p.item),cu=await o.u(p.cup);
box.innerHTML=`<h3>Наперстки</h3><p class="hint" id="sm" style="margin:6px 0"></p><div id="sh" style="position:relative;width:${W}px;height:270px;margin:6px auto"></div>`;
const sh=box.querySelector('#sh'),sm=box.querySelector('#sm');let r=0,busy=0;
const mkItem=()=>{const e=document.createElement('div');e.style.cssText='position:absolute;top:150px;width:60px;height:60px;display:grid;place-items:center;font-size:44px;z-index:1';if(iu){const im=new Image();im.src=iu;im.style.cssText='width:100%;height:100%;object-fit:contain';e.appendChild(im)}else e.textContent='💎';return e};
const mkCup=cw=>{const e=document.createElement('button');e.style.cssText=`position:absolute;left:0;top:110px;width:${cw}px;height:${CH}px;border:0;padding:0;background:none;cursor:pointer;z-index:2`;
 if(cu){const im=new Image();im.src=cu;im.style.cssText='width:100%;height:100%;object-fit:contain;pointer-events:none';e.appendChild(im)}else e.innerHTML='<div style="width:100%;height:100%;background:linear-gradient(90deg,#f48fb1,#f8bcd0 40%,#ee86a8);clip-path:polygon(14% 0,86% 0,100% 100%,0 100%)"></div>';return e};
const run=async()=>{busy=1;const R=RS[r],n=R.n,cw=Math.min(80,W/n-12),xs=Array.from({length:n},(_,i)=>(i+.5)*W/n-cw/2);sh.innerHTML='';const cups=[],ic=Math.random()*n|0,it=mkItem();it.style.left=(xs[ic]+cw/2-30)+'px';sh.appendChild(it);
 for(let i=0;i<n;i++){const c=mkCup(cw);c.style.transition='transform .3s';c.style.transform=`translate(${xs[i]}px,0)`;sh.appendChild(c);cups.push(c)}
 const ie=cups[ic],at=(e,y)=>{e.style.transform=`translate(${xs[cups.indexOf(e)]}px,${y}px)`};
 sm.textContent=`Раунд ${r+1} из 3. Запомни, где предмет`;await sl(600);at(ie,-76);await sl(1200);at(ie,0);await sl(550);it.style.visibility='hidden';sm.textContent='Следи за стаканчиком!';await sl(350);
 for(let s=0;s<R.sw;s++){let a=Math.random()*n|0,b=Math.random()*n|0;while(b==a)b=Math.random()*n|0;const A=cups[a],B=cups[b],mx=(xs[a]+xs[b])/2,h=R.ms/2;
  A.style.transition=B.style.transition=`transform ${h}ms linear`;A.style.transform=`translate(${mx}px,-46px)`;B.style.transform=`translate(${mx}px,46px)`;await sl(h);
  A.style.transform=`translate(${xs[b]}px,0)`;B.style.transform=`translate(${xs[a]}px,0)`;await sl(h);cups[a]=B;cups[b]=A}
 cups.forEach(c=>c.style.transition='transform .3s');sm.textContent='Где предмет? Нажми на стаканчик';busy=0;
 cups.forEach(c=>c.onclick=async()=>{if(busy)return;busy=1;const k=cups.indexOf(c),ik=cups.indexOf(ie);at(c,-76);await sl(500);
  if(c===ie){it.style.left=(xs[k]+cw/2-30)+'px';it.style.visibility='visible';sm.textContent='Верно! ♥';await sl(1100);r++;if(r>=3)return win();run()}
  else{it.style.left=(xs[ik]+cw/2-30)+'px';at(ie,-76);it.style.visibility='visible';sm.textContent='Не угадала. Попробуем ещё раз';await sl(1600);run()}})};
run()};
