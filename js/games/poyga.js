{ // TEZ YO'L
let x,tx,cars,coins,spd,dist,next,cn,sc0; const LN=[102,194,286,378], RW=184;
function car(g,c,k){ // yuqoridan ko'rinish
 rr(g,-23,-41,50,88,14,"#0004"); for(const s of [-1,1]) for(const yy of [-27,23]) rr(g,s*23-4,yy-9,8,19,3,"#1b1a26"); const h=k===1?[-24,-46,48,92,7]:[-23,-42,46,84,15]; rr(g,...h,c); if(k===1){ rr(g,-21,-20,42,62,4,"#ffffffd9"); g.strokeStyle="#0002"; g.lineWidth=2; for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(-21,-6+i*13); g.lineTo(21,-6+i*13); g.stroke(); } rr(g,-18,-40,36,12,4,"#24384a"); } else { rr(g,-17,-20,34,40,9,"#ffffff2b"); rr(g,-17,-22,34,14,6,"#1d3244"); rr(g,-15,18,30,9,4,"#1d3244"); if(k===2){ rr(g,-20,-8,40,7,2,"#1b1a26"); for(let i=0;i<5;i++) if(i%2) g.fillRect(-20+i*8,-8,8,3); } } g.fillStyle="#ffe9a8"; g.fillRect(-19,-42,10,5); g.fillRect(9,-42,10,5); g.fillStyle="#ff4d3d"; g.fillRect(-19,37,10,5); g.fillRect(9,37,10,5); }
register({
 init(){ x=tx=194; cars=[];coins=[]; spd=300; dist=0; next=300; cn=500; sc0=0; },
 down(a){ this.o=tx-a; }, move(a){ if(E.isDown) tx=clamp(a+(this.o||0),80,400); },
 up(dt){
  const k=(E.keys.r?1:0)-(E.keys.l?1:0); tx=clamp(tx+k*400*dt,80,400); x=lerp(x,tx,1-Math.pow(.000001,dt)); spd=Math.min(860,spd+dt*8.5); dist+=spd*dt; const s=Math.floor(dist/60); if(s>sc0){ E.add(s-sc0); sc0=s; }
  if((next-=spd*dt)<=0){ const l=[0,1,2,3], n=Math.random()<Math.min(.75,.25+dist/60000)?2:1; for(let i=0;i<n;i++){ const j=l.splice(rint(0,l.length-1),1)[0]; cars.push({x:LN[j],y:-120-i*rnd(0,60),v:rnd(.32,.52),c:pick(["#2478b5","#ffc53d","#2fa37c","#f4eee2","#7a4bb0","#f08a35"]),k:pick([0,0,1,2])}); } next=rnd(230,330)+spd*.22; }
  if((cn-=spd*dt)<=0){ const l=pick(LN); for(let i=0;i<4;i++) coins.push({x:l,y:-80-i*52}); cn=rnd(600,1100); }
  for(const c of cars){ c.y+=spd*(1-c.v)*dt; for(const o of cars) if(o!==c&&o.x===c.x&&o.y<c.y&&c.y-o.y<100) o.v=c.v; const dx=Math.abs(c.x-x), dy=Math.abs(c.y-(E.H-170)); if(dx<42&&dy<80){ E.burst(x,E.H-200,["#ffb03a","#ff5340","#444"],36,{k:2,g:0,s:16}); return E.over(); } if(!c.n&&c.y>E.H-170&&dx<70){ c.n=1; E.add(5); E.pop("Yaqin! +5",x,E.H-240,"#7dffcf"); sfx.whoosh(); } }
  for(const c of coins){ c.y+=spd*dt; if(Math.abs(c.x-x)<40&&Math.abs(c.y-E.H+170)<52){ c.d=1; E.add(10); sfx.star(); E.burst(c.x,c.y,"#ffd35c",6,{g:0,k:1}); } }
  cars=cars.filter(c=>c.y<E.B+100); coins=coins.filter(c=>!c.d&&c.y<E.B+40&&!cars.some(r=>r.x===c.x&&Math.abs(r.y-c.y)<60));
 },
 draw(g){
  sky(g,"#d9a85c","#d29a4c"); const m=(p)=>((dist%p)+p)%p; for(let y=E.T-120+m(120);y<E.B+120;y+=120){ g.fillStyle="#c98c3f"; for(let x0=E.L-60;x0<E.R+60;x0+=150){ g.beginPath(); g.ellipse(x0,y,70,12,-.1,0,TAU); g.fill(); } }
  const P=360; for(let y=E.T-P+m(P),i=0;y<E.B+P;y+=P/2,i++) for(const s of [-1,1]){ const id=Math.floor((y-dist)/(P/2)+.5), xx=240+s*(RW+48+((id*7%3+3)%3)*36); g.fillStyle="#0002"; g.beginPath(); g.ellipse(xx+12,y+12,30,24,0,0,TAU); g.fill(); if((id%2+2)%2){ circ(g,xx,y,27,"#3f7d3a"); circ(g,xx-6,y-7,19,"#5aa04a"); circ(g,xx-9,y-11,9,"#83c25e"); } else { poly(g,[xx-22,y+16,xx-18,y-12,xx+3,y-22,xx+22,y-4,xx+18,y+18],"#a2642f"); poly(g,[xx-18,y-12,xx+3,y-22,xx+5,y-2,xx-9,y+4],"#c98a50"); } }
  g.fillStyle="#f4eee2"; g.fillRect(240-RW-8,E.T-20,RW*2+16,E.B-E.T+40); for(let y=E.T-60+m(60);y<E.B;y+=60){ g.fillStyle="#c22f3d"; g.fillRect(240-RW-8,y,8,30); g.fillRect(240+RW,y,8,30); } g.fillStyle="#42434f"; g.fillRect(240-RW,E.T-20,RW*2,E.B-E.T+40); g.fillStyle="#f4eee2"; for(let y=E.T-90+m(90);y<E.B;y+=90) for(const l of [148,240,332]) rr(g,l-3,y,6,44,3,"#f4eee2");
  for(const c of coins){ const w=Math.abs(Math.cos(E.t*4)); g.fillStyle="#c98a10"; g.beginPath(); g.ellipse(c.x,c.y+2,15*w+2,16,0,0,TAU); g.fill(); g.fillStyle="#ffd35c"; g.beginPath(); g.ellipse(c.x,c.y,15*w+1,15,0,0,TAU); g.fill(); }
  for(const c of cars){ g.save(); g.translate(c.x,c.y); car(g,c.c,c.k); g.restore(); }
  g.save(); g.translate(x,E.H-170); g.rotate(clamp((tx-x)*.006,-.25,.25)); if(E.state==="play"&&spd>480){ g.globalAlpha=.6; poly(g,[-14,42,-9,62+rnd(12),-4,42],"#ffb03a"); poly(g,[4,42,9,62+rnd(12),14,42],"#ffb03a"); g.globalAlpha=1; } car(g,"#d8394a",0); g.fillStyle="#fff"; g.fillRect(-5,-41,4,20); g.fillRect(1,-41,4,20); g.fillRect(-5,28,4,12); g.fillRect(1,28,4,12); g.restore();
  if(spd>520){ g.strokeStyle="#ffffff30"; g.lineWidth=2; for(let i=0;i<10;i++){ const xx=60+(i*83%360), yy=((i*191+dist*1.6)%(E.B-E.T))+E.T; g.beginPath(); g.moveTo(xx,yy); g.lineTo(xx,yy+50); g.stroke(); } }
 }
}); }
