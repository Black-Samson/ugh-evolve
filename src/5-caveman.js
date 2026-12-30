/* ============ 7. THE CAVEMAN: his look evolves with every age ============ */
function drawHead(age,mood,look){
  const by=mood==='alert'||mood==='hurt'?-9:mood==='bonk'?6:0, trim=age>=3;
  // back hair and ears
  if(age<3) shape('M-96,24L-122,-6L-100,-22L-126,-58L-94,-62L-104,-104L-66,-96L-58,-136L-22,-110L4,-146L28,-110L64,-134L68,-96L106,-102L94,-60L126,-54L100,-20L122,-4L96,26Z',HAIR);
  else shape('M-88,-6C-104,-70-70,-116 0,-118C70,-116 104,-70 88,-6Z',HAIR);
  oval(-88,2,17,21,SKIN); oval(88,2,17,21,SKIN); oval(-88,3,8,11,'#a9633a',0); oval(88,3,8,11,'#a9633a',0);
  // face with a big jaw
  shape('M-78,-46C-70,-84 70,-84 78,-46C90,-10 94,24 80,52C58,88-58,88-80,52C-94,24-90,-10-78,-46Z',SKIN);
  if(!mono){ oval(-54,22,16,11,'rgba(200,70,40,.32)',0); oval(54,22,16,11,'rgba(200,70,40,.32)',0); }
  // beard: wild, then trimmed, then only a moustache
  if(beardless){ shape('M-96,-10C-118,40-112,90-84,112L-66,96C-86,60-84,20-80,-10Z',HAIR); shape('M96,-10C118,40 112,90 84,112L66,96C86,60 84,20 80,-10Z',HAIR); }
  else if(age<3) shape(age===0?'M-84,8C-62,22-42,30-26,26C-10,22 10,22 26,26C42,30 62,22 84,8C96,56 78,92 54,116L40,100L24,134L4,108L-16,136L-32,104L-54,118C-78,92-96,56-84,8Z':'M-84,10C-62,24-42,30-26,26C-10,22 10,22 26,26C42,30 62,24 84,10C92,54 74,84 46,100L22,118L0,104L-22,118L-46,100C-74,84-92,54-84,10Z',HAIR);
  else if(age===3) shape('M-82,14C-60,28-42,32-26,28C-10,24 10,24 26,28C42,32 60,28 82,14C86,54 60,86 0,90C-60,86-86,54-82,14Z',HAIR);
  // mouth
  const my=age===4?56:48;
  if(mood==='work'){ line([-20,my,0,my+7,20,my-2],8,INK); oval(18,my+7,10,12,'#d9604a',5); }
  else if(mood==='bonk'||mood==='cheer'){ shape(`M-34,${my-10}C-16,${my-16} 16,${my-16} 34,${my-10}C34,${my+26} 14,${my+36} 0,${my+36}C-14,${my+36}-34,${my+26}-34,${my-10}Z`,'#5b1a10',6); oval(2,my+24,15,8,'#d9604a',0); shape(`M-22,${my-11}L-6,${my-13}L-6,${my+1}L-22,${my+1}Z`,'#fff4dc',0); shape(`M4,${my-13}L20,${my-11}L18,${my+2}L4,${my+1}Z`,'#fff4dc',0); }
  else if(mood==='hurt'){ line([-26,my+8,-13,my-2,0,my+8,13,my-2,26,my+8],8,INK); }
  else if(mood==='alert'){ oval(0,my+4,13,15,'#5b1a10',6); }
  else { line([-26,my,0,my+10,26,my],8,INK); shape(`M-16,${my+2}L-3,${my+4}L-4,${my-9}L-15,${my-9}Z`,'#fff4dc',4); shape(`M8,${my+4}L19,${my+1}L18,${my-9}L8,${my-8}Z`,'#fff4dc',4); }
  if(age===4) shape('M0,28C-14,20-40,24-58,40C-72,48-86,36-80,22C-94,40-82,64-58,60C-36,58-14,50 0,42C14,50 36,58 58,60C82,64 94,40 80,22C86,36 72,48 58,40C40,24 14,20 0,28Z',HAIR,6);
  // eyes: big, close together, always watching the beast
  const blink=(S.t%3.1)<.11&&mood!=='alert'&&mood!=='hurt';
  for(const s of [-1,1]){ const x=s*29, big=mood==='alert'?1.16:1;
    if(mood==='hurt'){ line([x-13,-28,x+13,-6],8,INK); line([x+13,-28,x-13,-6],8,INK); continue; }
    if(blink||mood==='cheer'){ line([x-20,-12,x,mood==='cheer'?-30:-6,x+20,-12],8,INK); continue; }
    oval(x,-17,25*big,27*big,'#fffaf0',7); const dn=mood==='work'&&!look?12:0; oval(x+look*10+(look?0:-s*5),-15+dn,10,11,INK,0); oval(x+look*10+(look?0:-s*5)+4,-20+dn,3.6,3.6,'#fff',0);
    if(mood==='work') shape(`M${x-30},-46L${x+30},-46L${x+27},-27L${x-27},-27Z`,SKIN,0); }
  // one mighty eyebrow (two, once he is civilised)
  if(age<4) shape(`M-68,${-44+by}C-50,${-66+by}-20,${-58+by} 0,${(mood==='bonk'?-38:-50)+by}C20,${-58+by} 50,${-66+by} 68,${-44+by}C48,${-46+by} 22,${-40+by} 0,${(mood==='bonk'?-20:-34)+by}C-22,${-40+by}-48,${-46+by}-68,${-44+by}Z`,HAIR,5);
  else for(const s of [-1,1]) line([s*14,-54+by,s*34,-66+by,s*56,-52+by],10,HAIR);
  // the nose
  oval(0,16,29,23,'#dc9763',7); oval(-9,8,8,5,'#f2bd8c',0,-.4);
  // fringe, bone, headband, neat parting, monocle
  if(age<3) shape('M-84,-44L-80,-92L-40,-104L0,-108L40,-104L80,-92L84,-44L62,-72L46,-48L26,-78L4,-52L-18,-80L-38,-50L-58,-76Z',HAIR,0);
  if(age<2){ g.save(); g.translate(0,-112); g.rotate(-.18); limb([-36,0,36,0],11,BONE); for(const [a,b] of [[-40,-8],[-40,8],[40,-8],[40,8]]) oval(a,b,9,9,BONE,5); line([-34,0,34,0],11,BONE); g.restore(); }
  if(age===2){ shape('M-88,-66C-50,-84 50,-84 88,-66L86,-48C50,-66-50,-66-86,-48Z',RED,6); for(const x of [-46,-16,16,46]) shape(`M${x-10},-72L${x+10},-72L${x},-46Z`,BONE,5); }
  if(age>=3) shape('M-80,-46C-84,-96-40,-112 10,-108C58,-108 86,-88 80,-46C70,-66 58,-76 40,-78C10,-74-24,-78-44,-86C-60,-78-74,-66-80,-46Z',HAIR,0);
  if(age===4&&!mono){ g.beginPath(); g.arc(29,-17,33,0,7); g.lineWidth=7; g.strokeStyle=BONE; g.stroke(); line([60,-6,78,30,64,72],3.5,BONE); }
}
function drawTool(tool,x,y,a,k){           // x,y = hand, a = angle, k = swing 0..1
  g.save(); g.translate(x,y); g.rotate(a);
  if(tool==='bone'){ limb([0,0,96,0],20,BONE); for(const [p,q] of [[102,-14],[102,14]]) oval(p,q,18,18,BONE); line([10,0,98,0],20,BONE); }
  if(tool==='torch'){ limb([-8,0,82,0],16,'#7a4a24'); limb([70,0,92,0],28,'#4a2a15'); g.rotate(-a); const c=Math.cos(a)*92, s=Math.sin(a)*92; flame(c,s+16,32,96,2); }
  if(tool==='spear'){ limb([-90,0,120,0],12,'#7a4a24'); shape('M116,-19L176,0L116,19L128,0Z','#aeb0a6'); line([106,-10,114,10],6,RED); }
  if(tool==='bow'){ limb([-20,-94,62,0,-20,94],13,'#7a4a24'); const pull=k?0:-34; line([-20,-94,-20+pull,0],4,BONE); line([-20+pull,0,-20,94],4,BONE); const f=k*300; if(k<.95){ limb([-34+f,0,84+f,0],7,'#b98a54'); shape(`M${84+f},-13L${116+f},0L${84+f},13Z`,'#aeb0a6',6); } }
  if(tool==='wheel'){ g.translate(40+k*130,0); g.rotate(k*6); drawWheel(1,56); }
  g.restore();
}
function drawWheel(p,R){ g.beginPath(); for(let i=0;i<=48;i++){ const a=i/48*6.283, c=Math.abs(Math.cos(a)), s=Math.abs(Math.sin(a)), sq=1/Math.max(c,s), r=R*lerp(sq*.98,1,p); g.lineTo(Math.cos(a)*r,Math.sin(a)*r); } g.closePath(); g.lineWidth=OUT; g.strokeStyle=INK; g.stroke(); g.fillStyle='#a59c8c'; g.fill(); oval(0,0,R*.2,R*.2,INK,0); line([-R*.55,-R*.3,-R*.3,-R*.55],5,'#cfc7b6'); line([R*.4,R*.45,R*.6,R*.2],5,'#7d7466'); }
function drawMan(age){
  const y=floorY(), pose=S.pose, sd=foe?foe.side:1, danger=foe&&S.mode==='play'&&(foe.st==='growl'||foe.st==='leap'||foe.st==='eyes'||foe.st==='fake');
  const up=pose==='cheer'?-Math.abs(Math.sin(S.poseT*8))*46:0, rubbing=pose==='work'&&age===0, ham=pose==='work'&&age>0?Math.max(0,Math.sin(S.hit)):0, bob=pose==='work'?Math.sin(S.hit*(age?1:2))*3:Math.sin(S.t*2.4)*3;
  const mood=pose==='hurt'?'hurt':pose==='cheer'?'cheer':pose==='bonk'?'bonk':danger&&foe.st!=='eyes'?'alert':pose==='work'?'work':pose==='guard'?'bonk':'idle', look=danger?sd:0;
  g.save(); g.translate(360,y+up); if(pose==='hurt') g.rotate(Math.sin(S.poseT*36)*.08); if(pose==='bonk') g.translate(sd*10,0);
  oval(0,42,128,16,'rgba(10,5,3,.45)',0);
  limb([-42,-44,-104,-22,-72,30],36,SKIN); limb([42,-44,104,-22,72,30],36,SKIN); oval(-84,36,34,15,SKIN); oval(84,36,34,15,SKIN);
  // fur suit
  const suit=age<2?RED:age===2?'#7d5a48':age===3?'#c98b2e':'#4d6b57';
  shape('M-60,-150C-30,-168 30,-168 60,-150C76,-110 82,-60 78,-22L54,-36L36,-8L12,-34L-12,-6L-36,-34L-58,-10L-78,-24C-82,-60-76,-110-60,-150Z',suit);
  if(age<4) for(const [a,b,c] of [[-40,-108,9],[26,-124,8],[2,-84,10],[44,-76,9],[-46,-62,8],[-10,-132,7]]) oval(a,b,c,c*.75,INK,0,.4);
  if(age>=3) limb([-78,-58,78,-58],12,'#5a3319');
  if(age===1||age===2) for(let i=-3;i<=3;i++) shape(`M${i*16-7},${-136+(9-i*i)*2.2}L${i*16+7},${-136+(9-i*i)*2.2}L${i*16},${-114+(9-i*i)*2.2}Z`,BONE,4);
  // arms
  const arm=(p)=>{ limb(p,30,SKIN); const n=p.length; oval(p[n-2],p[n-1],20,19,SKIN,7); };
  const swing=pose==='bonk'?clamp(S.poseT/.1,0,1):0, front=[];
  if(rubbing||(pose==='idle'&&age===0)){ const w=rubbing?Math.sin(S.hit*2)*9:0; limb([w*.4,-96,0,36],11,'#7a4a24'); front.push(()=>{ arm([-62,-132,-104,-84,-17+w,-52]); arm([62,-132,104,-84,17-w,-52]); }); }
  else if(pose==='work'||pose==='idle'){ front.push(()=>{ arm([-62,-132,-112,-70,-64,-14]); const hy=-26-(1-ham)*92; arm([62,-132,122,hy-30,48,hy]); oval(40,hy-2,25,20,'#8f897c',8,-.3); }); }
  else if(pose==='cheer'){ arm([-62,-136,-132,-176,-116,-262]); arm([62,-136,132,-176,116,-262]); }
  else if(pose==='hurt'){ arm([-62,-136,-130,-120,-146,-180]); arm([62,-136,130,-120,146,-180]); }
  else if(pose==='fish'){ arm([-62,-132,-124,-92,-70,-56]); front.push(()=>{ if(S.freeT>.32||S.holding) drawTool('spear',112,-96,Math.PI/2,0); arm([62,-134,126,-150,112,-96]); }); }
  else { const tool=AGES[age].tool, shoot=tool==='bow'||tool==='wheel'||tool==='spear', a=shoot?lerp(-.12,-.05,swing):lerp(-2.1,.2,swing), rx=shoot?sd*(128+swing*26):sd*lerp(104,150,swing), ry=shoot?-128:lerp(-196,-120,swing);
    arm([-62*sd,-132,-124*sd,-92,-70*sd,-56]);
    front.push(()=>{ g.save(); g.scale(sd,1); drawTool(tool,rx*sd,ry,a,swing); g.restore(); arm([62*sd,-134,sd*112,-120,rx,ry]); }); }
  g.save(); g.translate(0,-226+bob); if(pose==='work'&&age>0) g.rotate((ham-.5)*.05); drawHead(age,mood,look); g.restore();
  for(const f of front) f(); g.restore();
}
/* the thing being invented, growing as the clock climbs */
function drawInvention(age,p){
  const y=floorY()+50, done=S.mode==='win';
  if(age===0){ limb([288,y+6,432,y+14],20,'#6b3f1f'); limb([296,y+16,424,y+2],18,'#7a4a24'); if(p>.12&&!done) flame(360,y,lerp(10,46,(p-.12)/.88),lerp(16,120,(p-.12)/.88)); }
  if(age===1){ limb([236,y+6,430,y+6],13,'#7a4a24'); const e=1-p; shape(`M424,${y-14-e*14}L${452+p*26},${y-20+p*16-e*10}L${470+p*36},${y+6}L${452+p*26},${y+32-p*16+e*8}L424,${y+26+e*12}L436,${y+6}Z`,p>=1?'#e6ead8':'#a9a99c'); if(p>.6) line([416,y-6,424,y+18],7,RED); }
  if(age===2){ const b=lerp(4,78,p); limb([240,y+12,360,y+12-b*1.5,480,y+12],14,'#7a4a24'); if(p>.75) line([240,y+12,480,y+12],4,BONE); }
  if(age===3){ g.save(); g.translate(360,y-12); if(done) g.rotate(S.poseT*4); drawWheel(clamp(p,0,1),62); g.restore(); }
  if(age===4){ shape(`M300,${y-14}L420,${y-14}C420,${y+26} 392,${y+36} 360,${y+36}C328,${y+36} 300,${y+26} 300,${y-14}Z`,'#8a6a4a'); oval(360,y-14,60,14,'#c23b1c',7); }
}

