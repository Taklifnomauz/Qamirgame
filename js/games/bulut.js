{ // BULUTDA SAKRASH
let x,y,vx,vy,pl,cam,tp,tx,st,sq,sc0; const JV=780;
function gen(){ while(tp<cam+E.H+200){ const d=clamp(tp/14000,0,1); tp+=rnd(62,92+d*62); const r=Math.random(); const t=tp<500?0:r<.12+d*.2?1:r<.2+d*.38?2:r>.94?3:0; pl.push({x:rnd(62,418),y:tp,t,p:rnd(TAU),w:lerp(50,37,d)}); if(t===2) pl.push({x:rnd(62,418),y:tp+rnd(18,40),t:0,p:0,w:lerp(48,37,d)}); if(Math.random()<.2) st.push({x:rnd(50,430),y:tp+48}); } }
const Y=v=>E.H-90-(v-cam);
register({
 init(){ x=tx=240; y=60; vx=0; vy=JV; cam=0; tp=0; sq=0; sc0=0; st=[]; pl=[{x:240,y:0,t:0,p:0,w:80}]; gen(); }, down(a){ this.o=tx-a; }, move(a){ if(E.isDown||true) tx=E.isDown?a+(this.o||0)*0:tx; }, 
 idle(dt){ if(E.state==="over") { vy-=1500*dt; y+=vy*dt; } else { y=60+Math.abs(Math.sin(E.t*3))*70; } },
 up(dt){
  const k=(E.keys.r?1:0)-(E.keys.l?1:0); if(k){ vx=lerp(vx,k*430,dt*9); x+=vx*dt; tx=x; } else { const o=x; x=lerp(x,tx,1-Math.pow(.0004,dt)); vx=(x-o)/dt||0; } if(x<-20){ x=500; tx=x; } if(x>500){ x=-20; tx=x; }
  const oy=y; vy-=1500*dt; y+=vy*dt; sq=Math.max(0,sq-dt*5);
  for(const p of pl){ if(p.t===1) p.xx=p.x+Math.sin(E.t*1.6+p.p)*70; else p.xx=p.x; if(p.dead){ p.fy=(p.fy||0)+dt*400; continue; } if(vy<0&&oy>=p.y+24&&y<=p.y+30&&Math.abs(x-p.xx)<p.w+15){ y=p.y+28; vy=p.t===3?JV*1.75:JV; sq=1; if(p.t===2){ p.dead=1; noise(900,.12,.25); } if(p.t===3){ sfx.star(); E.burst(x,Y(p.y),"#ffd35c",14,{k:1}); } else tone(330,520,.12,.18,"triangle"); E.burst(x,Y(p.y),"#fff",5,{k:2,v:90,g:0}); break; } }
  for(const s of st) if(!s.d&&Math.hypot(s.x-x,s.y-y)<44){ s.d=1; E.add(25); sfx.star(); E.pop("+25",s.x,Y(s.y),"#ffd35c"); E.burst(s.x,Y(s.y),"#ffd35c",10,{k:1,g:0}); }
  cam=Math.max(cam,y-E.H*.42); gen(); pl=pl.filter(p=>p.y>cam-130&&!(p.fy>900)); st=st.filter(s=>!s.d&&s.y>cam-60); const h=Math.floor(cam/10); if(h>sc0){ E.add(h-sc0); sc0=h; } if(y<cam-120) E.over();
 },
 draw(g){
  const k=clamp(cam/16000,0,1), m=(a,b,c)=>{ const q=k<.5?[a,b,k*2]:[b,c,k*2-1]; return "rgb("+q[0].map((v,i)=>Math.round(lerp(v,q[1][i],q[2])))+")"; }; sky(g,m([58,156,220],[232,110,120],[12,12,50]),m([196,236,246],[255,206,140],[74,44,120])); circ(g,372,190+cam*.01,46,"#fff3cc");
  for(let i=0;i<60;i++){ g.globalAlpha=Math.max(0,k*2-1)*.9; g.fillStyle="#fff"; g.fillRect(E.L+(i*317%1000)/1000*(E.R-E.L),(i*131)%E.H,2.4,2.4); } g.globalAlpha=1;
  for(const [z,c,h] of [[.05,"#6fa3b8",190],[.1,"#4d8a86",120]]){ g.fillStyle=c; g.beginPath(); const b=E.H+cam*z; g.moveTo(E.L-40,E.B+60); for(let x0=E.L-40,i=0;x0<=E.R+90;x0+=70,i++) g.lineTo(x0,b-h*(i%2?1.2:.5)-(i*37%50)); g.lineTo(E.R+90,E.B+60); g.fill(); }
  for(let i=0;i<9;i++){ const yy=((i*173+cam*.25)%(E.H+200))-100, xx=((i*241+E.t*(6+i%3*5))%(E.R-E.L+260))+E.L-130; g.fillStyle="#ffffff38"; g.beginPath(); g.ellipse(xx,yy,70,18,0,0,TAU); g.ellipse(xx-16,yy-14,34,22,0,0,TAU); g.fill(); }
  for(const p of pl){ const X=p.xx==null?p.x:p.xx, yy=Y(p.y)+(p.fy||0), w=p.w, c=p.t===2?["#b9a7c4","#8f7ba0"]:p.t===1?["#d6f3ff","#8fcbe6"]:p.t===3?["#fff2bf","#ffc53d"]:["#ffffff","#c3dbec"]; g.globalAlpha=p.dead?Math.max(0,1-(p.fy||0)/300):1; g.fillStyle=c[1]; g.beginPath(); g.ellipse(X,yy+9,w,14,0,0,TAU); g.fill(); g.fillStyle=c[0]; g.beginPath(); g.ellipse(X,yy+3,w,13,0,0,TAU); g.ellipse(X-w*.45,yy-3,w*.38,14,0,0,TAU); g.ellipse(X+w*.4,yy-2,w*.42,13,0,0,TAU); g.ellipse(X,yy-6,w*.42,14,0,0,TAU); g.fill(); if(p.t===2){ g.strokeStyle="#6a5a80"; g.lineWidth=3; g.beginPath(); g.moveTo(X-12,yy-12); g.lineTo(X-2,yy); g.lineTo(X-8,yy+8); g.lineTo(X+6,yy+18); g.stroke(); } if(p.t===3) star(g,X,yy-6,12,"#e8780f"); if(p.t===1) poly(g,[X-w+4,yy+4,X-w+15,yy-4,X-w+15,yy+12],"#4d9cc0"),poly(g,[X+w-4,yy+4,X+w-15,yy-4,X+w-15,yy+12],"#4d9cc0"); g.globalAlpha=1; }
  for(const s of st) star(g,s.x,Y(s.y),15,"#ffb81f",Math.sin(E.t*3+s.x)*.3);
  const st0=clamp(vy/2600,-.16,.2); qamir(g,x,Y(y),29,{sx:1-st0+sq*.22,sy:1+st0-sq*.25,a:clamp(vx/2200,-.25,.25),lx:clamp(vx/250,-1,1),ly:vy>0?-1:1,dead:E.state==="over"});
 }
}); }
