(()=>{const R=window.R={},cs=document.currentScript.src;R.root=cs.slice(0,cs.indexOf('shared/core.js'));
R.D=window.PROJECT_DATA||{start:'2026-11-24',days:{}};
R.fp=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h+':'+s.length};R.fpub=R.fp(JSON.stringify(window.PROJECT_DATA||{}));
try{const x=JSON.parse(localStorage.r100draft||'null');if(x&&x._fp===R.fpub&&/\/admin\//.test(location.pathname)){R.D=x;R.draft=1}}catch(e){}
R.prog=()=>{try{return JSON.parse(localStorage.r100prog||'{}')}catch(e){return{}}};
R.done=n=>{const p=R.prog();p[n]=Date.now();localStorage.r100prog=JSON.stringify(p)};
R.day=n=>(R.D.days&&R.D.days[n])||{};
R.opensAt=n=>new Date(new Date(R.D.start+'T00:00:00').getTime()+(n-1)*864e5);
R.open=n=>{const a=R.day(n).access||'auto';return !!R.D.openAll||a==='open'||(a!=='locked'&&Date.now()>=R.opensAt(n))};
R.CH=[[1,12],[13,25],[26,37],[38,50],[51,62],[63,75],[76,88],[89,100]];R.chOf=n=>R.CH.findIndex(c=>n>=c[0]&&n<=c[1]);R.chOpen=k=>{if(R.D.openAll||k<=0)return true;try{return JSON.parse(localStorage.r100ch||'[]').includes(k)}catch(e){return false}};
R.pad=n=>String(n).padStart(3,'0');
const db=()=>new Promise((ok,no)=>{const q=indexedDB.open('r100',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>ok(q.result);q.onerror=no});
R.put=async(k,b)=>{const d=await db();d.transaction('f','readwrite').objectStore('f').put(b,k)};
R.files=async()=>{const d=await db();return new Promise(ok=>{const q=d.transaction('f').objectStore('f').openCursor(),o=[];q.onsuccess=()=>{const c=q.result;c?(o.push([c.key,c.value]),c.continue()):ok(o)}})};
R.url=async p=>{if(!p)return'';if(/^(https?:|data:)/.test(p))return p;try{const d=await db(),b=await new Promise(ok=>{const q=d.transaction('f').objectStore('f').get(p);q.onsuccess=()=>ok(q.result)});if(b)return URL.createObjectURL(b)}catch(e){}return R.root+p};
R.burst=(x,y,n=24)=>{for(let i=0;i<n;i++){const h=document.createElement('span');h.className='h';h.textContent=['♥','💖','💕','✨'][i%4];h.style.left=x+'px';h.style.top=y+'px';h.style.setProperty('--x',(Math.random()*260-130)+'px');h.style.setProperty('--y',(-60-Math.random()*220)+'px');document.body.appendChild(h);setTimeout(()=>h.remove(),1600)}};
R.boot=async()=>{const n=+document.body.dataset.day,d=R.day(n),app=document.getElementById('app'),sp=n%25==0;
 app.innerHTML=`<nav class="top"><a href="${R.root}index.html" style="margin:0">← Карта</a><b>День ${n}${sp?' ✨':''}</b><span>${n>1?`<a href="../${R.pad(n-1)}/index.html">‹</a>`:''}${n<100?`<a href="../${R.pad(n+1)}/index.html">›</a>`:''}</span></nav><div id="g"></div>`;
 const g=document.getElementById('g');
 if(!R.chOpen(R.chOf(n))){g.innerHTML=`<div class="card"><h2>Локация закрыта 🔒</h2><p class="hint">Когда откроется последний день предыдущей главы, перейди на следующую главу на карте</p><a class="btn" href="${R.root}index.html">К карте</a></div>`;return}
 if(!R.open(n)){g.innerHTML=`<div class="card"><h2>Этот день ещё закрыт 🔒</h2><p class="hint">Откроется ${R.opensAt(n).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}</p><a class="btn" href="${R.root}index.html">К карте</a></div>`;return}
 const EN=['batracer'].includes(d.game);
 const reveal=async(fresh)=>{const ph=await R.url(d.photo);g.innerHTML=`<div class="card reveal ${sp?'sp':''}"><p class="hint">${fresh?'Ты справилась! Вот причина, почему я тебя люблю:':'Причина дня'}</p><div class="reason">${d.reason||'Причина появится скоро ♥'}</div>${d.note?`<p class="note">${d.note}</p>`:''}${(ph||d.memory)?`<div class="mem">${ph?`<img src="${ph}" alt="" onerror="this.remove()">`:''}${d.memory?`<p class="cap">${d.memory}</p>`:''}</div>`:''}<a class="btn" href="${R.root}index.html">К карте</a>${n<100?`<a class="btn alt" href="../${R.pad(n+1)}/index.html">Следующий день ›</a>`:''}${fresh?'':'<button class="btn alt b" id="again">Сыграть ещё</button>'}${EN?'<button class="btn alt b" id="inf">Бесконечный режим</button>':''}</div>`;
  if(fresh)R.burst(innerWidth/2,innerHeight/2,40);const a=document.getElementById('again');if(a)a.onclick=play;const inf=document.getElementById('inf');if(inf)inf.onclick=endless};
 const win=()=>{R.done(n);reveal(1)};
 const endless=()=>{g.innerHTML='<div class="card"><div id="box"></div><button class="btn alt b" id="bk">Закончить</button></div>';const box=document.getElementById('box');document.getElementById('bk').onclick=()=>reveal(0);
  const go=()=>G[d.game](box,{d:+d.d||1,p:d.p||{},u:R.url,endless:true},()=>{});
  if(window.G&&G[d.game])go();else{const s=document.createElement('script');s.src=R.root+'shared/games/'+d.game+'.js';s.onload=go;document.head.appendChild(s)}};
 const play=()=>{g.innerHTML='<div class="card"><div id="box"></div></div>';const box=document.getElementById('box');
  const ph=()=>{box.innerHTML='<h2>Игра для этого дня скоро появится</h2><button class="btn b" id="w">Открыть причину</button>';document.getElementById('w').onclick=win};
  if(!d.game)return ph();const s=document.createElement('script');s.src=R.root+'shared/games/'+d.game+'.js';
  s.onload=()=>window.G&&G[d.game]?G[d.game](box,{d:+d.d||1,p:d.p||{},u:R.url},win):ph();s.onerror=ph;document.head.appendChild(s)};
 R.prog()[n]?reveal(0):play()};
})();
