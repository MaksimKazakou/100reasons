(window.G=window.G||{}).memory=async(box,o,win)=>{const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),NP=[6,8,10][d],cols=4,W=Math.min(innerWidth-40,460),gap=8,cs=(W-gap*(cols-1))/cols,sl=ms=>new Promise(r=>setTimeout(r,ms));
const imgs=[];for(let i=1;i<=NP;i++)imgs.push(await o.u(p['img'+i]));
const em=['🍓','🍋','🫐','🍇','🍑','🥝','🍒','🌸','⭐','🎀'],col=['#f8a5c2','#ffe08a','#b9c6f5','#d6b3f0','#ffc9a8','#bde5a8','#f5a0a0','#ffd1e8','#fff2a6','#c9e4f8'];
const deck=[...Array(NP).keys()].flatMap(k=>[k,k]);for(let i=deck.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
box.innerHTML=`<style>.mc{position:relative;width:100%;aspect-ratio:1;perspective:700px;border:0;padding:0;background:none;cursor:pointer}.mc .in{position:absolute;inset:0;transition:transform .45s;transform-style:preserve-3d}.mc.f .in{transform:rotateY(180deg)}
.mc .bk,.mc .fr{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;display:grid;place-items:center}.mc .bk{background:linear-gradient(135deg,#f8bcd0,#ee86a8);color:#fff;font-size:1.7rem;box-shadow:0 3px 8px rgba(190,90,130,.3)}
.mc .fr{transform:rotateY(180deg);font-size:2.2rem}.mc.ok .fr{outline:3px solid #8fd3ae;outline-offset:-3px}.mc.ok{opacity:.9}</style><h3>Найди пары</h3><p class="hint" id="m" style="margin:4px 0"></p><div id="gr" style="display:grid;grid-template-columns:repeat(${cols},${cs}px);gap:${gap}px;justify-content:center;margin:8px auto"></div>`;
const gr=box.querySelector('#gr'),m=box.querySelector('#m');let first=null,lock=0,moves=0,found=0;const upd=()=>m.textContent=`Ходы: ${moves} · Пар найдено: ${found} из ${NP}`;upd();
deck.forEach(k=>{const b=document.createElement('button');b.className='mc';b.dataset.k=k;b.innerHTML=`<div class="in"><div class="bk">♥</div><div class="fr" style="background:${col[k]}"></div></div>`;const fr=b.querySelector('.fr');
 if(imgs[k]){const im=new Image();im.src=imgs[k];im.style.cssText='width:100%;height:100%;object-fit:cover';fr.appendChild(im)}else fr.textContent=em[k];
 b.onclick=async()=>{if(lock||b.classList.contains('f'))return;b.classList.add('f');if(!first){first=b;return}
  moves++;const a=first;first=null;if(a.dataset.k==b.dataset.k){a.classList.add('ok');b.classList.add('ok');found++;upd();if(found==NP)setTimeout(win,800)}
  else{lock=1;upd();await sl(850);a.classList.remove('f');b.classList.remove('f');lock=0}};gr.appendChild(b)});
};
