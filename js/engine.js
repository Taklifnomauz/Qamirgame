"use strict";
/* Umumiy o'yin dvigateli: ekran, ovoz, zarralar, ochko, boshlash va tugash oynalari */
const TAU = Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), rint=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const $ = id => document.getElementById(id);
const E = {
  W:480, H:800, L:0, R:480, T:0, B:800, t:0, score:0, state:"menu", parts:[], pops:[], keys:{}, px:240, py:400, isDown:false, shakeV:0,
  calm: matchMedia("(prefers-reduced-motion: reduce)").matches,
  add(n){ E.score += n; $("score").textContent = E.score; },
  lives(n){ $("lives").textContent = n==null ? "" : "♥".repeat(Math.max(0,n)); },
  note(s){ $("lives").textContent = s; },
  bar(v){ const b=$("bar"); b.hidden = v==null; if(v!=null){ $("fill").style.transform="scaleX("+clamp(v,0,1)+")"; b.classList.toggle("low",v<.28); } },
  shake(n){ if(!E.calm) E.shakeV=Math.max(E.shakeV,n); if(n>9&&navigator.vibrate) navigator.vibrate(40); },
  burst(x,y,c,n=12,o={}){ c=[].concat(c); if(E.parts.length>400) return; for(let i=0;i<n;i++){ const a=rnd(TAU), v=rnd(.3,1)*(o.v||260); E.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),g:o.g==null?500:o.g,s:rnd(.5,1)*(o.s||9),l:1,d:rnd(.8,1.6)/(o.life||.7),c:pick(c),r:rnd(TAU),w:rnd(-9,9),k:o.k||0}); } },
  pop(s,x,y,c="#fff"){ E.pops.push({s,x:clamp(x,50,430),y,c,l:1}); },
  over(){ if(E.state!=="play") return; E.state="over"; sfx.lose(); E.shake(14); setTimeout(finish,850); }
};
/* ovoz */
let ac, muted = Qamir.S.get("jim")===true;
const wake=()=>{ if(!ac){ const A=window.AudioContext||window.webkitAudioContext; if(A) ac=new A(); } if(ac&&ac.state==="suspended") ac.resume(); };
function tone(f,f2,d,v=.2,type="sine",at=0){ if(muted||!ac) return; const t=ac.currentTime+at,o=ac.createOscillator(),a=ac.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f2,t+d); a.gain.setValueAtTime(v,t); a.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(a).connect(ac.destination); o.start(t); o.stop(t+d); }
let nbuf; function noise(f,d,v=.3){ if(muted||!ac) return; if(!nbuf){ nbuf=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate); const q=nbuf.getChannelData(0); for(let i=0;i<q.length;i++) q[i]=Math.random()*2-1; } const t=ac.currentTime,s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain(); s.buffer=nbuf; b.type="bandpass"; b.frequency.value=f; a.gain.setValueAtTime(v,t); a.gain.exponentialRampToValueAtTime(.001,t+d); s.connect(b).connect(a).connect(ac.destination); s.start(t); s.stop(t+d); }
const sfx = {
  hit:()=>{ tone(200,70,.09,.35); noise(1500,.06,.35); }, tick:()=>tone(520,640,.05,.12,"triangle"),
  good:(k=0)=>{ const f=440*Math.pow(1.0595,Math.min(k,16)*2); tone(f,f*1.5,.13,.2,"triangle"); }, star:()=>{ tone(784,784,.08,.16,"triangle"); tone(1175,1175,.16,.16,"triangle",.07); },
  level:()=>[523,659,784].forEach((f,i)=>tone(f,f,.14,.17,"triangle",i*.09)), bad:()=>tone(240,90,.2,.3,"sawtooth"), lose:()=>{ tone(330,60,.5,.3,"sawtooth"); noise(400,.3,.3); }, whoosh:()=>noise(2400,.1,.14)
};
/* chizish yordamchilari */
function rr(g,x,y,w,h,r,c){ g.beginPath(); g.roundRect(x,y,w,h,r); if(c){ g.fillStyle=c; g.fill(); } }
function circ(g,x,y,r,c){ g.beginPath(); g.arc(x,y,Math.max(0,r),0,TAU); if(c){ g.fillStyle=c; g.fill(); } }
function poly(g,p,c){ g.beginPath(); g.moveTo(p[0],p[1]); for(let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]); g.closePath(); if(c){ g.fillStyle=c; g.fill(); } }
function star(g,x,y,r,c,a=0){ g.beginPath(); for(let i=0;i<10;i++){ const q=i%2?r*.48:r, t=a-Math.PI/2+i*Math.PI/5; g.lineTo(x+Math.cos(t)*q,y+Math.sin(t)*q); } g.closePath(); g.fillStyle=c; g.fill(); }
function sky(g,...c){ const q=g.createLinearGradient(0,E.T,0,E.B); c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k)); g.fillStyle=q; g.fillRect(E.L-30,E.T-30,E.R-E.L+60,E.B-E.T+60); }
function txt(g,s,x,y,z,c="#fff",o){ g.font="800 "+z+"px Unbounded,'Trebuchet MS',sans-serif"; g.textAlign="center"; g.textBaseline="middle"; if(o){ g.lineJoin="round"; g.lineWidth=z*.22; g.strokeStyle=o; g.strokeText(s,x,y); } g.fillStyle=c; g.fillText(s,x,y); }
const cache={}; function spr(key,w,h,f){ if(!cache[key]){ const c=document.createElement("canvas"),k=2.5; c.width=w*k; c.height=h*k; const x=c.getContext("2d"); x.scale(k,k); f(x); c.w=w; c.h=h; cache[key]=c; } return cache[key]; }
function put(g,s,x,y,a=0,k=1){ g.save(); g.translate(x,y); if(a) g.rotate(a); if(k!==1) g.scale(k,k); g.drawImage(s,-s.w/2,-s.h/2,s.w,s.h); g.restore(); }
// Qamir: do'ppi kiygan dumaloq qahramon
function qamir(g,x,y,r,o={}){
  g.save(); g.translate(x,y); g.rotate(o.a||0); g.scale(r/30*(o.sx||1),r/30*(o.sy||1));
  const q=g.createRadialGradient(-9,-10,4,0,0,32); q.addColorStop(0,"#fffaf0"); q.addColorStop(.7,"#ffe2b0"); q.addColorStop(1,"#eeb56c"); circ(g,0,0,30); g.fillStyle=q; g.fill();
  g.fillStyle="#f4875f88"; g.beginPath(); g.ellipse(-17,7,5,3.4,0,0,TAU); g.ellipse(17,7,5,3.4,0,0,TAU); g.fill();
  const lx=(o.lx||0)*3, ly=(o.ly||0)*3;
  if(o.dead){ g.strokeStyle="#2a1833"; g.lineWidth=3.4; g.lineCap="round"; for(const e of [-10,10]){ g.beginPath(); g.moveTo(e-4,-6); g.lineTo(e+4,2); g.moveTo(e+4,-6); g.lineTo(e-4,2); g.stroke(); } }
  else for(const e of [-10,10]){ g.fillStyle="#2a1833"; g.beginPath(); g.ellipse(e+lx,-2+ly,4,5.6,0,0,TAU); g.fill(); circ(g,e+lx-1.3,-4+ly,1.6,"#fff"); }
  g.fillStyle="#8a2130"; g.beginPath(); if(o.dead) g.ellipse(0,13,4,3,0,0,TAU); else g.arc(lx*.6,8,6.4,0,Math.PI); g.fill();
  g.fillStyle="#1b1a26"; g.beginPath(); g.moveTo(-23,-18); g.lineTo(-18,-35); g.quadraticCurveTo(0,-43,18,-35); g.lineTo(23,-18); g.quadraticCurveTo(0,-26,-23,-18); g.fill();
  g.strokeStyle="#fff"; g.lineWidth=1.8; for(const e of [-13,0,13]){ g.beginPath(); g.arc(e,-23.5-(e?0:1),4,Math.PI,0); g.moveTo(e,-29); g.quadraticCurveTo(e+4,-33,e,-36); g.stroke(); }
  g.restore();
}
/* sahna */
const cv=$("c"), G=cv.getContext("2d"); let sc=1, ox=0, oy=0, dpr=1;
function layout(){
  dpr=Math.min(devicePixelRatio||1,2); const w=innerWidth,h=innerHeight; cv.width=w*dpr; cv.height=h*dpr;
  if(E.state!=="play") E.H=Math.round(clamp(h/w*480,720,1040));
  sc=Math.min(w/480,h/E.H); ox=(w-480*sc)/2; oy=(h-E.H*sc)/2; E.L=-ox/sc; E.R=480+ox/sc; E.T=-oy/sc; E.B=E.H+oy/sc;
}
let GAME, meta, last=0, paused=false;
function render(){
  const g=G; g.setTransform(dpr*sc,0,0,dpr*sc,dpr*ox,dpr*oy);
  g.save(); if(E.shakeV) g.translate(rnd(-1,1)*E.shakeV,rnd(-1,1)*E.shakeV);
  GAME.draw(g);
  for(const p of E.parts){ g.globalAlpha=clamp(p.l*2,0,1); if(p.k===1) star(g,p.x,p.y,p.s,p.c,p.r); else if(p.k===2) circ(g,p.x,p.y,p.s*p.l,p.c); else { g.save(); g.translate(p.x,p.y); g.rotate(p.r); g.fillStyle=p.c; g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66); g.restore(); } }
  for(const p of E.pops){ g.globalAlpha=clamp(p.l*2.5,0,1); txt(g,p.s,p.x,p.y-(1-p.l)*46,24,p.c,"#1b1a26"); }
  g.globalAlpha=1; g.restore();
}
function step(dt){
  E.t+=dt; if(E.state==="play") GAME.up(dt); else if(GAME.idle) GAME.idle(dt);
  E.shakeV=E.shakeV>.4?E.shakeV*Math.pow(.0008,dt):0;
  for(const p of E.parts){ p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.r+=p.w*dt; p.l-=p.d*dt; } E.parts=E.parts.filter(p=>p.l>0);
  for(const p of E.pops) p.l-=dt*1.1; E.pops=E.pops.filter(p=>p.l>0);
}
function loop(t){ const dt=Math.min(.034,(t-last)/1000||0); last=t; if(!paused) step(dt); render(); requestAnimationFrame(loop); }
/* boshqaruv */
const pos=e=>{ E.px=(e.clientX-ox)/sc; E.py=(e.clientY-oy)/sc; };
cv.addEventListener("pointerdown",e=>{ e.preventDefault(); wake(); if(paused){ resume(); return; } pos(e); E.isDown=true; try{cv.setPointerCapture(e.pointerId);}catch(x){} if(E.state==="play"&&GAME.down) GAME.down(E.px,E.py); });
cv.addEventListener("pointermove",e=>{ const x=E.px,y=E.py; pos(e); if(E.state==="play"&&GAME.move) GAME.move(E.px,E.py,E.px-x,E.py-y); });
const upEv=e=>{ if(!E.isDown) return; pos(e); E.isDown=false; if(E.state==="play"&&GAME.lift) GAME.lift(E.px,E.py); };
cv.addEventListener("pointerup",upEv); cv.addEventListener("pointercancel",upEv); cv.addEventListener("contextmenu",e=>e.preventDefault());
const KEY={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"s",Enter:"s"};
addEventListener("keydown",e=>{ const k=KEY[e.code]; if(!k) return;
  if(E.state!=="play"){ if(k==="s"&&!$("panel").hidden&&!$("go").disabled&&document.activeElement===document.body){ e.preventDefault(); begin(); } return; }
  e.preventDefault(); if(paused) return resume(); if(!e.repeat){ E.keys[k]=true; GAME.key&&GAME.key(k); } });
