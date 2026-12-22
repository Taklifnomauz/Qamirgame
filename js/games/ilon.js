{ // ILON
const C=36, NX=12; let NY,oyy,body,prev,dir,que,food,gold,rocks,acc,spd,grow,eaten;
const free=()=>{ for(let k=0;k<300;k++){ const c=[rint(0,NX-1),rint(0,NY-1)]; if(!body.some(b=>b[0]===c[0]&&b[1]===c[1])&&!rocks.some(b=>b[0]===c[0]&&b[1]===c[1])&&!(food&&food[0]===c[0]&&food[1]===c[1])&&Math.abs(c[0]-body[0][0])+Math.abs(c[1]-body[0][1])>3) return c; } return null; };
const D={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]};
function turn(k){ const v=D[k]; if(!v) return; const q=que.length?que[que.length-1]:dir; if(que.length<2&&(v[0]!==-q[0]||v[1]!==-q[1])&&(v[0]!==q[0]||v[1]!==q[1])) que.push(v); }
const T=turn; T.many=true; const sw=swiper(T);
const X=c=>24+c*C+C/2, Y=c=>oyy+c*C+C/2;
const anor=()=>spr("anor",44,48,x=>{ const q=x.createRadialGradient(16,20,3,22,27,19); q.addColorStop(0,"#ff8a7a"); q.addColorStop(.6,"#d8283c"); q.addColorStop(1,"#8a1026"); circ(x,22,28,16); x.fillStyle=q; x.fill(); poly(x,[16,14,14,4,19,9,22,2,25,9,30,4,28,14],"#c22437"); });
register({
 init(){ NY=Math.floor((E.H-140)/C); oyy=96; const y=NY>>1; body=[[4,y],[3,y],[2,y]]; prev=body.map(b=>[...b]); dir=[1,0]; que=[]; rocks=[]; food=null; gold=null; food=[8,y]; acc=0; spd=5.2; grow=0; eaten=0; },
 down:sw.down, move:sw.move, key:turn,
 up(dt){
  acc+=dt*spd; if(gold&&(gold.t-=dt)<0) gold=null;
  if(acc<1) return; acc-=1; if(que.length) dir=que.shift(); prev=body.map(b=>[...b]);
  const h=[body[0][0]+dir[0],body[0][1]+dir[1]];
  if(h[0]<0||h[1]<0||h[0]>=NX||h[1]>=NY||rocks.some(b=>b[0]===h[0]&&b[1]===h[1])||body.slice(0,grow?undefined:-1).some(b=>b[0]===h[0]&&b[1]===h[1])){ acc=1; E.burst(X(body[0][0]),Y(body[0][1]),["#38b28a","#ffd35c"],24); return E.over(); }
  body.unshift(h); prev.unshift(prev[0]); if(grow) { grow--; prev.pop(); prev.push(body[body.length-1]); } else { body.pop(); prev.pop(); }
  if(food&&h[0]===food[0]&&h[1]===food[1]){ E.add(1); eaten++; grow++; spd=Math.min(12,spd+.13); sfx.good(eaten%10); E.burst(X(h[0]),Y(h[1]),["#d8283c","#ff8a7a"],12); food=null; food=free();
   if(eaten%7===0) { const c=free(); if(c) gold={c,t:6}; } if(eaten%6===0){ const c=free(); if(c) rocks.push(c); } }
  if(gold&&h[0]===gold.c[0]&&h[1]===gold.c[1]){ E.add(5); grow++; E.pop("+5",X(h[0]),Y(h[1]),"#ffd35c"); sfx.star(); E.burst(X(h[0]),Y(h[1]),"#ffd35c",16,{k:1}); gold=null; }
 },
 draw(g){
  sky(g,"#1f6f6b","#17514f"); g.fillStyle="#0002"; for(let i=-20;i<40;i++) if(i%2) g.fillRect(i*48,E.T-20,48,E.B-E.T+40);
  rr(g,14,oyy-10,452,NY*C+20,20,"#7a4a29"); rr(g,20,oyy-4,440,NY*C+8,14,"#e9c98d");
  for(let y=0;y<NY;y++) for(let x=0;x<NX;x++) if((x+y)%2){ g.fillStyle="#e0bb7a"; g.fillRect(24+x*C,oyy+y*C,C,C); }
  for(const r of rocks){ const x=X(r[0]),y=Y(r[1]); g.fillStyle="#0003"; g.beginPath(); g.ellipse(x,y+13,17,6,0,0,TAU); g.fill(); poly(g,[x-16,y+12,x-13,y-6,x-2,y-15,x+11,y-9,x+16,y+12],"#6d6a78"); poly(g,[x-13,y-6,x-2,y-15,x+2,y-2,x-7,y+3],"#9b98a8"); }
  if(food){ g.fillStyle="#0003"; g.beginPath(); g.ellipse(X(food[0]),Y(food[1])+15,12,4,0,0,TAU); g.fill(); put(g,anor(),X(food[0]),Y(food[1])-3+Math.sin(E.t*4)*2); }
  if(gold) star(g,X(gold.c[0]),Y(gold.c[1]),(gold.t<2&&E.t*8%2<1)?10:17,"#ff9d1e",E.t*2);
  const k=clamp(acc,0,1), P=[]; const n=body.length; P.push([lerp(X(prev[0][0]),X(body[0][0]),k),lerp(Y(prev[0][1]),Y(body[0][1]),k)]); for(let i=1;i<n;i++) P.push([X(body[i][0]),Y(body[i][1])]); const z=prev[n-1]; P[n-1]=[lerp(X(z[0]),X(body[n-1][0]),k),lerp(Y(z[1]),Y(body[n-1][1]),k)];
  const path=(oy=0)=>{ g.beginPath(); g.moveTo(P[0][0],P[0][1]+oy); for(let i=1;i<n;i++) g.lineTo(P[i][0],P[i][1]+oy); };
  g.lineJoin=g.lineCap="round"; path(5); g.strokeStyle="#0003"; g.lineWidth=28; g.stroke(); path(); g.strokeStyle="#0f5c4c"; g.lineWidth=29; g.stroke(); path(); g.strokeStyle="#38b28a"; g.lineWidth=23; g.stroke();
  g.lineCap="butt"; g.setLineDash([9,18]); path(); g.strokeStyle="#ffd35c"; g.lineWidth=15; g.stroke(); g.setLineDash([4,23]); g.lineDashOffset=-2.5; path(); g.strokeStyle="#c22f3d"; g.lineWidth=15; g.stroke(); g.setLineDash([]); g.lineDashOffset=0;
  g.save(); g.translate(P[0][0],P[0][1]); g.rotate(Math.atan2(dir[1],dir[0])); const f=E.t%1.2<.25; if(f){ g.strokeStyle="#c22f3d"; g.lineWidth=3; g.beginPath(); g.moveTo(16,0); g.lineTo(28,0); g.lineTo(33,-4); g.moveTo(28,0); g.lineTo(33,4); g.stroke(); }
  rr(g,-16,-17,36,34,15,"#0f5c4c"); rr(g,-13,-14,30,28,12,"#4ac79c"); for(const s of [-1,1]){ circ(g,7,s*9,6,"#fff"); circ(g,9,s*9,3,"#1b1a26"); } g.restore();
 }
}); }
