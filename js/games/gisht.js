{ // G'ISHT BUZAR
let bx,bw,balls,br,lv,life,gifts,stuck,wide,slow; const CO=["#c22f3d","#f08a35","#ffc53d","#2fa37c","#2478b5","#7a4bb0"];
const PY=()=>E.H-90, SP=()=>Math.min(720,370+lv*28)*(slow>0?.7:1);
function level(){ br=[]; const rows=Math.min(9,5+(lv>>1)); for(let r=0;r<rows;r++) for(let c=0;c<8;c++){ const p=lv%5; let on=true; if(p===1) on=(r+c)%2===0||r%3===0; if(p===2) on=Math.abs(c-3.5)<=r+.6; if(p===3) on=c%3!==1||r%2===0; if(p===4) on=Math.hypot(c-3.5,(r-rows/2)*1.1)>1.3; if(on) br.push({x:20+c*55.5,y:120+r*27,c:r%6,h:Math.random()<Math.min(.5,(lv-1)*.09)?2:1}); } balls=[{x:bx,y:PY()-12,vx:0,vy:0}]; stuck=true; gifts=[]; }
function serve(){ if(!stuck) return; stuck=false; const a=rnd(-.5,.5); balls[0].vx=Math.sin(a); balls[0].vy=-Math.cos(a); sfx.tick(); }
register({
 init(){ bx=240; bw=100; lv=1; life=3; wide=slow=0; level(); E.lives(3); },
 down(x){ bx=clamp(x,bw/2+6,474-bw/2); }, move(x){ bx=clamp(x,bw/2+6,474-bw/2); }, lift(){ serve(); }, key(k){ if(k==="s"||k==="u") serve(); },
 up(dt){
  const dx=(E.keys.r?1:0)-(E.keys.l?1:0); wide=Math.max(0,wide-dt); slow=Math.max(0,slow-dt); bw=lerp(bw,wide>0?155:Math.max(76,102-lv*3),dt*8); bx=clamp(bx+dx*620*dt,bw/2+6,474-bw/2);
  if(stuck){ balls[0].x=bx; balls[0].y=PY()-12; return; }
  const n=4, s=SP()*dt/n;
  for(let i=0;i<n;i++) for(const b of balls){ b.x+=b.vx*s; b.y+=b.vy*s; if(b.x<16){ b.x=16; b.vx=Math.abs(b.vx); } if(b.x>464){ b.x=464; b.vx=-Math.abs(b.vx); } if(b.y<100){ b.y=100; b.vy=Math.abs(b.vy); }
   if(b.vy>0&&b.y>PY()-12&&b.y<PY()+10&&Math.abs(b.x-bx)<bw/2+9){ const a=clamp((b.x-bx)/(bw/2),-1,1)*1.08; b.vx=Math.sin(a); b.vy=-Math.cos(a); b.y=PY()-12; b.k=0; sfx.hit(); }
   for(const q of br){ if(b.x>q.x-9&&b.x<q.x+61&&b.y>q.y-9&&b.y<q.y+33){ const ox=Math.min(b.x-q.x+9,q.x+61-b.x), oy=Math.min(b.y-q.y+9,q.y+33-b.y); if(ox<oy) b.vx=(b.x<q.x+26?-1:1)*Math.abs(b.vx); else b.vy=(b.y<q.y+12?-1:1)*Math.abs(b.vy); if(Math.abs(b.vy)<.18) b.vy=.25*Math.sign(b.vy||1);
     q.f=1; if(--q.h<=0){ b.k=(b.k||0)+1; E.add(10+Math.min(b.k-1,10)*2); sfx.good(b.k); E.burst(q.x+26,q.y+12,CO[q.c],8); if(Math.random()<.14) gifts.push({x:q.x+26,y:q.y,t:pick(["keng","3to'p","sekin","jon"].slice(0,Math.random()<.2?4:3))}); } else sfx.hit(); break; } }
   br=br.filter(q=>q.h>0); }
  for(const q of br) q.f=Math.max(0,(q.f||0)-dt*6);
  for(const p of gifts){ p.y+=170*dt; if(p.y>PY()-16&&p.y<PY()+22&&Math.abs(p.x-bx)<bw/2+20){ p.d=1; sfx.star(); E.add(15); if(p.t==="keng") wide=12; if(p.t==="sekin") slow=9; if(p.t==="jon"&&life<5) E.lives(++life); if(p.t==="3to'p"&&balls[0]) for(const a of [-.4,.4]) { const b=balls[0]; balls.push({x:b.x,y:b.y,vx:b.vx*Math.cos(a)-b.vy*Math.sin(a),vy:b.vx*Math.sin(a)+b.vy*Math.cos(a)}); } } } gifts=gifts.filter(p=>!p.d&&p.y<E.B+20);
  balls=balls.filter(b=>b.y<E.H+20); if(!balls.length){ E.lives(--life); if(life<=0){ balls=[]; return E.over(); } sfx.bad(); E.shake(9); balls=[{x:bx,y:PY(),vx:0,vy:0}]; stuck=true; }
  if(!br.length){ lv++; E.add(100); sfx.level(); E.pop(lv+"-bosqich",240,E.H/2,"#ffd35c"); level(); }
 },
 draw(g){
  sky(g,"#1d3f72","#16305a","#0e2145"); for(let i=0;i<60;i++){ const x=E.L+(i*271%1000)/1000*(E.R-E.L), y=(i*157%1000)/1000*E.H; g.strokeStyle="#ffffff0c"; g.lineWidth=2; g.strokeRect(x,y,58,26); }
  rr(g,0,84,480,E.B-60,[18,18,0,0],"#0b1a38cc"); g.fillStyle="#c98d4b"; g.fillRect(0,96,7,E.B); g.fillRect(473,96,7,E.B); rr(g,0,84,480,9,[9,9,0,0],"#c98d4b");
  for(const q of br){ rr(g,q.x,q.y+3,52,23,5,"#0005"); rr(g,q.x,q.y,52,23,5,CO[q.c]); rr(g,q.x+3,q.y+2,46,7,3,"#ffffff44"); poly(g,[q.x+26,q.y+5,q.x+33,q.y+12,q.x+26,q.y+19,q.x+19,q.y+12],"#ffffff30"); if(q.h>1){ g.strokeStyle="#fff"; g.lineWidth=2.5; g.beginPath(); g.roundRect(q.x+1,q.y+1,50,21,5); g.stroke(); } if(q.f){ g.globalAlpha=q.f; rr(g,q.x,q.y,52,23,5,"#fff"); g.globalAlpha=1; } }
  for(const p of gifts){ rr(g,p.x-31,p.y-13,62,27,13,"#ffd35c"); g.font="800 13px Onest,sans-serif"; g.textAlign="center"; g.textBaseline="middle"; g.fillStyle="#1b1a26"; g.fillText(p.t,p.x,p.y+1); }
  rr(g,bx-bw/2,PY()+4,bw,16,8,"#0006"); rr(g,bx-bw/2,PY(),bw,16,8,"#d8394a"); rr(g,bx-bw/2+6,PY()+3,bw-12,4,2,"#fff6"); rr(g,bx-bw/2,PY(),14,16,8,"#ffd35c"); rr(g,bx+bw/2-14,PY(),14,16,8,"#ffd35c");
  for(const b of balls){ circ(g,b.x-b.vx*12,b.y-b.vy*12,6,"#ffffff30"); circ(g,b.x,b.y,10,"#fff"); circ(g,b.x+2,b.y+2,7,"#ffe2b0"); }
  if(stuck&&E.state==="play") txt(g,"Qo'yib yubor",240,E.H*.63,22,"#fff");
 }
}); }
