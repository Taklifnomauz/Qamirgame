{ // MARVARID
const NX=7,NY=8,Z=64,BX=16; let a,by,sel,ph,tm,en,combo,sw,hint; const CO=["#e0344c","#ffb81f","#22a878","#2f86e0","#a24fd6","#f0ead9"];
const X=c=>BX+c*Z+Z/2,Y=r=>by+r*Z+Z/2; const gem=(v,r,c)=>({v,x:X(c),y:Y(r),s:1});
const jewel=v=>spr("g"+v,64,64,x=>{ x.translate(32,33); const P=[[0,-24,21,-12,21,12,0,24,-21,12,-21,-12],[0,-26,24,0,0,26,-24,0],[-14,-22,14,-22,23,0,14,22,-14,22,-23,0],[-20,-20,20,-20,20,20,-20,20],[0,-25,24,-7,15,21,-15,21,-24,-7],null][v]; const sh=(k,c)=>{ if(P) poly(x,P.map(q=>q*k),c); else circ(x,0,0,24*k,c); }; x.save(); x.translate(0,4); sh(1,"#0005"); x.restore(); x.lineJoin="round"; sh(1,CO[v]); x.strokeStyle=CO[v]; x.lineWidth=5; x.stroke(); x.save(); x.clip(); x.fillStyle="#0003"; x.fillRect(-32,4,64,32); x.fillStyle="#ffffff40"; x.fillRect(-32,-32,32,36); x.restore(); sh(.6,CO[v]); x.save(); x.clip(); const q=x.createLinearGradient(-14,-16,12,16); q.addColorStop(0,"#ffffffcc"); q.addColorStop(.6,"#ffffff11"); x.fillStyle=q; x.fillRect(-30,-30,60,60); x.restore(); x.fillStyle="#fffd"; x.beginPath(); x.ellipse(-9,-13,5,3,-.6,0,TAU); x.fill(); });
function match(){ const m=new Set(); for(let r=0;r<NY;r++) for(let c=0;c<NX;c++){ const v=a[r][c]&&a[r][c].v; if(v==null) continue; let k=1; while(c+k<NX&&a[r][c+k]&&a[r][c+k].v===v) k++; if(k>2) for(let i=0;i<k;i++) m.add(r*10+c+i); k=1; while(r+k<NY&&a[r+k][c]&&a[r+k][c].v===v) k++; if(k>2) for(let i=0;i<k;i++) m.add((r+i)*10+c); } return m; }
const swap=(p,q)=>{ const t=a[p[0]][p[1]]; a[p[0]][p[1]]=a[q[0]][q[1]]; a[q[0]][q[1]]=t; };
function moves(){ for(let r=0;r<NY;r++) for(let c=0;c<NX;c++) for(const [y,x] of [[r,c+1],[r+1,c]]) if(y<NY&&x<NX){ swap([r,c],[y,x]); const n=match().size; swap([r,c],[y,x]); if(n) return [[r,c],[y,x]]; } return null; }
function fresh(){ do { a=Array.from({length:NY},(_,r)=>Array.from({length:NX},(_,c)=>gem(rint(0,5),r,c))); for(let i=0;i<60;i++){ const m=match(); if(!m.size) break; for(const k of m) a[k/10|0][k%10].v=rint(0,5); } } while(match().size||!moves()); a.forEach((q,r)=>q.forEach(o=>o.y-=E.H*.7+r*0)); }
function trySwap(p,q){ if(ph!=="idle"||q[0]<0||q[1]<0||q[0]>=NY||q[1]>=NX) return; swap(p,q); sw=[p,q]; ph="swap"; tm=.16; combo=0; sel=null; hint=0; sfx.tick(); }
const cell=(x,y)=>{ const c=Math.floor((x-BX)/Z),r=Math.floor((y-by)/Z); return r>=0&&c>=0&&r<NY&&c<NX?[r,c]:null; };
register({
 init(){ by=Math.round((E.H-NY*Z)/2)+34; sel=null; ph="fall"; tm=.55; en=1; combo=0; hint=0; fresh(); },
 down(x,y){ const c=cell(x,y); if(!c) return; if(sel&&Math.abs(sel[0]-c[0])+Math.abs(sel[1]-c[1])===1) return trySwap(sel,c); sel=c; this.s=[x,y,c]; }, move(x,y){ if(!E.isDown||!this.s) return; const [a0,b0,c]=this.s,dx=x-a0,dy=y-b0; if(Math.max(Math.abs(dx),Math.abs(dy))>22){ this.s=null; trySwap(c,Math.abs(dx)>Math.abs(dy)?[c[0],c[1]+Math.sign(dx)]:[c[0]+Math.sign(dy),c[1]]); } }, lift(){ this.s=null; },
 up(dt){
  for(let r=0;r<NY;r++) for(let c=0;c<NX;c++){ const o=a[r][c]; if(!o) continue; const k=1-Math.pow(1e-7,dt*(ph==="swap"?1.6:.9)); o.x=lerp(o.x,X(c),k); o.y=lerp(o.y,Y(r),k); }
  hint+=dt; en-=dt*(.028+Math.min(.075,E.t*.00034)); E.bar(en); if(en<=0) return E.over(); if(ph==="idle") return; if((tm-=dt)>0) return;
  const m=match(); if(!m.size){ if(ph==="swap"){ swap(...sw); ph="back"; tm=.16; sfx.bad(); return; } ph="idle"; if(!moves()){ E.pop("Aralashtirildi",240,by-20); fresh(); ph="fall"; tm=.6; } return; }
  if(ph==="back"){ ph="idle"; return; }
  combo++; const n=m.size*10*combo+(m.size>3?(m.size-3)*20:0); E.add(n); en=Math.min(1,en+.035*m.size*(1+combo*.15)/(1+E.t*.004)); let sx=0,sy=0; for(const k of m){ const r=k/10|0,c=k%10; sx+=X(c); sy+=Y(r); E.burst(X(c),Y(r),[CO[a[r][c].v],"#fff"],6,{g:200}); a[r][c]=null; } E.pop((combo>1?combo+"× ":"")+"+"+n,sx/m.size,sy/m.size,"#ffd35c"); sfx.good(combo*2+m.size-3); if(m.size>4||combo>2) E.shake(6);
  for(let c=0;c<NX;c++){ let w=NY-1; for(let r=NY-1;r>=0;r--) if(a[r][c]){ const o=a[r][c]; a[r][c]=null; a[w--][c]=o; } let k=1; for(;w>=0;w--){ a[w][c]=gem(rint(0,5),w,c); a[w][c].y=by-Z*(k++-.5); } } ph="fall"; tm=.34;
 },
 draw(g){
  sky(g,"#0d5257","#12797a","#1f9c8c"); for(let r=0;r<12;r++) for(let x=E.L-60+(r%2)*70;x<E.R+80;x+=140){ const y=E.T+r*96; g.fillStyle="#ffffff0c"; for(let i=0;i<4;i++){ g.save(); g.translate(x,y); g.rotate(i*Math.PI/2); g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(26,-26,0,-52); g.quadraticCurveTo(-26,-26,0,0); g.fill(); g.restore(); } }
  rr(g,BX-8,by-4,NX*Z+16,NY*Z+18,20,"#0005"); rr(g,BX-8,by-8,NX*Z+16,NY*Z+16,20,"#ffd35c"); rr(g,BX-4,by-4,NX*Z+8,NY*Z+8,16,"#083b45"); for(let r=0;r<NY;r++) for(let c=0;c<NX;c++) if((r+c)%2) { g.fillStyle="#ffffff0d"; g.fillRect(BX+c*Z,by+r*Z,Z,Z); }
  if(sel) rr(g,BX+sel[1]*Z+2,by+sel[0]*Z+2,Z-4,Z-4,12,"#ffffff55"); const h=hint>5&&ph==="idle"?moves():null; g.save(); g.beginPath(); g.rect(BX-4,by-4,NX*Z+8,NY*Z+8); g.clip(); a.forEach((q,r)=>q.forEach((o,c)=>{ if(o) put(g,jewel(o.v),o.x,o.y,0,h&&h.some(p=>p[0]===r&&p[1]===c)?1+.1*Math.sin(E.t*9):.95); })); g.restore();
 }
}); }
