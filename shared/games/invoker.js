(window.G=window.G||{}).invoker=async(box,o,win)=>{const p=o.p,SP=[['Холодный щелчок','QQQ','❄️'],['Призрачная поступь','QQW','👻'],['Ледяная стена','QQE','🧊'],['ЭМИ','WWW','⚡'],['Торнадо','WWQ','🌪️'],['Алакрити','WWE','💨'],['Солнечный удар','EEE','☀️'],['Дух кузни','EEQ','🔥'],['Метеор хаоса','EEW','☄️'],['Оглушающий взрыв','QWE','💥']];
const imgs=[];for(let i=1;i<=10;i++)imgs.push(await o.u(p['spell'+i]));const ob={Q:await o.u(p.orbQ),W:await o.u(p.orbW),E:await o.u(p.orbE)},OC={Q:'#4aa3ff',W:'#b36bff',E:'#ff9a3d'};
const order=[...Array(10).keys()].sort(()=>Math.random()-.5).slice(0,5);let ri=0,orbs=[],fails=0,lock=0;
const orbEl=(k,sz)=>{const s=`width:${sz}px;height:${sz}px;border-radius:50%;display:grid;place-items:center;color:#fff;font:400 ${sz*.45}px var(--s);background:${OC[k]};box-shadow:0 0 12px ${OC[k]};overflow:hidden`;return ob[k]?`<span style="${s}"><img src="${ob[k]}" style="width:100%;height:100%;object-fit:cover"></span>`:`<span style="${s}">${k}</span>`};
const render=()=>{const i=order[ri],[nm,rec,em]=SP[i];box.innerHTML=`<h3>Инвокер</h3><p class="hint" style="margin:2px 0">Заклинание ${ri+1} из 5</p>
<div style="width:110px;height:110px;margin:8px auto;border-radius:20px;background:#fff;border:3px solid var(--line);display:grid;place-items:center;font-size:58px;overflow:hidden;box-shadow:0 8px 20px rgba(190,90,130,.25)">${imgs[i]?`<img src="${imgs[i]}" style="width:100%;height:100%;object-fit:cover">`:em}</div>
<div style="font:400 1.7rem var(--s);color:var(--rd)">${nm}</div><p class="hint" style="margin:2px 0 8px">Набери три шара кнопками Q, W, E и нажми R (вызвать). Клавиатура тоже работает</p>
<div id="sl" style="display:flex;gap:12px;justify-content:center;min-height:56px;margin:6px 0">${orbs.map(k=>orbEl(k,52)).join('')||'<span class="hint">шары пустые</span>'}</div>
<div style="display:flex;gap:10px;justify-content:center;margin:10px 0">${['Q','W','E'].map(k=>`<button data-o="${k}" style="border:0;background:none;padding:0;cursor:pointer">${orbEl(k,60)}</button>`).join('')}<button id="rb" class="btn b" style="margin:0 0 0 10px;padding:6px 22px">R</button></div>
<p class="hint" id="mm" style="min-height:1.4em">${fails>=2?'Подсказка: '+rec.split('').join(' + '):''}</p>`;
 box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>press(b.dataset.o));box.querySelector('#rb').onclick=invoke};
const press=k=>{if(lock)return;orbs.push(k);if(orbs.length>3)orbs.shift();render()};
const invoke=()=>{if(lock)return;const rec=SP[order[ri]][1];if(orbs.length<3){render();box.querySelector('#mm').textContent='Нужно три шара';return}
 if([...orbs].sort().join('')==rec.split('').sort().join('')){lock=1;box.querySelector('#mm').textContent='Заклинание готово! ✨';setTimeout(()=>{ri++;orbs=[];fails=0;lock=0;if(ri>=5)win();else render()},900)}
 else{fails++;orbs=[];render();box.querySelector('#mm').textContent='Не то заклинание, попробуй ещё'}};
const kh=e=>{if(!document.body.contains(box))return removeEventListener('keydown',kh);const k={KeyQ:'Q',KeyW:'W',KeyE:'E'}[e.code];if(k){e.preventDefault();press(k)}else if(e.code=='KeyR'){e.preventDefault();invoke()}};addEventListener('keydown',kh);
if(o.debug)o.debug({target:()=>SP[order[ri]][1],press,invoke});render()};
