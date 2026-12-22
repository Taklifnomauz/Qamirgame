{ // YULDUZ JANGI
let x,y,shots,foes,bul,pw,life,inv,cd,gun,tm,wave,kills,off;
function ship(g,s=1){ g.save(); g.scale(s,s); const f=12+Math.sin(E.t*40)*5; poly(g,[-9,24,0,30+f,9,24],"#ffb03a"); poly(g,[-5,24,0,26+f*.6,5,24],"#fff3b0"); poly(g,[-32,20,-9,-4,-9,22],"#a32a3a"); poly(g,[32,20,9,-4,9,22],"#a32a3a"); g.fillStyle="#f4eee2"; g.beginPath(); g.moveTo(0,-34); g.bezierCurveTo(15,-14,14,8,11,25); g.lineTo(-11,25); g.bezierCurveTo(-14,8,-15,-14,0,-34); g.fill(); g.fillStyle="#1f7f9b"; g.beginPath(); g.ellipse(0,-7,6.5,10,0,0,TAU); g.fill(); circ(g,-2,-11,2.4,"#cfF4ff"); g.fillStyle="#ffd35c"; g.fillRect(-11,13,22,5); g.restore(); }
const FO={ a:{h:1,r:21,p:10}, b:{h:3,r:26,p:25}, c:{h:2,r:22,p:20}, K:{h:46,r:62,p:300} };
function foe(t,fx){ const m=1+wave*.09; foes.push({t,x:fx==null?rnd(50,430):fx,y:-50,h:Math.ceil(FO[t].h*(t==="K"?1+wave*.12:1)),mh:0,v:(t==="b"?70:t==="K"?50:115)*m,p:rnd(TAU),s:rnd(1,2.4)}); const f=foes[foes.length-1]; f.mh=f.h; }
function boom(f){ E.burst(f.x,f.y,["#ffd35c","#ff7a3a","#fff"],f.t==="K"?60:16,{g:0,k:2,s:f.t==="K"?18:12,v:f.t==="K"?420:240}); E.add(FO[f.t].p); kills++; noise(600,.18,.35); if(f.t==="K"){ E.shake(14); sfx.level(); pw.push({x:f.x,y:f.y,t:"jon"}); } else if(Math.random()<.1) pw.push({x:f.x,y:f.y,t:Math.random()<.75?"kuch":"jon"}); }
function hurt(){ if(inv>0) return; life--; E.lives(life); inv=1.8; gun=Math.max(1,gun-1); E.burst(x,y,["#ff7a3a","#fff"],26,{g:0,k:2}); if(life<=0) E.over(); else { sfx.bad(); E.shake(11); } }
register({
 init(){ x=240; y=E.H-140; shots=[];foes=[];bul=[];pw=[]; life=3; inv=1; cd=0; gun=1; tm=0; wave=0; kills=0; off=null; E.lives(3); },
 down(a,b){ off=[x-a,y-b]; }, move(a,b){ if(off&&E.isDown){ x=clamp(a+off[0],24,456); y=clamp(b+off[1],120,E.H-46); } },
 up(dt){
  const k=E.keys; x=clamp(x+((k.r?1:0)-(k.l?1:0))*380*dt,24,456); y=clamp(y+((k.d?1:0)-(k.u?1:0))*340*dt,120,E.H-46); inv=Math.max(0,inv-dt);
  if((cd-=dt)<=0){ cd=.17; const n=gun; for(let i=0;i<n;i++) shots.push({x:x+(i-(n-1)/2)*15,y:y-32,vx:(i-(n-1)/2)*42}); tone(900,300,.05,.04,"square"); }
  const boss=foes.some(f=>f.t==="K"); if((tm-=dt)<=0&&!boss){ wave++; if(wave%8===0){ foe("K",240); E.pop("Boshliq keldi!",240,E.H*.35,"#ff9d7a"); } else { const r=Math.random(); if(r<.4) for(let i=0;i<Math.min(6,3+(wave>>2));i++) foe("a",70+i*340/Math.min(5,2+(wave>>2))); else if(r<.7){ foe("b"); foe("a"); } else { foe("c"); if(wave>4) foe("c"); } } tm=Math.max(.75,2.3-wave*.055); }
  for(const s of shots){ s.y-=760*dt; s.x+=s.vx*dt; for(const f of foes) if(f.h>0&&!s.d&&Math.hypot(s.x-f.x,s.y-f.y)<FO[f.t].r+5){ s.d=1; f.f=1; if(--f.h<=0) boom(f); } } shots=shots.filter(s=>!s.d&&s.y>-20);
  for(const f of foes){ f.f=Math.max(0,(f.f||0)-dt*8); if(f.t==="K"){ f.y=Math.min(190,f.y+f.v*dt); f.x=240+Math.sin(E.t*.8)*150; } else { f.y+=f.v*dt; if(f.t==="c") f.x+=Math.sin(E.t*3+f.p)*170*dt; if(f.t==="a") f.x+=Math.cos(E.t*2+f.p)*40*dt; }
   if(f.t!=="a"&&(f.s-=dt)<=0&&f.y<E.H*.65){ f.s=f.t==="K"?.75:Math.max(1,2.5-wave*.04); const n=f.t==="K"?3:1, a=Math.atan2(y-f.y,x-f.x); for(let i=0;i<n;i++) bul.push({x:f.x,y:f.y,a:a+(i-(n-1)/2)*.32,v:Math.min(330,190+wave*5)}); }
   if(Math.hypot(f.x-x,f.y-y)<FO[f.t].r+16&&f.h>0){ if(f.t!=="K") f.h=0; hurt(); if(E.state!=="play") return; } } foes=foes.filter(f=>f.h>0&&f.y<E.B+60);
  for(const b of bul){ b.x+=Math.cos(b.a)*b.v*dt; b.y+=Math.sin(b.a)*b.v*dt; if(Math.hypot(b.x-x,b.y-y)<18){ b.d=1; hurt(); if(E.state!=="play") return; } } bul=bul.filter(b=>!b.d&&b.y<E.B+20&&b.x>E.L-20&&b.x<E.R+20&&b.y>-40);
  for(const p of pw){ p.y+=120*dt; if(Math.hypot(p.x-x,p.y-y)<38){ p.d=1; sfx.star(); if(p.t==="kuch"){ gun=Math.min(5,gun+1); E.pop("Kuch +1",x,y-40,"#ffd35c"); } else { life=Math.min(5,life+1); E.lives(life); E.pop("Jon +1",x,y-40,"#ff9d9d"); } } } pw=pw.filter(p=>!p.d&&p.y<E.B+30);
 },
 draw(g){
  sky(g,"#120a35","#2a1258","#5a1d63"); const nb=(a,b,r,c)=>{ const q=g.createRadialGradient(a,b,0,a,b,r); q.addColorStop(0,c); q.addColorStop(1,c.slice(0,7)+"00"); g.fillStyle=q; g.fillRect(a-r,b-r,r*2,r*2); }; nb(90,E.H*.3,300,"#c0397a66"); nb(410,E.H*.68,320,"#2a7fc666");
  for(let i=0;i<110;i++){ const d=1+i%3, yy=((i*137+E.t*40*d)%(E.B-E.T+40))+E.T-20; g.globalAlpha=.35+d*.2; g.fillStyle="#fff"; g.fillRect(E.L+(i*311%1000)/1000*(E.R-E.L),yy,d*.9,d*(1+d)); } g.globalAlpha=1;
  circ(g,80,E.H*.2,46,"#e08a4b"); g.strokeStyle="#ffd79a"; g.lineWidth=7; g.beginPath(); g.ellipse(80,E.H*.2,76,17,-.35,-.25,Math.PI+.25); g.stroke();
  for(const s of shots){ rr(g,s.x-6,s.y-14,12,28,6,"#ffd35c44"); rr(g,s.x-2.5,s.y-11,5,22,2.5,"#fff3b0"); }
  for(const f of foes){ g.save(); g.translate(f.x,f.y); const w=Math.sin(E.t*10+f.p)*.25;
   if(f.t==="a"){ g.fillStyle="#2fae8a"; for(const s of [-1,1]){ g.save(); g.scale(s,1); g.rotate(w); g.beginPath(); g.moveTo(6,-4); g.quadraticCurveTo(38,-26,30,12); g.quadraticCurveTo(18,4,6,8); g.fill(); g.restore(); } circ(g,0,0,15,"#1c7b67"); circ(g,-5,3,4,"#fff"); circ(g,5,3,4,"#fff"); circ(g,-5,5,2,"#c22f3d"); circ(g,5,5,2,"#c22f3d"); }
   else if(f.t==="b"){ poly(g,[0,28,-28,4,-22,-20,22,-20,28,4],"#7a4bb0"); poly(g,[0,18,-16,2,-13,-11,13,-11,16,2],"#b58ae6"); circ(g,0,2,7,"#ffd35c"); }
   else if(f.t==="c"){ g.save(); g.rotate(E.t*3); star(g,0,0,26,"#d8394a"); g.restore(); circ(g,0,0,10,"#ffb3a6"); circ(g,0,0,5,"#1b1a26"); }
   else { g.fillStyle="#4a1c58"; g.beginPath(); g.ellipse(0,10,82,30,0,0,TAU); g.fill(); circ(g,0,-6,50,"#c22f3d"); g.fillStyle="#7d1a30"; g.beginPath(); g.ellipse(0,14,82,20,0,0,Math.PI); g.fill(); for(let i=-3;i<4;i++) circ(g,i*22,17-Math.abs(i)*2,6,(E.t*6+i|0)%2?"#ffd35c":"#fff"); circ(g,-17,-14,11,"#fff"); circ(g,17,-14,11,"#fff"); circ(g,-15,-10,5,"#1b1a26"); circ(g,15,-10,5,"#1b1a26"); rr(g,-52,-76,104,9,4,"#0008"); rr(g,-50,-74,100*f.h/f.mh,5,2,"#ff5340"); }
   if(f.f){ g.globalAlpha=f.f*.7; circ(g,0,0,FO[f.t].r,"#fff"); } g.restore(); }
  for(const b of bul){ circ(g,b.x,b.y,10,"#ff534044"); circ(g,b.x,b.y,6,"#ff7a5a"); circ(g,b.x,b.y,3,"#fff"); }
  for(const p of pw){ circ(g,p.x,p.y,21,p.t==="kuch"?"#ffd35c":"#ff6f7d"); circ(g,p.x,p.y,17,"#1b1a26"); if(p.t==="kuch") star(g,p.x,p.y,11,"#ffd35c",E.t*3); else { g.font="22px sans-serif"; g.textAlign="center"; g.textBaseline="middle"; g.fillStyle="#ff6f7d"; g.fillText("♥",p.x,p.y+1); } }
  if(E.state!=="over"&&!(inv>0&&E.t*14%2<1)){ g.save(); g.translate(x,y); ship(g); g.restore(); }
 }
}); }
