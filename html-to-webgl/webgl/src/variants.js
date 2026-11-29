/* ── بنك المتغيرات: 10 عناصر و10 حركات للشريحتين 1 و2 (يظهر بنسخة bench فقط) ── */
var BENCH={{BENCH}};
var CHOICE=[10,1], Tshift=0;
var V={e:[CHOICE[0],CHOICE[1]],mk:0,msl:0,mt:-99,arrT0:null,slowT0:null};
function ve(sl){ return BENCH?V.e[sl]:CHOICE[sl]; }
var VN=[
 {e:['هيدروميتر يطيح (الحالي)','قطرة عملاقة تصير هيدروميتر','1298 من فقاعات','عدسة تفتح على المختبر','ظل الهيدروميتر','أفق بحر ومنارة','ثلاث هيدروميترات بالخلفية','مسطرة عملاقة تنزل','ورقة مخبرية تذوب','قطرات تبني الأسطوانة'],
  m:['إعادة السقوط والموجات','تقريب على السطح','نزول للبصيلة وفقاعات','العنوان يتكسر ويتجمع','عدّاد 1298 يدور','السائل يعلى ويغمر العنوان','الأسطوانة تدور 360°','الهيدروميتر يطفو لفوق ولتحت','اهتزاز الشاشة','ضوء ليموني يمسح التدريج']},
 {e:['هيدروميتر وسهمين (الحالي)','ميزان كفتين','مكعب الماء المزاح','قارب يطفو','عدسة قطع داخل البصيلة','حلقات نبض حول البصيلة','خطوط من الأسماء للأجزاء','أسهم قوى صغيرة','سائلين جنب بعض','ميزان كثافة بإبرة'],
  m:['تقريب الأجزاء الثلاثة بالتتابع','إعادة تأرجح الأسهم','الهيدروميتر يغطس أعمق','سائل ثقيل يرفعه','حلقات الماء المزاح تنتشر','انفجار هندسي ثم تجمع','الكاميرا تدور حوله','الأسهم تنبض','التدريج يلمع بالتتابع','لقطة بطيئة للاستقرار']}
];
var LIQC='rgba(78,67,128,', LIMEC='#B6E03C';
function hash2(a,b){ var s=Math.sin(a*127.1+b*311.7)*43758.5453; return s-Math.floor(s); }
function mAge(sl,k){ return (V.mk===k&&V.msl===sl)?clockNow-V.mt:-1; }
function eio(x){ x=clamp(x,0,1); return x*x*(3-2*x); }
function moState(sl){
  var o={dip:0,sx:0,sy:0,sqI:0,dark:0,yx:0,pulse:1,hideHyd:false}, a;
  if((a=mAge(sl,7))>=0&&a<3.2){ var ang=eio(a/3.2)*Math.PI*2, c=Math.max(.06,Math.abs(Math.cos(ang))); o.sqI=1/c-1; o.dark=.55*(1-Math.abs(Math.cos(ang))); }
  if(sl===0){
    if((a=mAge(0,8))>=0&&a<4) o.dip=70*Math.sin(a*4)*Math.exp(-a*.7);
    if((a=mAge(0,9))>=0&&a<1.4){ o.sx=Math.sin(a*70)*16*Math.exp(-a*5); o.sy=Math.cos(a*83)*11*Math.exp(-a*5); }
  } else {
    if((a=mAge(1,3))>=0&&a<3.4) o.yx=48*easeOut(a/.9)*(1-smt(2.2,3.4,a));
    if((a=mAge(1,4))>=0&&a<3.4) o.yx=-48*easeOut(a/.9)*(1-smt(2.2,3.4,a));
    if((a=mAge(1,8))>=0&&a<4) o.pulse=1+.3*Math.sin(a*6)*(1-smt(3,4,a));
    if((a=mAge(1,6))>=0&&a<3.6) o.hideHyd=true;
  }
  return o;
}
/* ── لوحة الاختيار ── */
var bench=null, benchSig='';
function buildBench(){
  bench=document.createElement('div'); bench.id='bench';
  var st=document.createElement('style');
  st.textContent='#bench{position:fixed;left:0;right:0;bottom:0;z-index:30;background:rgba(10,10,10,.9);color:#EDEDED;font:14px "IBM Plex Sans Arabic",sans-serif;direction:rtl;padding:8px 12px max(8px,env(safe-area-inset-bottom,0px));display:none;flex-direction:column;gap:6px;border-top:1px solid #333}#bench .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap}#bench b{color:#8F8F8F;font-weight:600;min-width:52px}#bench button{font:inherit;font-size:13px;border:1px solid #3a3a3a;background:#1d1d1d;color:#EDEDED;border-radius:6px;padding:4px 10px;cursor:pointer;min-width:34px}#bench button.on{background:#B6E03C;color:#141414;border-color:#B6E03C}#bench .cap{color:#B6E03C;min-height:20px}';
  bench.appendChild(st); document.body.appendChild(bench);
  bench.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; e.stopPropagation(); var k=+b.getAttribute('data-k'), kind=b.getAttribute('data-kind'); var ev={type:'v',sl:S.cur}; if(kind==='e') ev.e=k; else ev.m=k; push(ev); });
}
function renderBench(){
  if(!BENCH||frozen!==null) return; if(!bench) buildBench();
  var show=!S.tr&&S.cur<2&&bench.getAttribute('data-off')!=='1'; bench.style.display=show?'flex':'none'; if(!show) return;
  var sl=S.cur, sig=sl+'|'+V.e[sl]+'|'+(V.msl===sl?V.mk:0); if(sig===benchSig) return; benchSig=sig;
  function row(kind,label,arr,act){ return '<div class="r"><b>'+label+'</b>'+arr.map(function(t,i){ return '<button data-kind="'+kind+'" data-k="'+(i+1)+'" title="'+t+'" class="'+(act===i+1?'on':'')+'">'+(i+1)+'</button>'; }).join('')+'</div>'; }
  var cap=VN[sl].e[V.e[sl]-1]+(V.msl===sl&&V.mk?' · '+VN[sl].m[V.mk-1]:'');
  var st=bench.querySelector('style'); bench.innerHTML=''; bench.appendChild(st);
  bench.insertAdjacentHTML('beforeend','<div class="cap">الشريحة '+(sl+1)+' · '+cap+'</div>'+row('e','العناصر',VN[sl].e,V.e[sl])+row('m','الحركات',VN[sl].m,V.msl===sl?V.mk:0));
}
document.addEventListener('keydown',function(e){ if(e.key==='b'||e.key==='B'){ if(bench){ bench.setAttribute('data-off',bench.getAttribute('data-off')==='1'?'0':'1'); benchSig=''; } } });
/* ── تشغيل المتغيرات ── */
function restartSlide(sl,at){ S.t0[sl]=at; S.step=0; S.stepAt=NS(); S.cam={from:ID,to:ID,t:at}; V.mk=0; V.arrT0=null; V.slowT0=null; }
function baseSlide(sl,at){ S.t0[sl]=at-30; S.step=0; S.stepAt=NS(); S.cam={from:ID,to:ID,t:at}; V.arrT0=null; V.slowT0=null; }
function preStep(k,at){ S.step=k; for(var i=1;i<=k;i++) S.stepAt[i]=-100; var t=camTarget(S.cur,k); S.cam={from:t,to:t,t:at}; }
function playMotion(sl,k,at){
  if(sl===0){
    if(k===1){ restartSlide(0,at); return; }
    baseSlide(0,at);
    if(k===2){ setStep(1,at); return; }
    if(k===3){ preStep(1,at); setStep(2,at); return; }
    V.mk=k; V.msl=0; V.mt=at; return;
  }
  if(k===1){ baseSlide(1,at); setStep(1,at); evs.push({at:at+2.0,type:'next'},{at:at+4.0,type:'next'}); evs.sort(function(a,b){ return a.at-b.at; }); return; }
  if(k===10){ restartSlide(1,at); V.slowT0=at; V.mk=10; V.msl=1; V.mt=at; return; }
  baseSlide(1,at); V.mk=k; V.msl=1; V.mt=at; if(k===2) V.arrT0=at;
}
function applyV(ev){
  if(S.tr||S.cur!==ev.sl) return;
  if(ev.e){ V.e[ev.sl]=ev.e; restartSlide(ev.sl,ev.at); }
  if(ev.m){ playMotion(ev.sl,ev.m,ev.at); }
}
/* ── رسم طبقة 2D فوق المشهد ── */
var fxCv=document.getElementById('fx'), fxc=fxCv.getContext('2d');
var hydImg=new Image(), hydReady=false; hydImg.onload=function(){ hydReady=true; }; hydImg.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(HX0,HY0,HW,HH,3,HYD));
var shadowCv=null;
function sx0(x){ return 1330+(x-800)*2.1; } function sy0(y){ return 60+(y-296)*2.1; }
function sy1(y,yo){ return 60+(y-10)*2.1+(yo||0); }
function fxDraw(T){
  var c=fxc, q=cv.width/1920; if(fxCv.width!==cv.width){ fxCv.width=cv.width; fxCv.height=cv.height; }
  c.setTransform(q,0,0,q,0,0); c.clearRect(0,0,1920,1080);
  if(S.tr||S.cur>1) return;
  if(S.cur===0) fx0(c,T); else fx1(c,T);
}
function drop(c,x,y,r,a){ c.save(); c.globalAlpha=a; c.fillStyle='rgba(110,98,180,.95)'; c.beginPath(); c.arc(x,y,r,0,6.2832); c.moveTo(x-r*.85,y-r*.5); c.quadraticCurveTo(x,y-r*3.2,x+r*.85,y-r*.5); c.fill(); c.restore(); }
var DIG={'1':['..#..','.##..','..#..','..#..','..#..','..#..','.###.'],'2':['.###.','#...#','....#','...#.','..#..','.#...','#####'],'9':['.###.','#...#','#...#','.####','....#','...#.','.##..'],'8':['.###.','#...#','#...#','.###.','#...#','#...#','.###.']};
var BUBP=null;
function bubPoints(){ if(BUBP) return BUBP; BUBP=[]; var s='1298', n=0; for(var d=0;d<4;d++){ for(var r=0;r<7;r++){ for(var cc=0;cc<5;cc++){ if(DIG[s[d]][r][cc]==='#') BUBP.push({x:100+d*104+cc*19,y:850+r*19,h:hash2(n,1),h2:hash2(n,2),sx:hash2(n,3)*600+100}),n++; } } } return BUBP; }
var DROPP=null;
function dropPoints(){ if(DROPP) return DROPP; DROPP=[]; var n=0,i,y; for(y=84;y<1090;y+=15){ DROPP.push({x:1212,y:y,h:hash2(n,5)}); n++; DROPP.push({x:1448,y:y,h:hash2(n,6)}); n++; } for(i=0;i<=24;i++){ var a=i/24*Math.PI; DROPP.push({x:1330+Math.cos(a)*118,y:90+Math.sin(a)*6,h:hash2(n,7)}); n++; } return DROPP; }
function silhouette(){ if(shadowCv||!hydReady) return shadowCv; shadowCv=document.createElement('canvas'); shadowCv.width=hydImg.width||240; shadowCv.height=hydImg.height||1410; var s=shadowCv.getContext('2d'); s.drawImage(hydImg,0,0); s.globalCompositeOperation='source-in'; s.fillStyle='#000'; s.fillRect(0,0,shadowCv.width,shadowCv.height); return shadowCv; }
function fx0(c,T){
  var e=ve(0), a;
  var off=offAt(T)+(function(){ var st=smt(TIMP+2.2,TIMP+4.5,T); return st*1.6*Math.sin(T*1.9); })();
  if(e===2){ if(T<1.25){ var t=T/1.25, r=34*Math.min(1,T/.35); drop(c,1330,t<.28?70:70+(446-70)*Math.pow((t-.28)/.72,2),r,1-smt(1.0,1.25,T)); } }
  if(e===3){ var P=bubPoints(), fade=1-smt(3.3,4.1,T); c.fillStyle='rgba(220,222,235,.85)'; c.strokeStyle='rgba(220,222,235,.9)'; c.lineWidth=2; P.forEach(function(p){ var t=clamp((T-.2-p.h*1.5)/1.3,0,1), ee=1-Math.pow(1-t,3); var x=p.sx+(p.x-p.sx)*ee+Math.sin(T*4+p.h*9)*(1-t)*14, y=1100+(p.y-1100)*ee; if(t<=0) return; c.globalAlpha=fade*(.25+.75*t); c.beginPath(); c.arc(x,y,7.5,0,6.2832); c.stroke(); }); c.globalAlpha=1; }
  if(e===4){ var R=1500*easeOut(T/2.0), A=1-smt(2.2,2.8,T); if(A>0){ c.save(); c.globalAlpha=A; c.fillStyle='#0B0B0B'; c.beginPath(); c.rect(0,0,1920,1080); c.arc(1330,540,Math.max(R,1),0,6.2832,true); c.fill('evenodd'); c.strokeStyle=LIMEC; c.lineWidth=3; c.beginPath(); c.arc(1330,540,Math.max(R,1),0,6.2832); c.stroke(); c.restore(); } }
  if(e===5){ var sc=silhouette(); if(sc){ c.save(); c.globalAlpha=.28*smt(.6,1.4,T); c.translate(1250,sy0(10+off)+ (470*2.1)); c.transform(1,0,-.9,-.35,0,0); c.drawImage(sc,0,0,sc.width,sc.height,-80*2.1+0,0,80*2.1,470*2.1*1); c.restore(); } }
  if(e===7){ [[860,520,1.0,.0],[1010,460,1.2,1.7]].forEach(function(d,i){ var al=smt(1.6+i*.4,2.4+i*.4,T)*.5; if(al<=0) return; c.save(); c.globalAlpha=al; c.fillStyle=LIQC+'.45)'; c.fillRect(d[0]-70,d[1],140,1080-d[1]); c.strokeStyle='#D0D0D0'; c.lineWidth=3; c.strokeRect(d[0]-70,d[1]-300,140,1080-d[1]+300); var by=d[1]-330+60*Math.sin(T*1.3+i*2)+i*40; if(hydReady) c.drawImage(hydImg,d[0]-80*1.5/2*1,by,80*1.5,470*1.5); c.restore(); }); }
  if(e===8){ var yd=(1-easeOut(T/1.7))*-1100, ax=1780; c.strokeStyle='#D0D0D0'; c.lineWidth=2.5; for(var i=-5;i<60;i++){ var y=i*22+yd; if(y<-20||y>1100) continue; c.beginPath(); c.moveTo(ax,y); c.lineTo(ax+(i%5===0?58:30),y); c.stroke(); } var la=smt(1.8,2.6,T); if(la>0){ c.globalAlpha=la; c.strokeStyle=LIMEC; c.lineWidth=4; c.beginPath(); c.moveTo(1650,446); c.lineTo(1880,446); c.stroke(); c.globalAlpha=1; } }
  if(e===9){ var th=(T-.15)/1.5*1.15; if(th<1.15){ var cs=24; for(var gy=0;gy<45;gy++) for(var gx=0;gx<80;gx++){ var n=hash2(gx,gy)*.7+(gx/80)*.3; if(n>th){ c.fillStyle='#E7E6E1'; c.fillRect(gx*cs,gy*cs,cs,cs); } else if(n>th-.045){ c.fillStyle=LIMEC; c.fillRect(gx*cs,gy*cs,cs,cs); } } } }
  if(e===10){ var DP=dropPoints(); var fade=1-smt(2.2,2.9,T); c.fillStyle='rgba(235,236,250,.95)'; DP.forEach(function(p){ var t=clamp((T-.1-p.h*1.1)/.8,0,1); if(t<=0) return; var y=-100+(p.y+100)*t*t; c.globalAlpha=fade*(.4+.6*t); c.beginPath(); c.arc(p.x,y,4.2,0,6.2832); c.fill(); }); c.globalAlpha=1; }
  if(e===6){ var al=smt(1.6,2.4,T); if(al>0){ var ang=T*.9, cx=Math.cos(ang), len=1150*Math.abs(cx), th2=.05+.20*Math.abs(cx); var hy=sy1(25,hydY(T)); c.save(); c.translate(1330,hy); var g=c.createLinearGradient(0,0,(cx>0?1:-1)*len,0); g.addColorStop(0,'rgba(182,224,60,.35)'); g.addColorStop(1,'rgba(182,224,60,0)'); c.fillStyle=g; c.globalAlpha=al; c.beginPath(); c.moveTo(0,0); c.lineTo((cx>0?1:-1)*len,-len*th2); c.lineTo((cx>0?1:-1)*len,len*th2); c.closePath(); c.fill(); c.restore(); } }
  /* حركات */
  if((a=mAge(0,6))>=0&&a<3.0){ var k=a<1.2?easeOut(a/1.2):(a<1.5?1:1-eio((a-1.5)/1.5)); var top=1080-(1080-90)*k; c.save(); c.fillStyle=LIQC+'.78)'; c.beginPath(); c.moveTo(0,1080); c.lineTo(0,top); for(var x=0;x<=1920;x+=40) c.lineTo(x,top+10*Math.sin(x*.012+a*5)); c.lineTo(1920,1080); c.closePath(); c.fill(); c.restore(); }
  if((a=mAge(0,10))>=0&&a<1.9){ var yb=1080-(a/1.6)*1300; var gr=c.createLinearGradient(0,yb-80,0,yb+80); gr.addColorStop(0,'rgba(182,224,60,0)'); gr.addColorStop(.5,'rgba(182,224,60,.8)'); gr.addColorStop(1,'rgba(182,224,60,0)'); c.fillStyle=gr; c.fillRect(1380,yb-80,76,160); c.fillRect(1205,yb-80,10,160); }
}
function fx1(c,T){
  var e=ve(1), a, yo=hydY(T), ta=(V.arrT0!==null?clockNow-V.arrT0:T-1.9);
  if(e===2){ var al=smt(1.2,2.0,T); if(al>0){ var ang=.55*Math.exp(-1.1*Math.max(0,T-1.8))*Math.cos(5*Math.max(0,T-1.8)); c.save(); c.globalAlpha=al; c.translate(930,430); c.strokeStyle='#D0D0D0'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(0,330); c.stroke(); c.beginPath(); c.moveTo(-70,330); c.lineTo(70,330); c.stroke(); c.rotate(ang); c.beginPath(); c.moveTo(-190,0); c.lineTo(190,0); c.stroke(); [-190,190].forEach(function(px,i){ c.save(); c.translate(px,0); c.rotate(-ang); c.beginPath(); c.moveTo(-60,150); c.lineTo(0,0); c.lineTo(60,150); c.stroke(); c.beginPath(); c.moveTo(-70,150); c.lineTo(70,150); c.stroke(); if(i===0){ c.fillStyle='#D0D0D0'; c.fillRect(-26,114,52,36); } else { c.fillStyle='rgba(182,224,60,.35)'; c.strokeStyle=LIMEC; c.lineWidth=3; c.fillRect(-30,110,60,40); c.strokeRect(-30,110,60,40); } c.restore(); }); c.restore(); } }
  if(e===3){ var s3=easeOut((T-2)/1); if(s3>0){ var cx3=1020, cy3=830, w=70*s3; c.save(); c.strokeStyle=LIMEC; c.lineWidth=3; c.fillStyle='rgba(182,224,60,.14)'; var tf=[[0,-w*.6],[w,-w*1.2],[2*w,-w*.6],[w,0]]; c.beginPath(); c.moveTo(cx3,cy3-w*.6); c.lineTo(cx3+w,cy3-w*1.2); c.lineTo(cx3+2*w,cy3-w*.6); c.lineTo(cx3+w,cy3); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(cx3,cy3-w*.6); c.lineTo(cx3,cy3+w*.7); c.lineTo(cx3+w,cy3+w*1.3); c.lineTo(cx3+w,cy3); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(cx3+w,cy3); c.lineTo(cx3+w,cy3+w*1.3); c.lineTo(cx3+2*w,cy3+w*.7); c.lineTo(cx3+2*w,cy3-w*.6); c.closePath(); c.fill(); c.stroke(); c.restore(); } }
  if(e===4){ var al4=smt(1.2,2.0,T); if(al4>0){ var bx=1000, by=501+4*Math.sin(T*1.7); c.save(); c.globalAlpha=al4; c.translate(bx,by); c.fillStyle='#262626'; c.strokeStyle='#D0D0D0'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-110,-40); c.lineTo(110,-40); c.lineTo(80,26); c.lineTo(-80,26); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-40); c.lineTo(0,-170); c.lineTo(70,-60); c.closePath(); c.fillStyle='rgba(237,237,237,.85)'; c.fill(); c.strokeStyle=LIMEC; c.beginPath(); c.moveTo(0,-170); c.lineTo(0,-40); c.stroke(); c.restore(); } }
  if(e===5){ var al5=smt(1.4,2.2,T); if(al5>0&&hydReady){ c.save(); c.globalAlpha=al5; var cx5=930, cy5=330, r5=170; c.beginPath(); c.arc(cx5,cy5,r5,0,6.2832); c.fillStyle='rgba(20,20,20,.9)'; c.fill(); c.clip(); var sc5=2.0; c.drawImage(hydImg,cx5-(825-760)*sc5*0+(-(800-760)*sc5),cy5-(330-10)*sc5,80*sc5,470*sc5); c.restore(); c.save(); c.globalAlpha=al5; c.strokeStyle='#D0D0D0'; c.lineWidth=4; c.beginPath(); c.arc(cx5,cy5,r5,0,6.2832); c.stroke(); c.strokeStyle=LIMEC; c.lineWidth=2.5; c.setLineDash([8,8]); c.beginPath(); c.moveTo(cx5+r5,cy5+30); c.lineTo(1380,732+yo); c.stroke(); c.restore(); } }
  if(e===6||(a=mAge(1,5))>=0&&a<4){ var tt=e===6?T-1.6:(clockNow-V.mt); if(tt>0){ c.save(); c.strokeStyle=LIMEC; c.lineWidth=4; for(var i=0;i<3;i++){ var ph=((tt*.6)+i/3)%1; var grow=1+ph*.55; c.globalAlpha=(1-ph)*.9; var cx=1330, cy=sy1(330,yo), w6=104*grow, h6=420*grow; c.beginPath(); var r6=60*grow; c.moveTo(cx-w6/2+r6,cy-h6/2); c.arcTo(cx+w6/2,cy-h6/2,cx+w6/2,cy+h6/2,r6); c.arcTo(cx+w6/2,cy+h6/2,cx-w6/2,cy+h6/2,r6); c.arcTo(cx-w6/2,cy+h6/2,cx-w6/2,cy-h6/2,r6); c.arcTo(cx-w6/2,cy-h6/2,cx+w6/2,cy-h6/2,r6); c.closePath(); c.stroke(); } c.restore(); } }
  if(e===7){ var P=[[1347,291],[1384,732],[1356,942]], L=[[560,936],[500,979],[470,1022]]; P.forEach(function(p,i){ var pr=easeOut((T-2.0-i*.35)/.9); if(pr<=0) return; c.save(); c.strokeStyle=LIMEC; c.lineWidth=3; c.globalAlpha=.75; c.beginPath(); var x0=L[i][0], y0=L[i][1], x1=p[0], y1=p[1]+yo, cxm=(x0+x1)/2; c.moveTo(x0,y0); var xe=x0+(x1-x0)*pr; c.bezierCurveTo(cxm,y0,cxm,y1,x1,y1); c.setLineDash([2000]); c.lineDashOffset=2000*(1-pr); c.stroke(); c.restore(); }); }
  if(e===8){ var al8=smt(1.9,2.6,T); if(al8>0){ c.save(); c.globalAlpha=al8; c.strokeStyle='#EDEDED'; c.lineWidth=4; c.lineCap='round'; for(var j=0;j<5;j++){ var yy=640+j*82, osc=14*Math.cos(6*(T-1.9)+j*.7)*Math.exp(-.6*Math.max(0,T-1.9)); c.beginPath(); c.moveTo(1100,yy); c.lineTo(1100,yy-30-osc); c.moveTo(1092,yy-22-osc); c.lineTo(1100,yy-32-osc); c.lineTo(1108,yy-22-osc); c.moveTo(1100,yy); c.lineTo(1100,yy+30+osc); c.moveTo(1092,yy+22+osc); c.lineTo(1100,yy+32+osc); c.lineTo(1108,yy+22+osc); c.stroke(); } c.restore(); } }
  if(e===9&&hydReady){ var al9=smt(1.5,2.3,T); if(al9>0){ c.save(); c.globalAlpha=al9; c.fillStyle='rgba(150,140,205,.42)'; c.fillRect(740,470,330,610); c.strokeStyle='#8F8F8F'; c.lineWidth=2; c.beginPath(); c.moveTo(740,470); c.lineTo(1070,470); c.stroke(); c.drawImage(hydImg,905-84*.9*.5*1-0,60+110+10*Math.sin(T*1.5),80*2.1*.9,470*2.1*.9); c.restore(); } }
  if(e===10){ var al10=smt(1.5,2.3,T); if(al10>0){ c.save(); c.globalAlpha=al10; var cx=930, cy=410, R=210; c.strokeStyle='#D0D0D0'; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,R,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.lineWidth=2.5; for(var i2=0;i2<=24;i2++){ var an=Math.PI*1.1+i2/24*Math.PI*.8, r1=R-(i2%4===0?30:16); c.beginPath(); c.moveTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1); c.lineTo(cx+Math.cos(an)*R,cy+Math.sin(an)*R); c.stroke(); } var tgt=Math.PI*1.1+.8*Math.PI*.62, an0=Math.PI*1.1+.1, na=tgt+(an0-tgt)*Math.exp(-1.2*Math.max(0,T-1.8))*Math.cos(6*Math.max(0,T-1.8)); c.strokeStyle=LIMEC; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(na)*(R-24),cy+Math.sin(na)*(R-24)); c.stroke(); c.fillStyle=LIMEC; c.beginPath(); c.arc(cx,cy,12,0,6.2832); c.fill(); c.restore(); } }
  /* حركات */
  if((a=mAge(1,6))>=0&&a<3.6&&hydReady){ var k=Math.sin(Math.PI*clamp(a/3.6,0,1)); k=Math.pow(k,.7); var parts=[[10,242,-150],[242,384,0],[384,474,150]]; parts.forEach(function(p){ var y0=p[0],y1=p[1],dy=p[2]*k; c.drawImage(hydImg,0,(y0-10)*3,240,(y1-y0)*3,sx0(760),sy1(y0,yo+dy),80*2.1,(y1-y0)*2.1); }); }
  if((a=mAge(1,9))>=0&&a<3.5){ for(var t2=0;t2<=22;t2++){ var ph=a*5-t2*.5; if(ph<0||ph>1.6) continue; var ty=40+t2*8, major=(t2%5===0); c.save(); c.globalAlpha=1-Math.abs(ph-.8)/.8; c.strokeStyle=LIMEC; c.lineWidth=4; c.beginPath(); c.moveTo(1330+(796-800)*2.1,sy1(ty,yo)); c.lineTo(1330+(808-800)*2.1,sy1(ty,yo)); c.stroke(); c.restore(); } }
}
