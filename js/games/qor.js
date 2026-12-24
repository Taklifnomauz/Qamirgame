{ // QOR OTISHMA
let foes, balls, left, wait, cool, combo;
const spawn=()=>{ const gift=Math.random()<.12, friend=!gift&&Math.random()<.14; foes.push({x:rint(60,420),y:rint(180,600),k:gift?"g":friend?"q":"s",l:clamp(2.4-E.score/900,1.1,2.4),a:0}); };
function throwAt(x,y){ if(E.state!=="play"||cool>0) return; cool=.25; balls.push({x,y,t:0}); sfx.whoosh(); }
function land(b){ const f=foes.find(f=>Math.hypot(f.x-b.x,f.y-b.y)<52); E.burst(b.x,b.y,"#fff",14,{g:500});
  if(!f){ combo=0; return; } foes.splice(foes.indexOf(f),1);
  if(f.k==="q"){ combo=0; left-=5; E.pop("−5 soniya",f.x,f.y-40,"#ff8a8a"); sfx.bad(); E.shake(8); return; }
  const n=f.k==="g"?30:10; combo++; E.add(n); E.pop("+"+n,f.x,f.y-40,"#ffd35c"); sfx.good(combo); }
function man(g,f){ const k=Math.min(1,f.a*5); g.save(); g.translate(f.x,f.y); g.scale(k,k);
  if(f.k==="q") qamir(g,0,0,36);
  else if(f.k==="g"){ rr(g,-28,-22,56,50,8,"#e0356f"); rr(g,-6,-22,12,50,2,"#ffd35c"); rr(g,-32,-30,64,14,5,"#ff5c8d"); star(g,0,-36,12,"#ffd35c"); }
  else { circ(g,0,18,30,"#eef6ff"); circ(g,0,-18,21,"#fff"); circ(g,-7,-23,3,"#1b1a26"); circ(g,7,-23,3,"#1b1a26"); poly(g,[0,-17,20,-13,0,-9],"#ff8a1f"); rr(g,-17,-50,34,16,4,"#2a336b"); rr(g,-24,-37,48,6,3,"#2a336b"); rr(g,-20,-2,40,9,4,"#d6246e"); }
  g.restore(); }
register({
 init(){ foes=[]; balls=[]; left=45; wait=0; cool=0; combo=0; },
 down:throwAt,
 up(dt){ left-=dt; cool-=dt; wait-=dt; if(wait<=0&&foes.length<4){ spawn(); wait=clamp(.8-E.score/2000,.4,.8); }
  for(const f of foes){ f.a+=dt; f.l-=dt; } foes=foes.filter(f=>f.l>0);
  for(const b of balls){ b.t+=dt*5; if(b.t>=1) land(b); } balls=balls.filter(b=>b.t<1);
  E.bar(clamp(left/45,0,1)); E.note("❄ "+Math.max(0,Math.ceil(left))); if(left<=0) E.over(); },
 idle(){},
 draw(g){
  sky(g,"#0a0f24","#1d2a63","#4a6fb5");
  for(let i=0;i<60;i++) circ(g,(i*137)%480,E.T+((i*91+E.t*(20+i%4*12))%(E.B-E.T)),1+i%3,"#ffffffaa");
  for(const [x,h] of [[40,190],[130,130],[350,150],[450,210]]) for(let j=0;j<3;j++) poly(g,[x-55+j*12,E.B-90-j*h/4,x,E.B-90-h*(.5+j*.25),x+55-j*12,E.B-90-j*h/4],"#14365a");
  rr(g,-40,E.B-110,560,150,[60,60,0,0],"#dcecff");
  for(const f of foes) man(g,f);
  for(const b of balls) circ(g,lerp(240,b.x,b.t),lerp(E.B-20,b.y,b.t),lerp(30,12,b.t),"#fff");
 }
}); }
