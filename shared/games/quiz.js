(window.G=window.G||{}).quiz=(box,o,win)=>{const Q=(o.p.qs||'').split('\n').map(l=>l.split('|').map(s=>s.trim())).filter(a=>a.length>=4).slice(0,5);let i=0;
if(!Q.length){box.innerHTML='<p>Добавь вопросы в админке ♥</p><button class="btn b" id="w">Дальше</button>';return document.getElementById('w').onclick=win}
const show=()=>{if(i>=Q.length)return win();const q=Q[i],ans=+q[q.length-1]-1,op=q.slice(1,-1);box.innerHTML=`<p class="hint">${i+1} / ${Q.length}</p><h3>${q[0]}</h3>`;
op.forEach((t,k)=>{const b=document.createElement('button');b.className='opt';b.textContent=t;b.onclick=()=>{if(k==ans){b.classList.add('ok');setTimeout(()=>{i++;show()},700)}else{b.classList.add('bad');b.disabled=true}};box.appendChild(b)})};show()};
