'use strict';
/* ============ 1. TUNING: change these to change how the game feels ============ */
const CFG = { goal:10, windup:.12, slipGrace:.7, slipRate:.5, biteLoss:2, perfectGain:1, bites:3, stun:.6, perfectWindow:.45, foodPerFriend:5, hamsPerAge:3, slowMo:.38, maxFriends:3 };

/* One entry per age. Every age keeps the same control and adds ONE new danger. */
const AGES = [
  { make:'FIRE',  beasts:['wolf'],     pace:1,   tool:'bone',  shout:'UGH!',       hint:['HOLD to make fire.','LET GO when a beast leaps!'] },
  { make:'SPEAR', beasts:['cat'],      pace:.95, tool:'torch', shout:'BAD CAT!',   hint:['Big cats bluff!','Sleepy and purring: fake.  ! : real.'] },
  { make:'BOW',   beasts:['bat'],      pace:.95, tool:'spear', shout:'SHOO!',      hint:['Bats swoop in pairs.','Let go, and stay let go!'] },
  { make:'WHEEL', beasts:['mammoth'],  pace:.9,  tool:'bow',   shout:'GO HOME!',   hint:['Mammoths charge slowly.','Wait... wait... NOW let go!'] },
  { make:'ART',   beasts:['wolf','cat','bat','mammoth'], pace:.85, tool:'wheel', shout:'HOW RUDE!', hint:['Everyone hates your painting.','All the beasts are coming!'] }
];
const NAMES = { wolf:'WOLF', cat:'SABRE-TOOTH', bat:'BAT', mammoth:'MAMMOTH' };
const LEAP = { wolf:[.48,.38], cat:[.46,.36], bat:[.5,.42], mammoth:[.95,.8] };
const WARN = { wolf:[.62,.42], cat:[.6,.42], bat:[.6,.45], mammoth:[.8,.6] };

/* The tribe: food brings friends, and each friend blocks one bite. */
const TRIBE = [ {name:'OGG',hair:'#8a3f1c',skin:'#a9693c',suit:'#4d6b57',beard:true}, {name:'UNA',hair:'#1f1512',skin:'#8f5630',suit:'#c98b2e',beard:false}, {name:'BOB',hair:'#c9953f',skin:'#dba274',suit:'#7d4a63',beard:true} ];
/* After these ages comes a 10-second bonus round. */
const BONUS_AFTER = { 1:'fish', 2:'ride' };

const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];

/* ============ 2. GAME STATE ============ */
const S = { mode:'title', age:0, t:0, work:0, elapsed:0, bites:0, perfects:0, holding:false, holdT:0, freeT:9, lastHold:0, stun:0, begun:false,
  beat:0, beatN:0, rub:0, hit:0, shake:0, flash:0, stop:0, over:0, pose:'idle', poseT:0, burst:0, why:'', eater:'wolf',
  total:0, allPerfects:0, allBites:0, best:null, newBest:false, streak:0, food:0, foodAll:0, friends:0, bonus:'', run:'story', level:0, combo:0, wise:0, slow:0, cheer:0, paused:false };
/* best scores, kept in this browser only */
const BEST={}; for(const k of ['fish','ride','years']){ BEST[k]=0; try{ BEST[k]=parseInt(localStorage.getItem('ugh-best-'+k))||0; }catch(e){} }
function record(k,v){ S.newBest=v>BEST[k]; if(S.newBest){ BEST[k]=v; try{ localStorage.setItem('ugh-best-'+k,v); }catch(e){} } }
let foe=null, bits=[], words=[], flyers=[], savior=null;
try{ const b=parseFloat(localStorage.getItem('ugh-best-total')); if(b>0) S.best=b; }catch(e){}