/* a friend from the tribe: same family, different face */
function drawFriend(i,x,y,sc,mood='idle',up=0){
  const f=TRIBE[i], a=SKIN,b=HAIR; SKIN=f.skin; HAIR=f.hair; beardless=!f.beard; g.save(); g.translate(x,y-up); g.scale(sc,sc);
  oval(0,42+up/sc,110,14,'rgba(10,5,3,.4)',0); limb([-36,-40,-44,26],36,SKIN); limb([36,-40,44,26],36,SKIN); oval(-54,34,32,14,SKIN); oval(54,34,32,14,SKIN);
  shape('M-60,-150C-30,-168 30,-168 60,-150C76,-110 82,-60 78,-22L54,-36L36,-8L12,-34L-12,-6L-36,-34L-58,-10L-78,-24C-82,-60-76,-110-60,-150Z',f.suit);
  for(const s of [-1,1]){ if(mood==='scared') continue; const p=up>4?[62*s,-134,118*s,-170,104*s,-236]:[62*s,-134,108*s,-90,84*s,-40]; limb(p,30,SKIN); oval(p[4],p[5],20,19,SKIN,7); }
  g.translate(0,-226+Math.sin(S.t*2.6+i*2)*3); drawHead(1,mood==='scared'?'hurt':mood,0); if(mood==='scared') for(const s of [-1,1]){ limb([62*s,92,118*s,40,40*s,-14],30,SKIN); oval(34*s,-17,29,27,SKIN,7); } g.restore(); SKIN=a; HAIR=b; beardless=false;
}
function drawTribe(){
  const spots=[[112,-6,.46],[612,-6,.46],[214,-22,.4]], cheer=S.mode==='win'||S.cheer>0, scared=foe&&S.mode==='play'&&foe.st==='leap';
  for(let i=S.friends-1;i>=0;i--){ const [x,dy,s]=spots[i]; drawFriend(i,x,floorY()+dy,s,cheer?'cheer':scared?'scared':'idle',cheer?Math.abs(Math.sin(S.t*8+i))*30+5:0); }
  if(savior){ const k=savior.t/.9, sd=savior.side; drawFriend(savior.who,360+sd*(k<.3?lerp(60,170,k/.3):lerp(170,620,(k-.3)/.7)),floorY(),.62,'bonk',Math.sin(Math.min(1,k*2)*3.14)*130+6); }
}
