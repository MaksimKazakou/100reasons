(window.G=window.G||{}).fishing=async(box,o,win)=>{const p=o.p,d=Math.max(0,Math.min(2,(o.d||1)-1)),W=180,H=380,
K=Math.max(.8,Math.min((innerWidth-36)/W,(innerHeight-260)/H,1.5)),dpr=Math.min(2,window.devicePixelRatio||1),S=K*dpr,
L=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const fi=await L(await o.u(p.fish)),bg=await L(await o.u(p.bg));
const RD=[{Z:124,sp:1,fill:.36,fs:38},{Z:104,sp:1.4,fill:.31,fs:44},{Z:88,sp:1.85,fill:.27,fs:52}],zf=[1,.92,.84][d],sf=[1,1.2,1.4][d];
box.innerHTML=`<h3>Рыбалка</h3><p class="hint" id="m" style="margin:4px 0"></p><canvas width=${Math.round(W*S)} height=${Math.round(H*S)} style="width:${W*K}px;height:${H*K}px"></canvas><p class="hint">Держи — зона идёт вверх, отпусти — вниз. Удерживай рыбу в зоне, пока шкала не заполнится. Нужно поймать 3 рыбы</p>`;
const c=box.querySelector('canvas'),x=c.getContext('2d'),m=box.querySelector('#m'),cl=(v,a,b)=>Math.max(a,Math.min(b,v));x.setTransform(S,0,0,S,0,0);
let r=0,Z,kk,zy,zv,fy,tg,pr,t,hold=0,pause=0,end=0;
const start=()=>{const R=RD[r];Z=R.Z*zf;kk=R.sp*sf;zy=H-Z-10;zv=0;fy=H/2;tg=H/2;pr=25;t=0;m.textContent=`Рыба ${r+1} из 3`};start();
if(o.debug)o.debug({fy:()=>fy,zy:()=>zy,Z:()=>Z,r:()=>r});
c.onpointerdown=()=>hold=1;addEventListener('pointerup',()=>hold=0);
addEventListener('keydown',e=>{if(e.code=='Space'&&document.body.contains(c)){e.preventDefault();hold=1}});addEventListener('keyup',e=>{if(e.code=='Space')hold=0});
(function f(){if(end)return;if(!pause){t++;if(t%Math.max(26,78-kk*16|0)==0)tg=20+Math.random()*(H-60);fy+=(tg-fy)*.03*kk;
 zv=cl(zv+(hold?-.5:.4),-6,6);zy+=zv;if(zy<0||zy>H-Z){zy=cl(zy,0,H-Z);zv=0}
 const inz=fy>zy&&fy<zy+Z;pr=cl(pr+(inz?RD[r].fill:-.25),0,100);
 if(pr>=100){pause=1;m.textContent=r<2?`Поймана! ${r+1} из 3`:'Все три рыбы пойманы! ♥';setTimeout(()=>{if(r>=2){end=1;return win()}r++;start();pause=0},1100)}}
 if(bg){const q=Math.max(W/bg.width,H/bg.height),sw=W/q,sh=H/q;x.drawImage(bg,(bg.width-sw)/2,(bg.height-sh)/2,sw,sh,0,0,W,H)}else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cfeaf7');g.addColorStop(1,'#7fbde0');x.fillStyle=g;x.fillRect(0,0,W,H)}
 const inz2=fy>zy&&fy<zy+Z;x.fillStyle=inz2?'rgba(255,182,210,.7)':'rgba(255,255,255,.5)';x.fillRect(20,zy,110,Z);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(20,zy,110,Z);
 const fs=RD[r].fs;x.save();x.translate(75,fy);x.rotate(cl((tg-fy)*.012,-.5,.5));if(fi){const q=Math.min(fs*1.6/fi.width,fs*1.6/fi.height);x.drawImage(fi,-fi.width*q/2,-fi.height*q/2,fi.width*q,fi.height*q)}else{x.font=fs+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🐟',0,0)}x.restore();
 x.fillStyle='#fff';x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.fillRect(W-30,10,16,H-20);x.strokeRect(W-30,10,16,H-20);x.fillStyle='#ee86a8';x.fillRect(W-30,10+(H-20)*(1-pr/100),16,(H-20)*pr/100);
 requestAnimationFrame(f)})()};