/* ---- modes ---- */
function fresh(run){ S.run=run; S.total=0; S.allPerfects=0; S.allBites=0; S.food=0; S.foodAll=0; S.friends=0; S.level=0; S.combo=0; S.wise=0; S.streak=0; S.newBest=false; S.paused=false; }
function playMode(run,age=0){ fresh(run); if(run==='fish'||run==='ride'){ S.age=run==='fish'?1:2; startBonus(run); } else startAge(age); }
function goTo(mode){ S.mode=mode; S.paused=false; S.holding=false; S.over=0; S.shake=0; S.flash=0; S.t=0; S.pose='idle'; foe=null; bits=[]; words=[]; flyers=[]; savior=null; setScene(0); }
function pauseGame(){ if((S.mode==='play'||S.mode==='bonus')&&!S.paused){ release(); S.paused=true; } }
function resumeGame(){ S.paused=false; S.holding=false; S.freeT=9; S.begun=false; }        // waits for your thumb, so it is never unfair
function restart(){ S.paused=false; if(S.mode==='bonus'&&S.run==='story'){ S.food=B.food; S.foodAll=B.foodAll; S.friends=B.friends; startBonus(S.bonus); } else if(S.run==='story'){ startAge(S.age); } else playMode(S.run,S.run==='endless'?0:S.age); }
const years=()=>S.level*1000+Math.floor(S.work*100);
/* endless: beasts arrive one kind at a time, and everything speeds up every 1,000 years */
const beastsNow=()=>S.run==='endless'?['wolf','cat','bat','mammoth'].slice(0,S.level+1):AGES[S.age].beasts;
const paceNow=()=>S.run==='endless'?Math.max(.45,1-S.level*.06):AGES[S.age].pace;
const heat=()=>S.run==='endless'?clamp(S.level*.1+S.work/CFG.goal*.5,0,1):S.work/CFG.goal;
function levelUp(){
  S.level++; S.age=S.level%5; S.work=0; S.perfects=0; S.bites=Math.max(0,S.bites-1); S.flash=1; S.shake=.7; S.stop=.08; sfx.win(S.age); spray(360,floorY(),50,'#ffb35a',900); setScene(S.age);
  say((S.level*1000).toLocaleString('en')+' YEARS!',360,floorY()-440,80,'#ffe27a',1.3);
}
function newGame(){ S.run='story'; S.total=0; S.allPerfects=0; S.allBites=0; S.food=0; S.foodAll=0; S.friends=0; S.combo=0; S.wise=0; S.streak=0; S.newBest=false; startAge(0); }
function startAge(n){
  Object.assign(S,{ mode:'play', age:n, work:0, elapsed:0, bites:0, perfects:0, holding:false, holdT:0, freeT:9, lastHold:0, stun:0, begun:false,
    beat:0, over:0, pose:'idle', poseT:0, burst:0, shake:0, flash:0, stop:0, slow:0, cheer:0, paused:false });
  bits=[]; words=[]; flyers=[]; savior=null; foe={ n:0, kind:S.run==='endless'?'wolf':AGES[n].beasts[0], side:Math.random()<.5?-1:1, st:'wait', t:0, dur:1, how:'', pair:0 };
  if(typeof setScene==='function') setScene(n);
}
function setFoe(st,dur){ foe.st=st; foe.t=0; foe.dur=dur; }
/* Age 5 follows a fixed order, like a drum rhythm, so it can be learned: [beast, side, bluff?] */
const FINALE=[['wolf',1],['wolf',-1],['bat',1],['cat',-1,true],['cat',1],['mammoth',-1],['bat',-1],['cat',1,true],['mammoth',1]];
const finale=()=>S.age===4&&S.run!=='endless';
const teaching=()=>S.age===0&&foe&&foe.n===0&&S.run!=='endless';      // the very first wolf is a lesson
function nextFoe(){
  if(finale()){ foe.n++; foe.pair=0; const [k,sd]=FINALE[foe.n%FINALE.length]; foe.kind=k; foe.side=sd; setFoe('wait',.42); return; }
  const A={beasts:beastsNow(),pace:paceNow()}, p=heat(); foe.n++; foe.pair=0;
  let k=pick(A.beasts); if(A.beasts.length>1) while(k===foe.kind) k=pick(A.beasts); foe.kind=k;
  foe.side=Math.random()<.35?foe.side:-foe.side; setFoe('wait', rnd(.35,.95)*lerp(1,.55,p)*A.pace);
}
function say(txt,x,y,size,col,life=.8,splat=false){ words.push({txt,x,y,size,col,t:0,life,splat,rot:splat?rnd(-.05,.05):rnd(-.08,.08)}); }
const buzz=ms=>{ try{ if(!muted&&navigator.vibrate) navigator.vibrate(ms); }catch(e){} };      // Android only; iPhones do not allow it
function spray(x,y,n,col,pow){ for(let i=0;i<n;i++){ const a=rnd(0,6.28),v=rnd(.3,1)*pow; bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-pow*.4,t:0,life:rnd(.3,.8),r:rnd(3,9),col}); } }

