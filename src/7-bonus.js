/* ============ 9b. BONUS ROUNDS: 10 seconds each, same one-thumb control, impossible to lose ============ */
let B={};
const waterY=()=>H*.555, DEEP=()=>H*.93-waterY();
function startBonus(kind){
  Object.assign(S,{ mode:'bonus', bonus:kind, elapsed:0, holding:false, holdT:0, freeT:9, begun:false, over:0, burst:0, pose:kind==='fish'?'fish':'idle', poseT:0, shake:0, flash:0, stop:0, beat:0 });
  S.paused=false; foe=null; bits=[]; words=[]; flyers=[]; savior=null; B={ food:S.food, foodAll:S.foodAll, friends:S.friends, got:0, fish:[], next:0, depth:0, shot:-1, shotDepth:0, x:0, v:0, y:0, vy:0, things:[], far:760, last:0, hurt:0, foot:0 };
  if(kind==='fish') for(let i=0;i<6;i++) addFish(rnd(60,660)); 
}
function addFish(x){ const gold=Math.random()<.13, dir=Math.random()<.5?-1:1; B.fish.push({ x:x??(dir>0?-70:W+70), d:rnd(.14,.94), dir, gold, v:gold?rnd(230,300):rnd(90,190), s:gold?.78:rnd(.85,1.2), p:rnd(0,6) }); }
const AIMX=441;
function bonusRelease(){
  if(S.bonus==='fish'){ if(B.shot<0){ B.shot=0; B.shotDepth=B.depth; } }
  else if(B.y>=0){ B.vy=-1180; B.y=-1; sfx.jump(); }
}
function bonusStep(dt){
  if(!S.begun) return; S.elapsed+=dt; if(S.holding) S.holdT+=dt; else S.freeT+=dt;
  S.beat-=dt; if(S.beat<=0){ S.beat+=lerp(.36,.25,S.elapsed/10); sfx.beat(S.beatN++,S.age+1); }
  if(S.bonus==='fish') fishStep(dt); else rideStep(dt);
  if(S.elapsed>=10){ S.elapsed=10; S.mode='bonusend'; S.over=0; S.burst=0; S.holding=false; S.pose='cheer'; S.poseT=0; sfx.win(S.age); if(S.run!=='story') record(S.bonus,B.got); }
}
function fishStep(dt){
  S.pose='fish'; if(S.holding&&B.shot<0){ const k=(S.holdT*.85)%2; B.depth=k<1?k:2-k; }
  B.next-=dt; if(B.next<=0){ B.next=rnd(.3,.6); addFish(); }
  for(const f of B.fish){ f.x+=f.dir*f.v*dt; f.p+=dt*9; } B.fish=B.fish.filter(f=>f.x>-120&&f.x<W+120&&!f.dead);
  if(B.shot>=0){ const was=B.shot; B.shot+=dt; if(was<.1&&B.shot>=.1){ const y=waterY()+B.shotDepth*DEEP(); let n=0; sfx.splash(); spray(AIMX,waterY(),10,'#d8f2f0',320);
      for(const f of B.fish){ const fy=waterY()+f.d*DEEP(); if(Math.abs(f.x-AIMX)<62*f.s+16&&Math.abs(fy-y)<54){ f.dead=true; n+=f.gold?3:1; eat(f.gold?'gold':'fish',f.x,fy,f.gold?3:1); if(f.gold) say('GOLD! +3',360,waterY()+60,72,'#ffe27a'); } }
      B.got+=n; if(n){ S.shake=.3; } else say('MISS',AIMX+100,y,42,BONE,.5); }
    if(B.shot>.34){ B.shot=-1; B.depth=0; S.holdT=0; } }
}
function rideStep(dt){
  const want=B.hurt>0?170:(S.holding||B.y<0)?640:360; B.v+=(want-B.v)*Math.min(1,dt*6); B.x+=B.v*dt; B.hurt=Math.max(0,B.hurt-dt);
  if(B.y<0||B.vy<0){ B.vy+=(S.holding?4700:2900)*dt; B.y+=B.vy*dt; if(B.y>=0){ B.y=0; B.vy=0; S.shake=.2; sfx.step(); spray(DX,floorY()+20,6,'#c99a62',220); } }
  B.foot-=B.v*dt; if(B.foot<=0){ B.foot=130; if(B.y>=0) sfx.step(); }
  while(B.far<B.x+W+300){ const rock=B.last!==1||Math.random()<.45; B.last=rock?1:0; if(rock){ B.things.push({k:'rock',x:B.far,s:rnd(.8,1.1)}); if(Math.random()<.65) B.things.push({k:'ham',x:B.far+6,y:-330}); } else B.things.push({k:'ham',x:B.far,y:-90}); B.far+=rnd(430,560); }
  for(const o of B.things){ const x=o.x-B.x; if(o.dead) continue; if(o.k==='ham'){ if(Math.abs(x-DX-30)<105&&Math.abs(o.y-(B.y-140))<175){ o.dead=true; B.got++; eat('ham',x,floorY()+o.y); } } else if(Math.abs(x-DX)<62*o.s&&B.y>-74*o.s&&B.hurt<=0){ o.hit=true; B.hurt=.75; S.shake=.8; S.stop=.06; sfx.bite(); say('OUCH!',360,floorY()-470,80,'#ff5a3c'); } }
  B.things=B.things.filter(o=>!o.dead&&o.x-B.x>-200);
}
const DX=270;
function drawDino(age){
  const y=floorY()+26+B.y, air=B.y<0, r=B.x*.021, c='#3f8f86', d='#2f6d68', hop=air?0:Math.abs(Math.sin(r))*9; oval(DX,floorY()+36,150*(1+B.y/900),17,'rgba(10,5,3,.35)',0);
  g.save(); g.translate(DX,y-hop); g.rotate(air?clamp(B.vy/6000,-.16,.16):B.hurt>0?Math.sin(S.t*40)*.05:0); if(S.holding&&!air) g.scale(1.03,.97);
  const leg=(o,col)=>{ const a=air?(o?.9:-.5):Math.sin(r+(o?3.14:0)), l=air?18:Math.max(0,Math.cos(r+(o?3.14:0)))*34, fx=a*74; limb([-6,-104,30+a*46,-62-l*.4,fx,-14-l],44,col); limb([fx-4,-10-l,fx+34,-10-l],22,col); };
  leg(1,d); const sw=Math.sin(r*2)*12; shape(`M-60,-176C-140,-176-220,${-150+sw}-292,${-96+sw*2}C-214,${-106+sw}-150,-92-70,-80Z`,c); for(let i=0;i<5;i++) shape(`M${-226+i*40},${-140-i*8+sw*(1-i/5)}L${-212+i*40},${-176-i*9+sw*(1-i/5)}L${-190+i*40},${-148-i*8+sw*(1-i/5)}Z`,EMBER,6);
  shape('M168,-262L258,-270L246,-240C214,-226 184,-230 150,-240Z',d); 
  shape('M-88,-172C-50,-204 30,-204 66,-196C96,-250 92,-318 122,-338C160,-362 236,-352 268,-318C280,-300 276,-284 268,-276C236,-266 196,-262 172,-256C164,-216 140,-140 92,-104C40,-62-60,-68-92,-106C-106,-128-104,-156-88,-172Z',c);
  shape('M156,-250C146,-196 122,-136 78,-104C40,-80-10,-80-40,-88C20,-112 74,-160 96,-226C112,-250 138,-256 156,-250Z','#e9d8a6',0); for(let i=0;i<4;i++) shape(`M${184+i*20},-263L${191+i*20},-248L${199+i*20},-266Z`,'#fff4dc',4);
  oval(196,-318,19,20,'#fffaf0',6); oval(202,-316,8,9,INK,0); line([172,-346,196,-350,216,-338],8,d); oval(256,-310,4,4,INK,0); limb([104,-176,138,-168,132,-142],15,c); leg(0,c);
  // the rider
  g.save(); g.translate(-14,-196+(air?-10:Math.sin(r*2)*5)); g.scale(.6,.6); limb([34,-8,64,40,40,86],34,SKIN); oval(52,92,30,15,SKIN); shape('M-60,-120C-30,-138 30,-138 60,-120C76,-80 82,-30 78,10L-78,10C-82,-30-76,-80-60,-120Z',age<2?RED:'#7d5a48');
  if(air||S.mode==='bonusend'){ limb([-56,-100,-120,-140,-108,-220],30,SKIN); oval(-108,-220,20,19,SKIN,7); } else { limb([-50,-100,10,-50,92,-66],30,SKIN); } limb([56,-104,110,-70,150,-84],30,SKIN); oval(150,-84,20,19,SKIN,7); g.translate(0,-196); drawHead(age,B.hurt>0?'hurt':air||S.mode==='bonusend'?'cheer':'idle',.6); g.restore(); g.restore();
}
function drawBonus(){
  const h=S.elapsed/10, sh=S.shake*S.shake*20; g.translate(rnd(-sh,sh),rnd(-sh,sh)); const age=S.age;
  if(S.bonus==='fish'){
    const w=waterY(); skyAt(lerp(.1,.74,h),w); shape(`M-20,${w}L60,${w-120}L170,${w-40}L300,${w-170}L430,${w-50}L570,${w-140}L740,${w-30}L740,${w+10}L-20,${w+10}Z`,mixDark('#4d7a78',h),0);
    const q=g.createLinearGradient(0,w,0,H); q.addColorStop(0,mix('#4fb3bd','#3a4a80',clamp(h*1.4-.5,0,1))); q.addColorStop(1,mix('#12455a','#101a3a',clamp(h*1.4-.5,0,1))); g.fillStyle=q; g.fillRect(-20,w,W+40,H-w+20);
    g.globalAlpha=.16; for(let i=0;i<5;i++) shape(`M${80+i*140+Math.sin(S.t*.6+i)*20},${w}L${140+i*140+Math.sin(S.t*.6+i)*20},${w}L${60+i*140},${H}L${-60+i*140},${H}Z`,'#e6fbff',0); g.globalAlpha=1;
    for(let i=0;i<7;i++){ const x=30+i*112; line([x,H+10,x+Math.sin(S.t*1.4+i)*20,H-60-(i%3)*30,x+Math.sin(S.t*1.4+i+.7)*34,H-110-(i%3)*46],16,'#1d5a4c'); }
    g.globalAlpha=S.begun?1:.25; for(const f of B.fish) fish(f.x,w+f.d*DEEP(),f.s,f.dir,f.gold,Math.sin(f.p)*9); g.globalAlpha=1;
    if(S.mode==='bonus'){ const y=w+(B.shot>=0?B.shotDepth:B.depth)*DEEP(); if(S.holding&&B.shot<0){ g.setLineDash([4,18]); line([AIMX,w,AIMX,y],6,'rgba(255,240,210,.8)'); g.setLineDash([]); } g.lineWidth=8; g.strokeStyle=INK; g.beginPath(); g.arc(AIMX,y,40,0,7); g.stroke(); g.lineWidth=5; g.strokeStyle=S.holding?EMBER:BONE; g.stroke();
      if(B.shot>=0){ const k=clamp(B.shot/.1,0,1); drawTool('spear',AIMX,lerp(w-160,y-150,k),Math.PI/2,0); } }
    g.fillStyle='#e8f7f4'; for(let i=0;i<13;i++) oval(i*62+Math.sin(S.t*2+i)*10,w+Math.sin(S.t*2.4+i*1.3)*4,36,5,'rgba(232,247,244,.7)',0);
    g.save(); g.translate(0,w-floorY()-44+Math.sin(S.t*2)*4); for(let i=0;i<4;i++) limb([226,floorY()+44+i*3-(i%2)*6,494,floorY()+44+i*3-(i%2)*6],20,i%2?'#8a5a2e':'#6b3f1f'); g.translate(360,floorY()); g.scale(.72,.72); g.translate(-360,-floorY()); drawMan(age); g.restore();
  } else {
    const fy=floorY(); skyAt(lerp(.04,.95,h),fy);
    const hills=(k,base,amp,col,step)=>{ const o=B.x*k; let d=`M-20,${fy+20}`; for(let x=-20;x<=W+40;x+=step) d+=`L${x},${fy-base-amp*(Math.sin((x+o)*.008)+Math.sin((x+o)*.0171+2)*.6)}`; shape(d+`L${W+40},${fy+20}Z`,col,0); };
    const vx=620-(B.x*.05)%900; shape(`M${vx-190},${fy}L${vx-46},${fy-330}L${vx-8},${fy-318}L${vx+30},${fy-334}L${vx+190},${fy}Z`,mixDark('#7a5560',h),0); shape(`M${vx-46},${fy-330}L${vx-8},${fy-318}L${vx+30},${fy-334}L${vx+16},${fy-286}L${vx-6},${fy-260}L${vx-26},${fy-296}Z`,'#ff7a2b',0);
    hills(.12,90,44,mixDark('#6f9a62',h),30); hills(.3,34,26,mixDark('#4c7a4a',h),30);
    for(let i=0;i<4;i++){ const x=((i*330-B.x*.55)%1320+1320)%1320-160; line([x,fy+10,x+16,fy-110,x-6,fy-210],20,mixDark('#6b4a2a',h)); for(const [a,b] of [[-96,-14],[-70,-64],[0,-84],[66,-60],[92,-8]]) line([x-6,fy-210,x-6+a*.6,fy-226+b,x-6+a,fy-190+b],15,mixDark('#3a7a3f',h)); }
    g.fillStyle=mixDark('#b98248',h); g.fillRect(-20,fy,W+40,H); g.fillStyle=mixDark('#8d5f33',h); g.fillRect(-20,fy+74,W+40,H); for(let i=0;i<16;i++){ const x=((i*97-B.x)%(W+160)+W+160)%(W+160)-80; oval(x,fy+30+(i*53)%240,10+(i*7)%16,5,mixDark('#6e4826',h),0); }
    for(const o of B.things){ const x=o.x-B.x; if(o.k==='rock'){ shape(`M${x-58*o.s},${fy+34}L${x-46*o.s},${fy-26*o.s}L${x-8*o.s},${fy-64*o.s}L${x+34*o.s},${fy-40*o.s}L${x+58*o.s},${fy+34}Z`,'#8f8374'); line([x-30*o.s,fy-22*o.s,x-6*o.s,fy-46*o.s],6,'#bdb2a0'); } else ham(x,fy+o.y+Math.sin(S.t*5+o.x)*8,1.05); }
    drawDino(age);
  }
  g.drawImage(grain,-10,-10,W+20,H+20); floaters(); const low=H-H*.1;
  if(S.mode==='bonus'){ hud(S.elapsed,'GOT '+B.got); if(!S.begun&&S.elapsed>0) text('HOLD TO GO ON',360,low-10,70,EMBER); else if(!S.begun){ const f=S.bonus==='fish'; const y=f?waterY()+112:low-142; text(f?'FISHING!':'DINO RIDE!',360,y,92,EMBER); text(f?'HOLD to aim deeper. LET GO to throw.':'HOLD to run. LET GO to jump.',360,y+76,38,BONE); text(S.run==='story'?'5 food = 1 friend. Friends block bites.':'Get as much food as you can!',360,y+124,34,'#ffe27a'); text('HOLD',S.run==='story'?250:360,y+204,84,EMBER); if(S.run==='story') button('SKIP',y+204,32,()=>startAge(S.age+1),'#8f8374',566,190); }
    else if(S.elapsed<4&&!S.holding&&S.freeT>.6) text('HOLD',360,low,96,EMBER); }
  else { hud(10,'GOT '+B.got); if(S.over>.3){ slab(360,low-92,560,150,'#8f8374'); text(S.bonus==='fish'?(B.got>7?'BIG FISH FEAST!':B.got>3?'TASTY!':'SMALL SNACK'):(B.got>7?'DINO CHAMPION!':B.got>3?'WHAT A RIDE!':'BUMPY RIDE'),360,low-122,56,BONE,'center',true,500); text(S.run==='story'?`${B.got} food     Tribe: ${S.friends}`:`${B.got} food     `+(S.newBest?'NEW BEST!':'Best '+BEST[S.bonus]),360,low-62,38,'#ffe27a'); } if(S.over>.9) button(S.run==='story'?'NEXT AGE':'PLAY AGAIN',low+58,50); }
}
const mixDark=(c,h)=>mix(c,'#1a1e3c',clamp((h-.55)*1.5,0,.62));
