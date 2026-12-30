/* ============ 5. SCREEN AND DRAWING HELPERS ============ */
const cv=document.getElementById('game'); let g=cv.getContext('2d');
const W=720; let H=1280, scale=1, scene=0, wall=null, grain=null;
const INK='#1f120b', RED='#a5371a', BONE='#f3e3c3', EMBER='#ff8a2b'; let SKIN='#c98450', HAIR='#4a2816', beardless=false;
const floorY=()=>H*.725;
function resize(){
  const vw=innerWidth, vh=innerHeight; H=Math.round(clamp(W*vh/vw,1240,1600));
  const css=Math.min(vw/W,vh/H), dpr=Math.min(devicePixelRatio||1,2);
  cv.style.width=W*css+'px'; cv.style.height=H*css+'px'; scale=css*dpr; cv.width=Math.round(W*scale); cv.height=Math.round(H*scale);
  grain=paintGrain(); setScene(scene);
}
function text(t,x,y,size,col,align='center',stroke=true,maxW=664){
  g.font=`${size}px Slackey,sans-serif`; const w=g.measureText(t).width; if(w>maxW) g.font=`${size=size*maxW/w}px Slackey,sans-serif`;
  g.textAlign=align; g.textBaseline='middle'; if(stroke){ g.lineJoin='round'; g.lineWidth=Math.max(7,size*.17); g.strokeStyle='#140a06'; g.strokeText(t,x,y); } g.fillStyle=col; g.fillText(t,x,y);
}
let mono=null;                                   // when set, everything is painted in one colour (cave paintings)
const OUT=9;
function shape(path,col,out=OUT){ const q=new Path2D(path); if(!mono&&out){ g.lineJoin='round'; g.lineWidth=out; g.strokeStyle=INK; g.stroke(q); } g.fillStyle=mono||col; g.fill(q); }
function oval(x,y,rx,ry,col,out=OUT,rot=0){ g.beginPath(); g.ellipse(x,y,rx,ry,rot,0,7); if(!mono&&out){ g.lineWidth=out; g.strokeStyle=INK; g.stroke(); } g.fillStyle=mono||col; g.fill(); }
function line(pts,w,col){ g.strokeStyle=mono||col; g.lineWidth=w; g.lineCap=g.lineJoin='round'; g.beginPath(); g.moveTo(pts[0],pts[1]); if(pts.length===6) g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]); else for(let i=2;i<pts.length;i+=2) g.lineTo(pts[i],pts[i+1]); g.stroke(); }
function limb(pts,w,col){ if(!mono) line(pts,w+OUT,INK); line(pts,w,col); }
function flame(x,y,w,h,ph=0){
  const one=(k,hh,col,o)=>{ const s=Math.sin(S.t*13+ph+o)*w*.18, a=w*k; g.fillStyle=col; g.beginPath(); g.moveTo(x-a*.7,y); g.bezierCurveTo(x-a*1.35,y-hh*.35,x-a*.5+s*.4,y-hh*.6,x+s,y-hh); g.bezierCurveTo(x+a*.55+s*.4,y-hh*.6,x+a*1.35,y-hh*.35,x+a*.7,y); g.quadraticCurveTo(x,y+a*.35,x-a*.7,y); g.fill(); };
  one(1,h,'#d9441a',0); one(.72,h*.72,EMBER,1.7); one(.42,h*.45,'#ffe08a',3);
}
function dice(seed){ let s=seed; return ()=>(s=(s*16807)%2147483647)/2147483647; }
/* speckles and cracks laid over everything, so the art looks painted on rock */
function paintGrain(){
  const c=document.createElement('canvas'); c.width=W; c.height=H; const k=c.getContext('2d'), r=dice(11);
  for(let i=0;i<5200;i++){ k.globalAlpha=.05+r()*.17; k.fillStyle=r()<.55?'#2a140a':'#f4d3a2'; const s=1+r()*2.6; k.fillRect(r()*W,r()*H,s,s); }
  k.globalAlpha=.12; k.strokeStyle='#2a140a'; for(let i=0;i<46;i++){ const x=r()*W,y=r()*H; k.lineWidth=1+r()*2; k.beginPath(); k.moveTo(x,y); k.lineTo(x+r()*60-30,y+r()*70); k.stroke(); }
  return c;
}