/* food flies to the counter; every 5 pieces a friend joins the tribe */
function eat(kind,x,y,n=1){ for(let i=0;i<n;i++) flyers.push({kind,x:x+i*26,y,t:-i*.08}); }
function gotFood(){
  S.food++; S.foodAll++; sfx.food();
  if(S.food>=CFG.foodPerFriend){ if(S.friends<CFG.maxFriends){ S.food=0; const f=TRIBE[S.friends++]; say(f.name+' JOINS YOU!',360,floorY()-380,64,'#ffe27a',1.3); sfx.friend(); } else S.food=CFG.foodPerFriend; }
}
function press(){
  if(S.mode==='title'){ newGame(); return; }
  if(S.mode==='menu') return;
  if(S.mode==='win'){ if(S.over>.9){ if(S.run==='single') playMode('single',S.age); else if(BONUS_AFTER[S.age]) startBonus(BONUS_AFTER[S.age]); else if(S.age<AGES.length-1) startAge(S.age+1); else { S.mode='end'; S.over=0; setScene(5); sfx.end(); } } return; }
  if(S.mode==='bonusend'){ if(S.over>.9){ if(S.run==='story') startAge(S.age+1); else playMode(S.run); } return; }
  if(S.mode==='lose'){ if(S.over>.8){ if(S.run==='endless') playMode('endless'); else startAge(S.age); } return; }
  if(S.mode==='end'){ if(S.over>1.5) goTo('title'); return; }
  S.holding=true; S.holdT=0; S.begun=true;
}
function release(){ if((S.mode!=='play'&&S.mode!=='bonus')||!S.holding) return; S.holding=false; S.lastHold=S.holdT; S.freeT=0; if(S.mode==='bonus') bonusRelease(); }

