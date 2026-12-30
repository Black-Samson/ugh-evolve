/* ============ 10. FINGER, MOUSE AND SPACE BAR ============ */
let paused=false, last=performance.now(), acc=0; const DT=1/120;
const hasTouch='ontouchstart' in window;
const thumb={ down:false, x:0, y:0, since:0, touch:false };
function thumbDown(px,py,isTouch){
  unlock(); const r=cv.getBoundingClientRect(), x=(px-r.left)/r.width*W, y=(py-r.top)/r.height*H;
  Object.assign(thumb,{ down:true, x, y, since:performance.now(), touch:isTouch });
  const z=zones.slice().reverse().find(z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h);
  if(z){ sfx.tap(); z.fn(); return; }
  if(S.paused) return;
  if(S.holding) release();          // a new touch always wins, so the game can never get stuck
  press();
}
function thumbUp(){ unlock(); thumb.down=false; release(); }
/* Fingers use touch events, which iPhones deliver most reliably. Mouse and pen use pointer events. */
addEventListener('touchstart',e=>{ e.preventDefault(); if(e.touches.length===1||!thumb.down){ const t=e.changedTouches[0]; thumbDown(t.clientX,t.clientY,true); } },{passive:false});
addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
for(const t of ['touchend','touchcancel']) addEventListener(t,e=>{ if(e.cancelable) e.preventDefault(); if(e.touches.length===0) thumbUp(); },{passive:false});
const byFinger=e=>hasTouch&&e.pointerType==='touch';
addEventListener('pointerdown',e=>{ if(byFinger(e)) return; e.preventDefault(); thumbDown(e.clientX,e.clientY,e.pointerType==='touch'); });
for(const t of ['pointerup','pointercancel']) addEventListener(t,e=>{ if(!byFinger(e)) thumbUp(); });
addEventListener('contextmenu',e=>e.preventDefault()); addEventListener('selectstart',e=>e.preventDefault());
addEventListener('keydown',e=>{ if(e.code==='Space'){ e.preventDefault(); if(!e.repeat){ unlock(); if(S.paused) resumeGame(); else press(); } } if(e.code==='Escape'||e.code==='KeyP'){ if(S.paused) resumeGame(); else pauseGame(); } if(e.code==='KeyM') setMute(!muted); });
addEventListener('keyup',e=>{ if(e.code==='Space') release(); });
addEventListener('blur',()=>{ if(!thumb.touch) thumbUp(); });      // phones can send "blur" in the middle of a touch, so ignore it there
document.addEventListener('visibilitychange',()=>{ paused=document.hidden; if(paused){ pauseGame(); thumb.down=false; release(); } last=performance.now(); });
addEventListener('resize',resize);
/* if you keep your thumb down after pressing START, that counts as holding too */
function keepHolding(now){ if(thumb.down&&!S.holding&&!S.begun&&!S.paused&&(S.mode==='play'||S.mode==='bonus')&&now-thumb.since>420) press(); }
function thumbRing(){ if(!thumb.down||!thumb.touch||S.paused||!S.holding) return; const k=(S.t*1.6)%1; g.lineWidth=9; g.strokeStyle='rgba(255,226,122,.75)'; g.beginPath(); g.arc(thumb.x,thumb.y,74,0,7); g.stroke(); g.lineWidth=5; g.globalAlpha=1-k; g.beginPath(); g.arc(thumb.x,thumb.y,74+k*50,0,7); g.stroke(); g.globalAlpha=1; }

/* ============ 11. THE GAME LOOP ============ */
for(const k in sfx){ const f=sfx[k]; sfx[k]=(...a)=>{ try{ f(...a); }catch(e){} }; }      // a sound problem must never stop the game
function frame(now){
  requestAnimationFrame(frame);
  let dt=Math.min(.1,Math.max(0,(now-last)/1000)); last=now; if(paused) return; keepHolding(performance.now());
  if(S.paused) dt=0; if(S.stop>0){ const u=Math.min(S.stop,dt); S.stop-=u; dt-=u; } if(S.slow>0){ S.slow=Math.max(0,S.slow-dt); dt*=.28; }
  acc+=dt; while(acc>=DT){ step(DT); acc-=DT; if(S.stop>0){ acc=0; break; } } draw(); thumbRing();
}
resize(); requestAnimationFrame(frame);
if(location.hash==='#test') window.__ugh={S,CFG,AGES,step,startAge,press,release,draw,setFoe,foe:()=>foe,startBonus,B:()=>B,playMode,goTo,pauseGame,resumeGame,BEST,zones:()=>zones,DT,setPaused:v=>paused=v,setScene,thumb};
