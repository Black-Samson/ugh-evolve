/* ============ 8. BACKDROPS: one painted scene per age ============ */
function trophy(kind,x,y,s,col){ g.save(); g.translate(x,y); g.scale(s,s); mono=col; if(kind==='man') stick(); else BEAST[kind](.6,true,false); mono=null; g.restore(); }
function stick(){ oval(0,-70,26,26,'',0); line([0,-44,0,30],18,''); line([-46,-50,0,-24],13,''); line([0,-24,46,-64],13,''); line([0,26,-34,88],15,''); line([0,26,34,88],15,''); line([46,-64,70,-120],9,''); }
function hand(x,y,s,a,col){ g.save(); g.translate(x,y); g.rotate(a); g.scale(s,s); mono=col; oval(0,0,24,27,'',0); for(const [q,l] of [[-.55,44],[-.2,56],[.12,58],[.45,50]]) line([0,0,Math.sin(q)*l,-Math.cos(q)*l],12,''); line([0,6,40,-10],12,''); mono=null; g.restore(); }
const wallCanvas=document.createElement('canvas');      // one canvas, reused, so phones never run out of memory
/* ---- the painted wall: one story, from the first fire to the museum ---- */
function glyph(i,x,y,s,col){ g.save(); g.translate(x,y); g.scale(s,s); mono=col;
  if(i===0){ shape('M-16,18C-44,0-30,-22-26,-34C-18,-28-14,-24-12,-18C-12,-38 0,-50 8,-62C10,-44 18,-34 20,-24C24,-28 26,-32 27,-38C42,-14 40,6 16,18Z','',0); line([-36,42,34,26],10,''); line([-34,26,36,42],10,''); } if(i===1){ line([-34,34,22,-22],9,''); shape('M14,-40L46,-46L40,-14Z','',0); } if(i===2){ line([-22,-40,40,0,-22,40],9,''); line([-22,-40,-22,40],4,''); line([-30,0,40,0],5,''); }
  if(i===3){ g.lineWidth=12; g.strokeStyle=col; g.beginPath(); g.arc(0,0,32,0,7); g.stroke(); oval(0,0,8,8,'',0); line([-32,0,32,0],6,''); line([0,-32,0,32],6,''); } mono=null; if(i===4) hand(0,14,1,0,col); g.restore(); }
