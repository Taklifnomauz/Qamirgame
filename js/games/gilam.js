{ // UCHAR GILAM
let go,y,vy,ob,st,spd,dist,passed,held,next; const PX=130;
register({
 init(){ y=E.H*.42; vy=0; ob=[]; st=[]; spd=190; dist=0; passed=0; held=false; next=330; go=false; },
 down(){ held=go=true; sfx.whoosh(); }, lift(){ held=false; }, key(k){ if(k==="s"||k==="u"){ held=go=true; sfx.whoosh(); } }, keyUp(){ held=false; },
 idle(dt){ if(E.state==="over"){ vy+=1400*dt; y=Math.min(E.H-70,y+vy*dt); } else y=E.H*.36+Math.sin(E.t*2)*12; dist+=E.state==="over"?0:60*dt; },
 up(dt){
  if(!go){ dist+=60*dt; y=E.H*.42+Math.sin(E.t*3)*8; return; }
  held=held&&(E.isDown||E.keys.s||E.keys.u); dist+=spd*dt; vy+=(held?-1150:980)*dt; vy=clamp(vy,-400,460); y+=vy*dt; if(y<40){ y=40; vy=0; }
  next-=spd*dt; if(next<=0){ const gap=Math.max(168,250-passed*2.2), c=rnd(gap/2+90,E.H-gap/2-130); ob.push({x:E.R+80,c,gap,m:passed>14?rnd(0,45):0,p:rnd(TAU)}); if(Math.random()<.65) st.push({x:E.R+80+rnd(130,190),y:clamp(c+rnd(-120,120),110,E.H-150)}); next=Math.max(235,330-passed)*(.95+spd/1500); }
  for(const o of ob){ o.x-=spd*dt; o.cc=o.c+Math.sin(E.t*1.5+o.p)*o.m; if(!o.ok&&o.x<PX-34){ o.ok=true; passed++; E.add(1); sfx.good(passed%8); spd=Math.min(400,spd+4); } if(Math.abs(o.x-PX)<34+42&&(y-30<o.cc-o.gap/2||y+18>o.cc+o.gap/2)&&(Math.abs(o.x-PX)<64)) { E.burst(PX,y,["#c22f3d","#ffd35c"],24); return E.over(); } }
  for(const s of st){ s.x-=spd*dt; if(!s.g&&Math.hypot(s.x-PX,s.y-y+10)<48){ s.g=true; E.add(2); sfx.star(); E.pop("+2",s.x,s.y-20,"#ffd35c"); E.burst(s.x,s.y,"#ffd35c",10,{k:1,g:0}); } }
  ob=ob.filter(o=>o.x>E.L-90); st=st.filter(s=>!s.g&&s.x>E.L-40); if(y>E.H-72){ y=E.H-72; E.over(); }
 },
 draw(g){
  sky(g,"#1c1546","#5b2d72","#e0705a","#ffc06e"); for(let i=0;i<50;i++){ g.fillStyle="#fff"; g.globalAlpha=.3+.5*Math.abs(Math.sin(E.t+i)); g.fillRect(E.L+(i*197%1000)/1000*(E.R-E.L),E.T+(i*83%400),2,2); } g.globalAlpha=1;
  circ(g,360,170,60,"#ffe9b8"); circ(g,384,156,54,"#3a2163");
  const dome=(x,b,w,h,c)=>{ g.fillStyle=c; g.fillRect(x-w/2,b-h,w,h+60); g.beginPath(); g.moveTo(x-w*.42,b-h); g.bezierCurveTo(x-w*.62,b-h-w*.45,x-w*.2,b-h-w*.62,x,b-h-w*.86); g.bezierCurveTo(x+w*.2,b-h-w*.62,x+w*.62,b-h-w*.45,x+w*.42,b-h); g.fill(); };
  const lay=(k,gap,c,b,z)=>{ const o=dist*k%gap; for(let i=Math.floor((E.L+o)/gap)-1;i<(E.R+o)/gap+1;i++){ const id=((i+Math.floor(dist*k/gap))%7+7)%7, x=i*gap-o+gap/2; dome(x,b,z*(.7+id*.08),z*(.5+(id*3%5)*.16),c); if(id%3===0){ g.fillRect(x+z*.55,b-z*1.9,z*.17,z*2.4); circ(g,x+z*.635,b-z*1.93,z*.12,c); } } };
  lay(.12,150,"#8c3f6b",E.H-60,110); lay(.28,210,"#5a2558",E.H-30,120); g.fillStyle="#32143d"; g.fillRect(E.L-30,E.H-46,E.R-E.L+60,E.B-E.H+90);
  for(const o of ob){ const c=o.cc==null?o.c:o.cc, a=c-o.gap/2, b=c+o.gap/2, w=34; const q=g.createLinearGradient(o.x-w,0,o.x+w,0); q.addColorStop(0,"#0f6d74"); q.addColorStop(.35,"#46c3bd"); q.addColorStop(1,"#0b4d5a"); const br=g.createLinearGradient(o.x-w,0,o.x+w,0); br.addColorStop(0,"#9c6335"); br.addColorStop(.35,"#e8b877"); br.addColorStop(1,"#7a4522");
   // pastki minora
   g.fillStyle=br; g.fillRect(o.x-w+6,b+46,w*2-12,E.B-b); for(let yy=b+70;yy<E.B;yy+=54){ g.fillStyle="#1c8d93"; g.fillRect(o.x-w+6,yy,w*2-12,9); for(let k=0;k<4;k++) poly(g,[o.x-21+k*14,yy+16,o.x-15+k*14,yy+24,o.x-21+k*14,yy+32,o.x-27+k*14,yy+24],"#1c8d9388"); }
   g.fillStyle=q; g.beginPath(); g.moveTo(o.x-w+4,b+38); g.bezierCurveTo(o.x-w-8,b+12,o.x-10,b+12,o.x,b); g.bezierCurveTo(o.x+10,b+12,o.x+w+8,b+12,o.x+w-4,b+38); g.fill(); rr(g,o.x-w,b+36,w*2,12,4,"#ffd35c");
   // yuqoridagi osma chiroq
   g.strokeStyle="#ffd35c"; g.lineWidth=5; g.beginPath(); g.moveTo(o.x,E.T-10); g.lineTo(o.x,a-70); g.stroke(); g.fillStyle="#ffcf5a22"; circ(g,o.x,a-36,62,"#ffcf5a22"); poly(g,[o.x-14,a-74,o.x+14,a-74,o.x+w-4,a-48,o.x+w-10,a-14,o.x,a,o.x-w+10,a-14,o.x-w+4,a-48],"#b3202e"); poly(g,[o.x-7,a-66,o.x+7,a-66,o.x+17,a-46,o.x+12,a-20,o.x,a-11,o.x-12,a-20,o.x-17,a-46],"#ffe28a"); for(let yy=a-110;yy>E.T-30;yy-=60) circ(g,o.x,yy,8,"#c22f3d");
  }
  for(const s of st) star(g,s.x,s.y+Math.sin(E.t*4+s.x*.01)*4,17,"#ffd35c",Math.sin(E.t*2)*.3);
  // gilam
  const tilt=clamp(vy/1100,-.35,.35); g.save(); g.translate(PX,y); g.rotate(tilt); const N=14, wv=i=>Math.sin(E.t*9-i*.6)*4*(1-i/N*.6)+6; for(let i=0;i<N;i++){ const x=-56+i*8; g.fillStyle=i===0||i===N-1?"#ffd35c":["#c22f3d","#a32a3a","#1f7f7b"][i%3]; g.beginPath(); g.moveTo(x,wv(i)); g.lineTo(x+8.5,wv(i+1)); g.lineTo(x+8.5,wv(i+1)+9); g.lineTo(x,wv(i)+9); g.fill(); } g.strokeStyle="#ffd35c"; g.lineWidth=2; for(let k=0;k<4;k++){ g.beginPath(); g.moveTo(-56,wv(0)+k*3); g.lineTo(-68,wv(-1)+k*4-1); g.stroke(); }
  qamir(g,4,-16,23,{lx:1,ly:clamp(vy/300,-1,1),dead:E.state==="over"}); g.restore(); if(!go&&E.state==="play") txt(g,"Bosib tur",240,E.H*.6,26,"#fff","#32143d");
 }
}); }
