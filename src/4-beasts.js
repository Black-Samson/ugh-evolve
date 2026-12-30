/* ============ 6. BEASTS: all face right, animated with a run phase "r" ============ */
function legs(xs,y,len,w,col,r,air){ xs.forEach((x,i)=>{ const a=air?(i<2?-46:46):Math.sin(r+i*1.9)*24; limb([x,y,x+a*.5,y+len*.55,x+a,y+len],w,col); }); }
const BEAST={
  wolf(r,mad,air){
    const f='#6d5a52', d='#53423c'; shape('M-92,-30C-128,-74-168,-66-196,-22C-160,-34-136,-4-96,-6Z',d); legs([-78,40],6,58,17,d,r+1,air);
    shape('M-104,-34C-60,-74 0,-66 50,-78C66,-30 58,8 30,18C-4,6-40,0-70,14C-108,16-118,-10-104,-34Z',f); legs([-94,24],6,60,19,f,r,air);
    if(mad) shape('M78,-46L140,-30L128,-12L70,-26Z',d); shape('M26,-72L36,-134L62,-102L80,-136L94,-94C116,-88 146,-72 156,-60L150,-42L96,-38C70,-22 38,-28 28,-46Z',f);
    shape('M34,-40C44,-12 40,6 22,14C52,10 74,-10 78,-30Z',BONE,0); oval(154,-58,9,8,INK,0); if(mad) for(let i=0;i<4;i++) shape(`M${98+i*13},-41L${104+i*13},-24L${110+i*13},-43Z`,BONE,0);
    return [[96,-76,11,8,.25]];
  },
  cat(r,mad,air){
    const f='#d08a3c', d='#a9672a'; limb([-104,-30,-150,-46,-160,-86],15,d); legs([-80,44],8,54,24,d,r+1,air);
    shape('M-112,-40C-66,-84 10,-74 62,-84C84,-34 74,14 36,24C-10,12-50,6-76,22C-116,22-128,-14-112,-40Z',f); legs([-96,28],8,56,27,f,r,air);
    if(!mono) for(const x of [-84,-56,-28,0]) line([x,-62,x+8,-44,x+2,-26],9,'#7a4218');
    if(mad){ oval(44,-108,21,10,d,OUT,.5); oval(74,-126,21,10,d,OUT,.6); } else { oval(62,-124,16,17,d); oval(112,-126,16,17,d); } oval(90,-82,52,47,f); if(mad) shape('M92,-52L146,-46L132,-16L88,-26Z','#5b1a10');
    shape('M100,-46L108,6L120,-46Z',BONE,6); shape('M126,-50L136,0L146,-54Z',BONE,6); oval(122,-66,31,22,'#ecc08a',6); shape('M126,-86L150,-84L139,-70Z',INK,0);
    return [[84,-96,11,9,.3],[118,-100,10,9,-.3]];
  },
  bat(r,mad){
    const u=Math.sin(r*1.6)*46, f='#4d3247', d='#73405a'; for(const s of [-1,1]){ g.save(); g.scale(s,1); shape(`M20,-10C70,${-70-u} 140,${-60-u} 178,${-14-u}C150,${-8-u*.6} 140,${8-u*.4} 132,${30-u*.3}C112,${10-u*.2} 92,14 80,40C62,16 40,20 20,34Z`,d); if(!mono) line([24,-4,90,-40-u*.8,168,-16-u],6,f); g.restore(); }
    oval(0,8,38,46,f); shape('M-34,-30L-42,-84L-6,-52Z',f); shape('M34,-30L42,-84L6,-52Z',f); oval(0,-28,40,34,f); shape('M-9,-18L9,-18L0,-6Z',d,0);
    oval(0,mad?4:0,mad?18:12,mad?13:4,'#5b1a10',0); shape('M-13,-4L-8,14L-3,-4Z',BONE,0); shape('M13,-4L8,14L3,-4Z',BONE,0); return [[-16,-34,10,9,.3],[16,-34,10,9,-.3]];
  },
  mammoth(r,mad){
    const f='#8a5230', d='#6b3c21'; legs([-150,28],0,84,50,d,r+1.4,false); limb([-206,-120,-244,-90,-232,-46],13,d);
    shape('M-214,-90C-214,-210-120,-236-30,-222C40,-250 120,-200 110,-90L96,-20L74,-44L52,-8L28,-38L4,-4L-22,-36L-50,-2L-78,-36L-106,0L-132,-34L-160,-2L-184,-36L-206,-20Z',f); legs([-112,72],0,86,54,f,r,false);
    limb(mad?[176,-150,262,-128,250,-226]:[172,-140,214,-60,176,-8],36,f);
    shape('M40,-190C36,-270 84,-306 122,-292C176,-296 208,-240 196,-170C190,-120 150,-96 112,-104C70,-104 42,-140 40,-190Z',f); shape('M70,-276C84,-330 150,-330 164,-280C140,-262 100,-260 70,-276Z',d);
    shape('M34,-214C-14,-226-30,-160 6,-116C36,-120 58,-150 60,-190Z',d); if(!mono) line([134,-118,236,-20,268,-136],30,INK); line([134,-118,236,-20,268,-136],20,BONE); return [[150,-204,12,10,.2]];
  }
};
function foeAt(){
  const y=floorY(), k=clamp(foe.t/foe.dur,0,1), sd=foe.side, kd=foe.kind, st=foe.st, big=kd==='mammoth', far=big?560:470, near=big?455:372, hitX=big?285:200, sky=kd==='bat';
  const base=sky?y-560:big?y+6:y-34; let o={x:0,y:base,a:0,r:S.t*7,air:false};
  if(st==='eyes'){ o.x=lerp(far,near,k); if(sky){ o.x=lerp(430,250,k); o.y+=Math.sin(S.t*4)*16; } }
  else if(st==='growl'){ o.x=(sky?250:near)+Math.sin(S.t*70)*4+(sky?0:k*18); o.r=S.t*9; }
  else if(st==='fake'){ o.x=near-Math.sin(k*3.14)*46; }
  else if(st==='leap'){ const e=k*k*.55+k*.45; if(sky){ o.x=lerp(250,120,e); o.y=lerp(base,y-250,e)+Math.sin(k*3.14)*70; o.r=S.t*16; } else if(big){ o.x=lerp(near+18,hitX,e); o.r=S.t*20; o.y-=Math.abs(Math.sin(S.t*20))*10; } else { o.x=lerp(near+18,hitX,e); o.y-=Math.sin(k*2.3)*190; o.a=lerp(-.35,.15,k); o.air=true; } }
  else if(foe.how==='bonked'){ o.x=lerp(hitX,820,k); o.y=(sky?y-250:base-150)-Math.sin(k*3.14)*240; o.a=-k*(big?4:9); o.air=true; }
  else { o.x=lerp(foe.how==='bored'?near:hitX,big?900:720,k); o.away=true; o.r=S.t*22; if(sky) o.y=lerp(y-250,base-200,k); }
  o.x=360+sd*o.x; return o;
}
function drawFoe(glow){
  if(!foe||S.mode==='title'||S.mode==='lose'||S.mode==='end'||foe.st==='wait'||(S.mode==='win'&&foe.t>=1)) return;
  const o=foeAt(), mad=foe.st==='growl'||foe.st==='leap', dir=(o.away?1:-1)*foe.side; g.save(); g.translate(o.x,o.y); g.scale(dir,1); g.rotate(o.a);
  if(foe.kind==='mammoth') g.scale(.84,.84);
  if(!glow){ foe.eyes=BEAST[foe.kind](o.r,mad,o.air); }
  else if(S.mode==='play'&&foe.st!=='gone'&&foe.eyes){ g.shadowColor=mad?'#ff2d10':'#ffd34d'; g.shadowBlur=26*scale; for(const [x,y,rx,ry,a] of foe.eyes){ g.fillStyle=mad?'#ff3a16':'#ffe27a'; g.beginPath(); g.ellipse(x,y,rx*(mad?1.35:1),ry*(mad?1.3:foe.st==='fake'?.62:foe.t<.1?.2:1),a,0,7); g.fill(); g.shadowBlur=0; g.fillStyle=INK; g.beginPath(); g.ellipse(x+2,y,3,ry*.7,0,0,7); g.fill(); if(foe.st==='fake'){ shape(`M${x-rx-5},${y+1}L${x-rx-3},${y-ry-7}L${x+rx+3},${y-ry-7}L${x+rx+5},${y+1}Z`,'#a9672a',4); } g.shadowBlur=26*scale; } }
  g.restore();
  // shape, not only colour: a big ! means it is real, sleepy lids and a purr mean it is bluffing
  if(glow&&S.mode==='play'&&(mad||foe.st==='fake')){ const x=clamp(o.x,96,W-96), y=foe.kind==='bat'?o.y-112:foe.kind==='mammoth'?o.y-292:o.y-176; if(mad) text('!',x,y-Math.abs(Math.sin(S.t*14))*12,84,'#ff5a3c'); else text('purr',x,y+Math.sin(S.t*5)*5,40,'#ffe27a'); }
}