const MURAL=['wolf','cat','bat','mammoth','man'], TINT=i=>i%2?'#5c2413':RED;
function entry(i,x,y,s){ const sz=[.6,.6,.6,.4,.62][i]*s; if(i<4) trophy(MURAL[i],x+(i===3?6*s:0),y+(i===3?34*s:0),sz,TINT(i)); else trophy('man',x-26*s,y,sz,TINT(i)); glyph(i,x+(i===4?48*s:0),y+(i===4?0:88*s),.84*s,i%2?RED:'#5c2413'); }
/* the strip shown after every win: the newest picture paints itself in */
function mural(y,count,k){ slab(360,y,650,166,'#d39a62'); for(let i=0;i<count;i++){ const x=112+i*124, t=i===count-1?clamp(k,0,1):1; g.save(); g.beginPath(); g.rect(x-62,y-76,124*t,152); g.clip(); entry(i,x,y-26,.56); g.restore(); } for(let i=count;i<5;i++) text('?',112+i*124,y,60,'rgba(70,35,15,.35)','center',false); }
function setScene(n){
  scene=n; const c=wallCanvas; if(c.height!==H||c.width!==W){ c.width=W; c.height=H; } else c.getContext('2d').clearRect(0,0,W,H); const keep=g; g=c.getContext('2d'); const r=dice(7+n*13), fy=floorY();
  const rock=(a,b,d)=>{ const q=g.createLinearGradient(0,0,0,H); q.addColorStop(0,a); q.addColorStop(.6,b); q.addColorStop(1,d); g.fillStyle=q; g.fillRect(0,0,W,H);
    for(let i=0;i<120;i++){ g.fillStyle=['#f0c48c','#6b3b1e','#c98448','#4d2914'][i%4]; g.globalAlpha=.05+r()*.09; g.beginPath(); g.ellipse(r()*W,r()*H,30+r()*150,14+r()*60,r()*3,0,7); g.fill(); } g.globalAlpha=.35; for(let i=0;i<6;i++){ let x=r()*W,y=r()*fy; const p=[x,y]; for(let j=0;j<6;j++){ x+=r()*70-30; y+=r()*60; p.push(x,y); } line(p.concat([x,y]),3,'#4e2a15'); } g.globalAlpha=1; };
  const ground=(col,edge)=>{ let d=`M-20,${H+20}L-20,${fy+4}`; for(let x=-20;x<=W+20;x+=62) d+=`L${x},${fy+r()*16-4}`; shape(d+`L${W+20},${H+20}Z`,col,0); for(let i=0;i<26;i++) oval(r()*W,fy+40+r()*(H-fy),4+r()*16,3+r()*7,edge,0); };
  if(n<=1||n===4||n===5){ rock(n===4?'#c4824a':'#a8683a',n===4?'#e2a868':'#cf9257','#8b5530'); ground('#4a2a18','#5f3a22'); g.globalAlpha=.75; if(n===0){ hand(96,fy-300,.8,-.3,RED); hand(640,fy-420,.7,.3,'#5c2413'); } g.globalAlpha=1;
    g.globalAlpha=.88; if(n===1) entry(0,130,fy-470,1); if(n===4){ entry(0,120,fy-496,.94); entry(1,596,fy-496,.94); entry(2,112,fy-282,.94); entry(3,606,fy-282,.94); } g.globalAlpha=1; }
  // ages 3 and 4 are open to the sky, which drawSky() paints behind this layer
  if(n===2){ shape(`M0,${fy}L90,${fy-150}L170,${fy-70}L290,${fy-210}L400,${fy-60}L520,${fy-170}L640,${fy-60}L720,${fy-130}L720,${fy+20}L0,${fy+20}Z`,'#28345c',0);
    g.fillStyle='#3a2114'; g.fill(new Path2D(`M-20,-20L${W+20},-20L${W+20},${fy+20}L-20,${fy+20}ZM34,${fy+30}C66,${fy-200} 20,${fy-430} 110,${fy-640}C200,${fy-770} 520,${fy-760} 610,${fy-640}C700,${fy-420} 660,${fy-200} 690,${fy+30}Z`),'evenodd'); ground('#3d2517','#523321'); }
  if(n===3){ shape(`M380,${fy}L520,${fy-330}L560,${fy-322}L596,${fy-334}L760,${fy}Z`,'#6e2f33',0); shape(`M520,${fy-330}L560,${fy-322}L596,${fy-334}L588,${fy-292}L566,${fy-262}L548,${fy-300}Z`,'#ff7a2b',0); g.globalAlpha=.4; for(let i=0;i<9;i++) oval(560+i*14+r()*30,fy-360-i*40,34+i*9,26+i*6,'#4a2436',0); g.globalAlpha=1;
    shape(`M-20,${fy}C100,${fy-90} 240,${fy-40} 360,${fy-60}C500,${fy-90} 620,${fy-20} 740,${fy-64}L740,${fy+30}L-20,${fy+30}Z`,'#8a4030',0); ground('#6a3a22','#814b2c'); }
  wall=c; g=keep;
}
/* ---- day and night: h runs 0 to 1 through one whole day ---- */
const DAY=[[0,'#33244f','#f08a5c'],[.14,'#5b9fd0','#ffd9a0'],[.45,'#4fa3dc','#cdeaf2'],[.66,'#7a3a6a','#ff9a4a'],[.8,'#1c2350','#74508a'],[1,'#0d1430','#33427a']];
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), mix=(a,b,t)=>{ const x=hex(a),y=hex(b); return `rgb(${x.map((v,i)=>Math.round(lerp(v,y[i],t)))})`; };
let starSeed=null;
function skyAt(h,horizon,travel=1){
  let i=0; while(i<DAY.length-2&&h>DAY[i+1][0]) i++; const A=DAY[i],B=DAY[i+1],t=clamp((h-A[0])/(B[0]-A[0]),0,1), q=g.createLinearGradient(0,0,0,horizon); q.addColorStop(0,mix(A[1],B[1],t)); q.addColorStop(1,mix(A[2],B[2],t)); g.fillStyle=q; g.fillRect(-20,-20,W+40,H+40);
  const night=h<.1?1-h/.1:clamp((h-.68)/.16,0,1); if(night>0){ if(!starSeed){ const r=dice(5); starSeed=Array.from({length:80},()=>[r(),r(),1+r()*2.4,.3+r()*.7]); } for(const [x,y,s,a] of starSeed){ g.globalAlpha=a*night; oval(x*W,y*horizon*.8,s,s,'#fff3cf',0); } g.globalAlpha=1; }
  const orb=(k,col,rad)=>{ if(k<=0||k>=1) return; const x=lerp(40,680,k), y=horizon+60-Math.sin(k*Math.PI)*horizon*.62*travel; g.save(); g.shadowColor=col; g.shadowBlur=60*scale; oval(x,y,rad,rad,col,0); g.restore(); return [x,y]; };
  orb((h+.02)/.76,'#ffe39a',78); const m=orb((h-.7)/.62,'#f6e2ae',70); if(m){ g.globalAlpha=.25; oval(m[0]-20,m[1]-16,14,12,'#a98a56',0); oval(m[0]+18,m[1]+18,19,15,'#a98a56',0); g.globalAlpha=1; }
}
/* age 5: the painting that appears on the wall while you hold */
function drawArt(p){ const fy=floorY(), y=fy-520; const pic=(k,fn)=>{ if(k<=0) return; g.save(); g.beginPath(); g.rect(200,y-130,320*Math.min(1,k),330); g.clip(); fn(); g.restore(); };
  pic(p*2,()=>trophy('man',350,y+20,.74,RED)); pic(p*2-.5,()=>{ for(let i=0;i<S.friends;i++) trophy('man',[268,432,476][i],y+38,.5,'#5c2413'); }); pic(p*2-1,()=>hand(270,y-70,.7,-.3,'#5c2413')); }

