(window.G=window.G||{}).fishing=(box,o,win)=>{const k=[1,1.4,1.9][o.d-1]||1,W=180,H=380,Z=Math.round(110/(1+(k-1)*.5));
box.innerHTML=`<h3>Рыбалка</h3><canvas width=${W} height=${H}></canvas><p class="hint">Держи — зона идёт вверх, отпусти — вниз. Удерживай рыбку в зоне, пока шкала не заполнится</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d'),cl=(v,a,b)=>Math.max(a,Math.min(b,v));let zy=H-Z-10,zv=0,fy=H/2,tg=H/2,pr=25,hold=0,end=0,t=0;
c.onpointerdown=()=>hold=1;addEventListener('pointerup',()=>hold=0);
addEventListener('keydown',e=>{if(e.code=='Space'){e.preventDefault();hold=1}});addEventListener('keyup',e=>{if(e.code=='Space')hold=0});
(function f(){if(end)return;t++;if(t%Math.max(30,80-k*15|0)==0)tg=20+Math.random()*(H-60);fy+=(tg-fy)*.03*k;
zv=cl(zv+(hold?-.5:.4),-6,6);zy+=zv;if(zy<0||zy>H-Z){zy=cl(zy,0,H-Z);zv=0}
const inz=fy>zy&&fy<zy+Z;pr=cl(pr+(inz?.35:-.25),0,100);
const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cfeaf7');g.addColorStop(1,'#7fbde0');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle=inz?'rgba(255,182,210,.75)':'rgba(255,255,255,.55)';x.fillRect(20,zy,110,Z);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(20,zy,110,Z);
x.font='30px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🐟',75,fy);
x.fillStyle='#fff';x.fillRect(W-30,10,16,H-20);x.fillStyle='#ee86a8';x.fillRect(W-30,10+(H-20)*(1-pr/100),16,(H-20)*pr/100);
if(pr>=100){end=1;return setTimeout(win,300)}requestAnimationFrame(f)})()};
