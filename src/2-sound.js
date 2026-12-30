/* ============ 4. SOUND: made in code, no files ============ */
let ac=null,out=null,muted=false,noiseBuf=null;
try{ muted=localStorage.getItem('ugh-mute')==='1'; }catch(e){}
function unlock(){
  try{
    if(!ac){ ac=new (window.AudioContext||window.webkitAudioContext)(); const c=ac.createDynamicsCompressor(); out=ac.createGain(); out.gain.value=muted?0:.8; out.connect(c); c.connect(ac.destination);
      noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
    if(ac.state!=='running') ac.resume().catch(()=>{});
  }catch(e){ ac=null; }
}
function setMute(m){ muted=m; if(out) out.gain.value=m?0:.8; try{ localStorage.setItem('ugh-mute',m?'1':'0'); }catch(e){} }
function tone(type,f0,f1,dur,vol,delay=0,lp=0){
  if(!ac) return; const t=ac.currentTime+delay,o=ac.createOscillator(),v=ac.createGain();
  o.type=type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
  v.gain.setValueAtTime(.0001,t); v.gain.exponentialRampToValueAtTime(vol,t+.012); v.gain.exponentialRampToValueAtTime(.0001,t+dur);
  if(lp){ const f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=lp; o.connect(f); f.connect(v); } else o.connect(v);
  v.connect(out); o.start(t); o.stop(t+dur+.03);
}
function noise(freq,q,dur,vol,delay=0){
  if(!ac) return; const t=ac.currentTime+delay,s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();
  s.buffer=noiseBuf; s.loop=true; f.type='bandpass'; f.frequency.value=freq; f.Q.value=q; v.gain.setValueAtTime(vol,t); v.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f); f.connect(v); v.connect(out); s.start(t,Math.random()*.5); s.stop(t+dur+.03);
}
const TUNE=[220,262,294,330,294,392,330,262];
const sfx={
  // the music evolves too: every age adds an instrument
  beat:(n,age)=>{ tone('sine',n%4?105:150,45,.22,n%4?.4:.6); if(age>=1&&n%2) noise(2400,3,.05,.22); if(age>=2&&n%2===0) tone('triangle',TUNE[(n/2)%8],TUNE[(n/2)%8],.24,.16); if(age>=3&&n%4===0) tone('sawtooth',110,110,.3,.14,0,400); if(age>=4&&n%2===0) tone('sine',TUNE[(n/2+2)%8]*2,TUNE[(n/2+2)%8]*2,.3,.08); },
  work:age=>{ if(age===0) noise(rnd(1700,2600),1.4,.07,.1); else if(age===4) noise(900,1,.12,.12); else { noise(3200,2,.05,.22); tone('triangle',rnd(700,900),420,.06,.14); } },
  growl:(d,k)=>{ if(k==='bat'){ tone('square',1500,1900,d*.4,.09); tone('square',1900,1500,d*.4,.09,d*.45); } else { const m=k==='mammoth'?.6:k==='cat'?1.35:1; tone('sawtooth',78*m,58*m,d,.42,0,420); tone('sawtooth',91*m,64*m,d,.3,0,520); if(k==='mammoth') tone('sawtooth',330,520,d*.8,.16,.05,1100); } },
  purr:()=>{ for(let i=0;i<7;i++) tone('triangle',62,54,.07,.3,i*.1,260); },
  cheer:n=>{ tone('sine',95,40,.35,.7); for(let i=0;i<=n;i++){ const f=170+i*38; tone('sawtooth',f,f*1.35,.13,.13,.1+i*.02,1100); tone('sawtooth',f*1.35,f*.95,.2,.12,.23+i*.02,900); } },
  leap:k=>{ if(k==='mammoth') for(let i=0;i<5;i++) tone('sine',80,36,.14,.7,i*.17); else noise(700,.8,.25,.3); },
  bonk:p=>{ tone('triangle',p?520:300,90,.16,.7); noise(1200,.7,.06,.5); tone('sawtooth',170,95,.2,.32,.03,750); if(p) tone('triangle',880,1320,.22,.3,.05); },
  bite:()=>{ noise(420,.6,.22,.8); tone('square',210,60,.32,.35,0,900); },
  win:a=>{ noise(500,.3,1.2,.8); [196,262,330,392,523].forEach((f,i)=>tone('triangle',f*(1+a*.06),f*(1+a*.06),.7,.28,.1+i*.1)); tone('sine',90,35,.8,.8); },
  tap:()=>{ noise(2600,2,.05,.3); tone('triangle',420,300,.07,.25); },
  food:()=>{ tone('triangle',520,780,.1,.3); tone('triangle',780,1040,.12,.22,.07); },
  friend:()=>[330,392,494].forEach((f,i)=>tone('square',f,f*1.04,.13,.12,i*.09,1500)),
  splash:()=>{ noise(900,.5,.28,.45); tone('sine',300,120,.15,.3); },
  jump:()=>tone('triangle',190,430,.2,.4), step:()=>tone('sine',95,50,.09,.35),
  dead:()=>tone('sawtooth',160,50,.9,.4,0,600),
  end:()=>[262,330,392,523,659].forEach((f,i)=>tone('sine',f,f,1.6,.2,i*.18))
};