/* ============ 9. HUD, MENUS AND THE MAIN PICTURE ============ */
function bone(x,y,lost){ g.globalAlpha=lost?.3:1; const c=lost?'#7a5a3f':BONE; line([x-14,y+8,x+14,y-8],18,INK); line([x-14,y+8,x+14,y-8],10,c); for(const [a,b] of [[-18,3],[-11,14],[18,-3],[11,-14]]) oval(x+a,y+b,8,8,c,0); g.globalAlpha=1; }
function ham(x,y,s=1,rot=-.5){ g.save(); g.translate(x,y); g.rotate(rot); g.scale(s,s); line([18,0,44,0],19,INK); oval(47,-7,8,8,BONE,8); oval(47,7,8,8,BONE,8); line([18,0,45,0],11,BONE); shape('M26,-7C16,-34-34,-38-42,-6C-46,24-10,38 14,24C22,18 28,8 26,-7Z','#c4562f',8); oval(-16,-10,12,7,'#ea9366',0,-.4); g.restore(); }
function fish(x,y,s,dir,gold,wag=0){ g.save(); g.translate(x,y); g.scale(s*dir,s); const c=gold?'#ffc83a':'#5fb3b0', d=gold?'#e08a1e':'#3f8687'; shape(`M-34,0L-72,${-26+wag}L-62,${wag*.6}L-72,${26+wag}Z`,d,8); shape('M-44,0C-24,-38 30,-36 54,0C30,36-24,38-44,0Z',c,8); shape('M-6,-28C4,-46 20,-44 24,-26Z',d,6); oval(32,-7,8,8,'#fff',5); oval(34,-7,4,4,INK,0); line([-6,-14,2,0,-6,14],5,d); g.restore(); }
/* carved stone panels and buttons */
function slab(x,y,w,h,col='#8f8374'){ const a=x-w/2,b=y-h/2; g.save(); g.translate(0,7); shape(`M${a+10},${b+4}L${a+w-14},${b}L${a+w},${b+16}L${a+w-4},${b+h-12}L${a+w-20},${b+h}L${a+14},${b+h-3}L${a},${b+h-18}L${a+4},${b+14}Z`,'#4b4138',8); g.restore(); shape(`M${a+10},${b+4}L${a+w-14},${b}L${a+w},${b+16}L${a+w-4},${b+h-12}L${a+w-20},${b+h}L${a+14},${b+h-3}L${a},${b+h-18}L${a+4},${b+14}Z`,col,8); line([a+18,b+13,a+w-26,b+10],4,'rgba(255,240,215,.35)'); line([a+w-54,b+h-6,a+w-42,b+h-24,a+w-48,b+h-34],3,'rgba(50,35,25,.55)'); line([a+30,b+8,a+38,b+26],3,'rgba(50,35,25,.55)'); }
let zones=[];                                     // tappable areas, refreshed every frame
const zone=(x,y,w,h,fn)=>zones.push({x:x-w/2,y:y-h/2,w,h,fn});
function button(t,y,size=52,fn=null,col='#d9702a',x=360,wide=0){ const k=1+Math.sin(S.t*5)*.018; g.font=`${size}px Slackey`; const w=wide||Math.min(640,g.measureText(t).width+96), q=fn?1:k; g.save(); g.translate(x,y); g.scale(q,q); slab(0,0,w,size+44,col); text(t,0,2,size,'#fff3dc','center',true,w-40); g.restore(); if(fn) zone(x,y,w+12,size+58,fn); }
const PIC=[ ()=>{ flame(0,17,15,38,0); }, ()=>{ line([-15,15,8,-8],7,'#7a4a24'); shape('M4,-14L20,-20L14,-4Z','#e6ead8',4); }, ()=>{ line([-12,-17,22,0,-12,17],6,'#7a4a24'); line([-12,-17,-12,17],3,BONE); }, ()=>{ oval(0,0,16,16,'#d8cfbd',5); oval(0,0,4,4,INK,0); }, ()=>{ hand(0,8,.42,0,'#c23b1c'); } ];
function ageTrack(){ for(let i=0;i<5;i++){ const x=48+i*60,y=62, now=i===S.age&&S.mode!=='bonus'&&S.mode!=='bonusend', done=i<S.age||(i===S.age&&(S.mode==='win'||S.mode==='bonus'||S.mode==='bonusend')); if(now) oval(x,y,30,30,EMBER,0); oval(x,y,24,24,done?'#d9b98c':now?'#8f8374':'#4b4138',5); g.globalAlpha=done?1:now?.75:.22; g.save(); g.translate(x,y); PIC[i](); g.restore(); g.globalAlpha=1; } }
function disc(x,y,r,col='#8f8374'){ g.save(); g.translate(0,5); oval(x,y,r,r,'#4b4138',7); g.restore(); oval(x,y,r,r,col,7); }
function icons(){                                  // top right: sound, and pause or home
  soundButton(); zone(W-62,64,90,100,()=>setMute(!muted)); if(S.mode==='title'||S.mode==='menu') return;
  const x=W-152,y=64; disc(x,y,37);
  if((S.mode==='play'||S.mode==='bonus')&&!S.paused){ for(const s of [-1,1]) line([x+s*9,y-13,x+s*9,y+13],15,INK); for(const s of [-1,1]) line([x+s*9,y-13,x+s*9,y+13],8,BONE); zone(x,y,88,100,pauseGame); }
  else if(!S.paused){ shape(`M${x-20},${y}L${x},${y-19}L${x+20},${y}L${x+14},${y}L${x+14},${y+17}L${x-14},${y+17}L${x-14},${y}Z`,BONE,5); g.fillStyle=INK; g.fillRect(x-4,y+5,8,12); zone(x,y,88,100,()=>goTo('menu')); }
}
function pauseScreen(){
  g.fillStyle='rgba(12,6,4,.72)'; g.fillRect(-40,-40,W+80,H+80); zones=[]; const c=H*.47; slab(360,c,560,640,'#6f6457'); text('PAUSED',360,c-222,88,BONE);
  button('KEEP GOING',c-92,46,resumeGame,'#d9702a',360,440); button('START OVER',c+26,40,restart,'#8f8374',360,440); button(muted?'SOUND: OFF':'SOUND: ON',c+136,40,()=>setMute(!muted),'#8f8374',360,440); button('QUIT TO MENU',c+246,40,()=>goTo('menu'),'#8f8374',360,440);
}
/* the mode menu */
function drawMenu(){
  g.drawImage(wall,-10,-10,W+20,H+20); g.fillStyle='rgba(12,6,4,.62)'; g.fillRect(-40,-40,W+80,H+80); text('PICK A GAME',28,66,54,EMBER,'left',true,500);
  const y0=H*.165, gap=Math.min(176,H*.127), rows=[
    ['STORY','5 ages, 2 bonus rounds',S.best?`Best ${S.best.toFixed(1)}s`:'',()=>{ g.save(); g.scale(.36,.36); drawHead(0,'idle',0); g.restore(); },()=>newGame()],
    ['ENDLESS','Survive. Faster every 1,000 years',BEST.years?`Best ${BEST.years.toLocaleString('en')} years`:'',()=>{ g.save(); g.scale(.4,.4); BEAST.bat(S.t*7,true); g.restore(); },()=>playMode('endless')],
    ['FISHING','10 seconds. Catch dinner',BEST.fish?`Best ${BEST.fish} food`:'',()=>fish(4,0,.72,1,true,Math.sin(S.t*8)*8),()=>playMode('fish')],
    ['DINO RIDE','10 seconds. Grab the hams',BEST.ride?`Best ${BEST.ride} food`:'',()=>ham(-4,4,.85),()=>playMode('ride')]];
  rows.forEach(([n,sub,best,pic,fn],i)=>{ const y=y0+i*gap; slab(360,y,660,gap-28,i?'#8f8374':'#d9702a'); oval(112,y,50,50,'#3d2517',6); g.save(); g.translate(112,y+(i?0:6)); pic(); g.restore(); const up=best?-34:-18; text(n,184,y+up,46,BONE,'left',true,440); text(sub,184,y+up+44,27,'#fff3dc','left',true,450); if(best) text(best,184,y+up+78,25,'#ffe27a','left',true,450); zone(360,y,660,gap-14,fn); });
  const y=y0+4*gap+8; text('OR PLAY ONE AGE',360,y-22,34,BONE); for(let i=0;i<5;i++){ const x=100+i*130; disc(x,y+66,48,'#d9b98c'); g.save(); g.translate(x,y+66); g.scale(1.75,1.75); PIC[i](); g.restore(); text(AGES[i].make,x,y+136,24,BONE,'center',true,120); zone(x,y+76,126,150,()=>playMode('single',i)); }
  button('BACK',Math.min(H-66,y+232),34,()=>goTo('title'),'#6f6457',360,240);
}
function soundButton(){
  const x=W-62,y=64; g.save(); g.translate(0,5); oval(x,y,37,37,'#4b4138',7); g.restore(); oval(x,y,37,37,muted?'#6b6158':'#8f8374',7);
  shape(`M${x-20},${y-8}L${x-10},${y-8}L${x+3},${y-20}L${x+3},${y+20}L${x-10},${y+8}L${x-20},${y+8}Z`,BONE,5);
  if(muted){ line([x+11,y-8,x+25,y+8],5,'#ff5a3c'); line([x+25,y-8,x+11,y+8],5,'#ff5a3c'); } else { g.strokeStyle=BONE; g.lineWidth=5; g.lineCap='round'; for(const r of [10,19]){ g.beginPath(); g.arc(x+7,y,r,-.8,.8); g.stroke(); } }
}
const foodSpot=()=>[500,Math.max(212,H*.158)+122];
function hud(value=S.work,label=''){
  const hot=value>7, top=Math.max(212,H*.158), k=1+(hot&&S.holding&&(S.mode==='play'||S.mode==='bonus')?Math.sin(S.t*22)*.015:0), bad=S.mode==='play'&&S.stun>0;
  g.save(); g.translate(360,top); g.scale(k,k); line([-150,-90,-130,-150],9,'#7a5a34'); line([150,-90,130,-150],9,'#7a5a34'); slab(0,0,520,176); text(value.toFixed(2),0,-14,132,bad?'#ff5a3c':hot?'#ffab4a':BONE);
  g.fillStyle='#2b1a10'; g.fillRect(-222,56,444,18); g.fillStyle=bad?'#ff5a3c':EMBER; g.fillRect(-222,56,444*clamp(value/10,0,1),18); g.fillStyle='#2b1a10'; for(let i=1;i<10;i++) g.fillRect(-222+44.4*i-2,56,4,18); g.restore();
  const y=top+122; if(label) text(label,215,y,34,BONE); else for(let i=0;i<CFG.bites;i++) bone(150+i*62,y,i<S.bites);
  const [fx,fy]=foodSpot(); if((S.mode==='bonus'||S.mode==='bonusend')&&S.run!=='story') text('BEST '+BEST[S.bonus],fx+10,fy+2,34,BONE); else { ham(fx-14,fy,.62); text(`${S.food}/${CFG.foodPerFriend}`,fx+76,fy+2,38,BONE); }
  if(S.run==='endless') text(years().toLocaleString('en')+' YEARS',28,64,40,'#ffe27a','left',true,440); else if(S.run==='fish'||S.run==='ride') text(S.run==='fish'?'FISHING':'DINO RIDE',28,64,40,'#ffe27a','left',true,440); else ageTrack();
}
function drawFlyers(){ const [fx,fy]=foodSpot(); for(const f of flyers){ if(f.t<0) continue; const k=f.t/.5,x=lerp(f.x,fx,k*k),y=lerp(f.y,fy,k*k)-Math.sin(k*3.14)*90; if(f.kind==='fish') fish(x,y,.7,1,false); else if(f.kind==='gold') fish(x,y,.7,1,true); else ham(x,y,.95,k*6); } }
function floaters(){
  for(const b of bits){ g.globalAlpha=1-b.t/b.life; oval(b.x,b.y,b.r,b.r,b.col,0); } g.globalAlpha=1; drawFlyers();
  for(const w of words){ const k=w.t/w.life, z=1+Math.max(0,.12-w.t)*(w.splat?2.4:5); g.save(); g.globalAlpha=1-k*k; g.translate(clamp(w.x,180,540),w.y-k*46); g.rotate(w.rot); g.scale(z,z); if(w.splat){ g.save(); g.scale(1,.38); g.fillStyle=RED; g.beginPath(); for(let i=0;i<=22;i++){ const a=i/22*6.283, R=(i%2?212:262)+((i*53)%31); g.lineTo(Math.cos(a)*R,Math.sin(a)*R); } g.closePath(); g.lineWidth=12; g.strokeStyle=INK; g.lineJoin='round'; g.stroke(); g.fill(); g.restore(); } text(w.txt,0,0,w.size,w.col,'center',true,w.splat?430:520); g.restore(); }
}
/* the teaching finger */
function finger(x,y,down){ g.save(); g.translate(x,y+(down?0:-26)); if(down){ g.strokeStyle='rgba(255,226,122,.9)'; g.lineWidth=7; const k=(S.t*1.4)%1; g.globalAlpha=1-k; g.beginPath(); g.arc(0,-6,26+k*50,0,7); g.stroke(); g.globalAlpha=1; } g.rotate(-.25); shape('M-14,0C-14,-20 14,-20 14,0L15,46C22,38 34,40 36,50C46,44 56,50 56,60C68,58 72,68 70,80C66,120 54,140 34,140L4,140C-16,138-30,110-46,84C-52,70-36,60-26,72L-14,86Z','#fff4dc',8); line([36,54,36,72],4,INK); line([56,62,55,78],4,INK); g.restore(); }
function draw(){
  zones=[]; g.setTransform(scale,0,0,scale,0,0); paint(); g.setTransform(scale,0,0,scale,0,0); icons(); if(S.paused) pauseScreen();
}
function paint(){
  if(S.mode==='end'){ drawEnd(); return; }
  if(S.mode==='menu'){ drawMenu(); return; }
  if(S.mode==='bonus'||S.mode==='bonusend'){ drawBonus(); return; }
  const sh=S.shake*S.shake*20; g.translate(rnd(-sh,sh),rnd(-sh,sh)); if(S.slow>0){ const z=1+.07*Math.sin(Math.min(1,S.slow/CFG.slowMo)*Math.PI); g.translate(360,floorY()-160); g.scale(z,z); g.translate(-360,160-floorY()); } { const q=S.mode==='win'?1:S.work/CFG.goal; if(scene===2) skyAt(lerp(.8,1.0,q)*(S.mode==='win'?0:1)+(S.mode==='win'?.06:0),floorY()); if(scene===3) skyAt(lerp(.4,.72,q),floorY()); } g.drawImage(wall,-10,-10,W+20,H+20);
  const p=S.work/CFG.goal, age=S.mode==='title'?0:S.age, fy=floorY(); if(S.mode==='title') S.pose='idle'; if(age===4) drawArt(S.mode==='win'?1:p);
  if(S.mode==='win'&&age===0) flame(360,fy+40,120+S.burst*130,260+S.burst*330);
  if(age>0){ limb([62,fy+112,182,fy+122],18,'#6b3f1f'); limb([70,fy+124,174,fy+108],16,'#7a4a24'); flame(122,fy+108,40,112,5); }
  drawTribe(); drawFoe(false); drawMan(age); drawInvention(age,p); g.drawImage(grain,-10,-10,W+20,H+20);
  // darkness closes in; fire (and progress) pushes it back
  const fl=Math.sin(S.t*11)*7+Math.sin(S.t*23)*5, open=[340,520,620,860,760][age], R=S.mode==='win'?lerp(open+120,2100,S.burst):S.mode==='title'?470:lerp(open,open+190,p)+fl, dark=[.96,.92,.84,.7,.8][age];
  const d=g.createRadialGradient(360,fy-120,R*.25,360,fy-120,R); d.addColorStop(0,'rgba(12,6,4,0)'); d.addColorStop(.6,`rgba(12,6,4,${dark*.55})`); d.addColorStop(1,`rgba(12,6,4,${dark})`); g.fillStyle=d; g.fillRect(-40,-40,W+80,H+80);
  g.globalCompositeOperation='lighter'; const wg=g.createRadialGradient(360,fy+20,0,360,fy+20,R*.75); wg.addColorStop(0,`rgba(255,110,30,${.06+p*.2})`); wg.addColorStop(1,'rgba(255,90,20,0)'); g.fillStyle=wg; g.fillRect(-40,-40,W+80,H+80);
  if(S.flash>0){ const q=g.createRadialGradient(360,fy-120,0,360,fy-120,720); q.addColorStop(0,`rgba(255,150,50,${Math.min(1,S.flash)*.7})`); q.addColorStop(1,'rgba(255,90,20,0)'); g.fillStyle=q; g.fillRect(-40,-40,W+80,H+80); } g.globalCompositeOperation='source-over';
  drawFoe(true);
  floaters();
  g.setTransform(scale,0,0,scale,0,0);           // signs and words stay steady while the world shakes
  const low=H-H*.1, A=AGES[age];
  if(S.mode==='title'){
    text('UGH!',360,H*.17,190,EMBER); text('EVOLVE!',360,H*.17+150,112,BONE); text('5 inventions. 10 seconds each.',360,low-142,40,BONE); button('START',low-52,58); button('MORE GAMES',low+62,32,()=>goTo('menu'),'#8f8374');
  } else if(S.mode==='play'){
    hud(); const danger=foe.st==='growl'||foe.st==='leap';
    if(!S.begun&&S.elapsed>0) text('HOLD TO GO ON',360,low,76,EMBER);
    else if(!S.begun&&S.run==='endless'){ text('ENDLESS',360,fy-440,84,EMBER); text('How many years can you last?',360,low-66,42,BONE); text('Each 1,000 years heals a bite.',360,low-14,38,'#ffe27a'); text('HOLD',360,low+66,78,EMBER); }
    else if(!S.begun&&age===0&&S.run!=='endless'){ text('INVENT FIRE',360,fy-440,70,EMBER); text('HOLD',360,low+10,120,EMBER); finger(596,low-90,Math.sin(S.t*5)>-.3); }
    else if(!S.begun){ text('INVENT '+(age===3||age===2||age===1?'THE ':'')+A.make,360,fy-440,70,EMBER); text(A.hint[0],360,low-66,42,BONE); text(A.hint[1],360,low-14,42,BONE); text('HOLD',360,low+66,78,EMBER); }
    else if(teaching()){ const go=foe.st==='leap', done=foe.st==='gone'; if(!done){ text(go?'LET GO!':danger?'WAIT...':'KEEP HOLDING',360,low+(go?Math.sin(S.t*16)*6:0),go?116:78,go?'#ff5a3c':danger?'#ffe27a':EMBER); finger(596,low-150,go?Math.sin(S.t*9)>0:S.holding); } }
    else if(foe.n<(age?1:2)&&foe.st==='leap'&&S.holding) text('LET GO!',360,low,100,'#ff5a3c');
    else if(foe.st==='fake'&&age===1&&foe.n<4&&S.holding) text('BLUFFING! KEEP HOLDING',360,low,60,'#ffe27a');
    else if(S.freeT>.5&&!danger&&!S.holding) text('HOLD',360,low,100,EMBER);
  } else if(S.mode==='win'){
    hud(); if(S.over>.45){ text(A.make+'!',360,low-168,120,EMBER); if(S.run==='story') mural(Math.max(212,H*.158)+240,age+1,(S.over-.6)*1.4); text(S.run==='single'?'You did it!':'1,000 YEARS LATER...',360,low-88,48,BONE); }
    if(S.over>.9){ text(`${S.elapsed.toFixed(2)}s     Perfect ${S.perfects}     Bites ${S.bites}`,360,low-30,34,BONE); button(S.run==='single'?'PLAY AGAIN':age===4?'SEE THE FUTURE':BONUS_AFTER[age]==='fish'?'GO FISHING':BONUS_AFTER[age]==='ride'?'RIDE A DINOSAUR':'NEXT AGE',low+62,46); }
  } else {
    hud(); text('EATEN!',360,low-160,120,'#ff5a3c'); if(S.run==='endless'){ if(S.over>.5){ text(`You lasted ${years().toLocaleString('en')} years`,360,low-78,46,BONE); text(S.newBest?'NEW BEST!':`Best ${BEST.years.toLocaleString('en')} years`,360,low-26,38,'#ffe27a'); } if(S.over>.8) button('PLAY AGAIN',low+66,48); return; } if(S.over>.5) text(S.why,360,low-78,48,BONE); if(S.over>.8){ text(`${NAMES[S.eater]} got you ${(CFG.goal-S.work).toFixed(2)}s before ${A.make}`,360,low-26,34,'#ffe27a'); button('TRY AGAIN',low+66,48); }
  }
}
/* the ending: he made it into a museum, and people still hold things in their hands */
function drawEnd(){
  g.fillStyle='#e9e2d3'; g.fillRect(0,0,W,H); g.fillStyle='#cfc4ae'; g.fillRect(0,H*.8,W,H); g.fillStyle='#b5a88e'; g.fillRect(0,H*.8,W,10);
  const sp=g.createRadialGradient(360,H*.36,60,360,H*.36,620); sp.addColorStop(0,'rgba(255,246,214,.95)'); sp.addColorStop(1,'rgba(120,100,80,.38)'); g.fillStyle=sp; g.fillRect(0,0,W,H*.8);
  const fx=70,fw=580,fh=Math.min(470,H*.34),yy=H*.19; g.fillStyle='rgba(40,25,15,.25)'; g.fillRect(fx+4,yy+16,fw+14,fh+14); shape(`M${fx-22},${yy-22}L${fx+fw+22},${yy-22}L${fx+fw+22},${yy+fh+22}L${fx-22},${yy+fh+22}Z`,'#8a5a24',7);
  g.save(); g.beginPath(); g.rect(fx,yy,fw,fh); g.clip(); g.drawImage(wall,0,floorY()-fh-120,W,fh+60,fx,yy,fw,fh); for(let i=0;i<4;i++) entry(i,fx+82+i*140,yy+92,.72); trophy('man',fx+290,yy+fh-104,.95,RED); for(let i=0;i<S.friends;i++) trophy('man',fx+[180,400,476][i],yy+fh-82,.66,'#5c2413'); hand(fx+76,yy+fh-84,.95,-.2,RED); mono='#5c2413'; fish(fx+92,yy+fh-160,.5,1,false); mono=null; g.drawImage(grain,0,0); g.restore();
  text('5,000 YEARS LATER...',360,H*.075+54,46,'#4a2816','center',false);
  const rank=S.allBites===0&&S.wise>=11?'GENIUS':S.allBites===0?'VERY WISE':S.allBites<4?'QUITE CLEVER':'BRAVE, AT LEAST', py=yy+fh+66;
  g.fillStyle='#fffaf0'; g.fillRect(140,py-18,440,150); g.strokeStyle='#b5a88e'; g.lineWidth=3; g.strokeRect(140,py-18,440,150); text('Unknown artist: '+rank,360,py+14,32,'#4a2816','center',false,410); text(`Changed the world in ${S.total.toFixed(1)}s`+(S.newBest?'  NEW BEST':S.best?`  (best ${S.best.toFixed(1)}s)`:''),360,py+56,27,'#4a2816','center',false,410); text(`Perfect ${S.allPerfects}   Bites ${S.allBites}   Best combo x${S.combo}`,360,py+98,25,'#a5371a','center',false,410);
  // visitors, all holding phones
  [[110,1.05,'#33455c'],[300,.95,'#6b3f4a'],[470,1.1,'#3f5a48'],[640,.98,'#5a4a2f']].forEach(([x,s,c],i)=>{ g.save(); g.translate(x,H*.915+Math.sin(S.t*1.6+i*2)*3); g.scale(s,s); shape('M-52,120C-56,20-40,-6 0,-6C40,-6 56,20 52,120Z',c); oval(0,-46,33,36,['#3b2114','#c08a3e','#1f120b','#8a4a2a'][i]); limb([40,40,66,10,54,-34],16,c); shape('M38,-92L74,-92L74,-34L38,-34Z','#22252b',6); shape('M44,-86L68,-86L68,-42L44,-42Z','#bfe3ff',0); g.restore(); });
  if(S.over>1.5) { const by=Math.max(py+180,H*.752); button('PLAY AGAIN',by,36,()=>goTo('title'),'#d9702a',196,310); button('MORE GAMES',by,36,()=>goTo('menu'),'#8f8374',524,310); };
}