addEventListener("keyup",e=>{ const k=KEY[e.code]; if(k){ E.keys[k]=false; if(k==="s"&&GAME.keyUp&&E.state==="play") GAME.keyUp(); } });
document.addEventListener("visibilitychange",()=>{ if(document.hidden&&E.state==="play"){ paused=true; $("pause").hidden=false; E.keys={}; E.isDown=false; } });
function resume(){ paused=false; last=performance.now(); $("pause").hidden=true; }
$("pause").onclick=resume;
// surish harakati
function swiper(fn){ let sx,sy,on=false; return { down(x,y){ sx=x; sy=y; on=true; }, move(x,y){ if(!on||!E.isDown) return; const dx=x-sx,dy=y-sy; if(Math.max(Math.abs(dx),Math.abs(dy))>24){ fn(Math.abs(dx)>Math.abs(dy)?(dx>0?"r":"l"):(dy>0?"d":"u")); sx=x; sy=y; if(!fn.many) on=false; } } }; }
/* oynalar */
function begin(){
  wake(); E.state="menu"; layout(); E.score=0; E.parts=[]; E.pops=[]; E.keys={}; E.isDown=false; E.t=0; E.lives(null); E.bar(null); E.add(0);
  GAME.init(); E.state="play"; $("panel").hidden=true; $("score").hidden=false; $("go").blur(); sfx.level();
  Qamir.begin(meta.id).then(r=>{ if(r.auth) location.replace("index.html#"+meta.id); });
}
function board(top){ const o=$("top"); o.replaceChildren(); (top||[]).forEach((p,i)=>{ const l=document.createElement("li"); if(p.me) l.className="me"; const a=document.createElement("span"),b=document.createElement("b"); a.textContent=(i+1)+". "+p.name; b.textContent=p.score.toLocaleString("ru"); l.append(a,b); o.append(l); }); $("topbox").hidden=!(top&&top.length); }
async function finish(){
  const s=E.score; $("ttl").textContent=s.toLocaleString("ru")+" ochko"; $("how").textContent="Natija saqlanmoqda…"; board(null); $("go").textContent="Yana o'ynash"; $("go").disabled=true; $("panel").hidden=false; $("score").hidden=true;
  setTimeout(()=>{ $("go").disabled=false; },350);
  const r=await Qamir.finish(s); if(E.state==="play") return;
  $("how").textContent=!r.ok?r.error:r.record&&s>0?"Yangi shaxsiy rekord! Bu hafta "+r.place+"-o'rindasan.":"Shaxsiy rekording: "+r.best.toLocaleString("ru")+". Bu hafta "+r.place+"-o'rindasan.";
  if(r.ok) board(r.top);
}
function sndLabel(){ $("snd").textContent=muted?"Ovoz: o'chiq":"Ovoz: yoniq"; }
/* o'yinni yuklash */
function register(game){ GAME=game; }
(async()=>{
  const id=new URLSearchParams(location.search).get("g"); meta=OYINLAR.find(o=>o.id===id&&id!=="otinchi"); if(!meta){ location.replace("index.html"); return; }
  if(!Qamir.guard(id)) return;
  document.title=meta.nom+" — Qamir Game"; $("ttl").textContent=meta.nom; $("how").textContent=meta.how; sndLabel();
  $("snd").onclick=()=>{ muted=!muted; Qamir.S.set("jim",muted); sndLabel(); wake(); };
  await new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="js/games/"+id+".js"; s.onload=ok; s.onerror=no; document.head.append(s); });
  layout(); GAME.init(); addEventListener("resize",layout); $("go").onclick=begin; $("go").disabled=false; requestAnimationFrame(loop);
  Qamir.call("week").then(r=>{ if(r.ok&&E.state==="menu") board(r.games[id]); });
})();