/* ============ 3. RULES, run 120 times a second ============ */
function step(dt){
  S.t+=dt; S.cheer=Math.max(0,S.cheer-dt*.9); S.shake=Math.max(0,S.shake-dt*2.6); S.flash=Math.max(0,S.flash-dt*3); S.poseT+=dt;
  for(const b of bits){ b.t+=dt; b.x+=b.vx*dt; b.y+=b.vy*dt; b.vy+=900*dt; } bits=bits.filter(b=>b.t<b.life);
  for(const w of words) w.t+=dt; words=words.filter(w=>w.t<w.life);
  for(const f of flyers){ f.t+=dt; if(f.t>=.5&&!f.done){ f.done=true; gotFood(); } } flyers=flyers.filter(f=>!f.done);
  if(savior){ savior.t+=dt; if(savior.t>.9) savior=null; }
  if(S.mode==='bonus'){ bonusStep(dt); return; }
  if(S.mode==='win'||S.mode==='lose'||S.mode==='end'||S.mode==='bonusend'){ S.over+=dt; S.burst=Math.min(1,S.burst+dt*1.6); if(foe) foe.t+=dt; return; }
  if(S.mode!=='play'||!S.begun) return;

  const A={pace:paceNow()}, p=heat(); S.elapsed+=dt; S.stun=Math.max(0,S.stun-dt);
  if(S.holding){
    S.holdT+=dt;
    if(S.holdT>CFG.windup&&S.stun<=0){ S.work+=dt; S.hit+=dt*lerp(13,22,p); S.rub-=dt;
      if(S.rub<=0){ S.rub=S.age?lerp(.29,.18,p):lerp(.13,.08,p); sfx.work(S.age); if(Math.random()<.35+p*.6) spray(360,floorY()+24,1+Math.round(p*2),S.age===4?'#c23b1c':'#ffb35a',200); } }
    if(S.pose!=='bonk'||S.poseT>.22) S.pose='work';
  } else {
    S.freeT+=dt; if(S.freeT>CFG.slipGrace) S.work=Math.max(0,S.work-CFG.slipRate*dt);
    if(S.pose!=='bonk'||S.poseT>.35) S.pose='guard';
  }
  if(S.stun>0) S.pose='hurt';
  S.beat-=dt; if(S.beat<=0){ S.beat+=lerp(.56,.27,p); sfx.beat(S.beatN++,S.age); }

  const first=foe.n===0, k=foe.kind; foe.t+=dt;
  // lesson: time waits in mid-leap until the player lets go
  if(teaching()&&foe.st==='leap'&&S.holding&&foe.t>foe.dur*.62){ foe.t=foe.dur*.62; S.work-=dt; S.elapsed-=dt; }
  if(foe.t>=foe.dur) switch(foe.st){
    case 'wait':  setFoe('eyes', first?.9:finale()?.6:rnd(.35,1.2)*lerp(1,.6,p)*A.pace); break;
    case 'eyes':
      if(k==='cat'&&(finale()?FINALE[foe.n%FINALE.length][2]:foe.n===1||(!first&&Math.random()<.38))){ setFoe('fake',.8); sfx.purr(); break; }
      { const d=first?1:lerp(WARN[k][0],WARN[k][1],p)*A.pace; setFoe('growl',d); sfx.growl(d+.1,k); } break;
    case 'growl': { const d=first?LEAP[k][0]*1.2:lerp(LEAP[k][0],LEAP[k][1],p); setFoe('leap',teaching()?1:d); sfx.leap(k); } break;
    case 'leap':  land(); break;
    case 'fake':  foe.how='bored'; setFoe('gone',.45); break;
    default:
      if(k==='bat'&&foe.pair===0&&foe.how!=='bored'){ foe.pair=1; foe.side=-foe.side; setFoe('growl',.3); sfx.growl(.3,k); } else nextFoe();
  }
  if(k==='mammoth'&&foe.st==='leap') S.shake=Math.max(S.shake,.42*foe.t/foe.dur);
  if(S.mode==='play'&&S.work>=CFG.goal){ if(S.run==='endless') levelUp(); else win(); }
}
function land(){
  const cx=360, cy=floorY()-170;
  if(!S.holding&&S.stun<=0){
    const perfect=S.freeT<Math.min(foe.dur,CFG.perfectWindow)&&S.lastHold>.25;   // let go at the last moment
    S.pose='bonk'; S.poseT=0; foe.how='bonked'; setFoe('gone',foe.kind==='bat'&&!foe.pair?.18:.5);
    sfx.bonk(perfect); spray(cx+foe.side*120,cy-30,perfect?24:12,perfect?'#ffb35a':BONE,perfect?680:400);
    S.shake=perfect?.75:.4; S.stop=perfect?.11:.05;
    if(perfect){ S.perfects++; S.streak++; S.combo=Math.max(S.combo,S.streak); S.slow=CFG.slowMo; S.cheer=1; buzz(35); S.work=Math.min(CFG.goal,S.work+CFG.perfectGain); S.flash=.5; say((S.streak>1?'x'+S.streak+' ':'')+'PERFECT!',cx,floorY()-448,S.streak>1?82:90,'#ffe9c4',1.05,true); say(AGES[S.age].shout+'  +1s',cx,floorY()-362,46,'#ffe27a',1.05); sfx.cheer(Math.min(3,S.friends)+Math.min(3,S.streak-1)); if(S.perfects<=CFG.hamsPerAge) eat('ham',cx+foe.side*120,cy-60); }
    else { S.streak=0; say('BONK',cx+foe.side*150,cy-190,56,BONE); }
  } else if(S.friends>0){
    const f=TRIBE[--S.friends]; savior={who:S.friends,side:foe.side,t:0}; S.streak=0; foe.how='bonked'; setFoe('gone',.5); S.shake=.6; S.stop=.09; sfx.bonk(false); sfx.friend(); spray(cx+foe.side*120,cy-30,16,BONE,460); say(f.name+' SAVES YOU!',cx,floorY()-440,70,'#ffe27a',1.2);
  } else {
    S.bites++; S.streak=0; S.eater=foe.kind; S.why=S.holding?'You held on too long.':'You were still dizzy.'; S.work=Math.max(0,S.work-CFG.biteLoss); S.stun=CFG.stun; S.shake=1; S.stop=.09; S.pose='hurt'; S.poseT=0;
    foe.how='fed'; setFoe('gone',.6); sfx.bite(); buzz(90); spray(cx,cy,16,'#c23b1c',480); say(foe.kind==='mammoth'?'SQUASH! -2':'CHOMP! -2',cx,floorY()-440,76,'#ff5a3c',.95);
    if(S.bites>=CFG.bites){ S.mode='lose'; S.over=0; if(S.run==='endless') record('years',years()); S.burst=0; sfx.dead(); }
  }
}
function win(){
  S.work=CFG.goal; S.mode='win'; S.over=0; S.burst=0; S.shake=1; S.flash=1; S.stop=.16; S.pose='cheer'; S.poseT=0; foe.how='flee'; setFoe('gone',1);
  S.total+=S.elapsed; S.allPerfects+=S.perfects; S.wise+=Math.min(3,S.perfects); S.allBites+=S.bites; sfx.win(S.age); spray(360,floorY(),60,'#ffb35a',1000);
  if(S.run==='story'&&S.age===AGES.length-1&&(S.best===null||S.total<S.best)){ S.best=S.total; S.newBest=true; try{ localStorage.setItem('ugh-best-total',S.total.toFixed(2)); }catch(e){} }
}
