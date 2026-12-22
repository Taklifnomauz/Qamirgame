{ // PUFAK OTAR
const R=22, RH=R*1.73, NC=10, CO=["#d8394a","#ffb81f","#27a878","#2f86dd","#9a4fd0","#f4f0e6"]; let grid,off,ball,cur,nxt,ang,shots,lim,fall,sh,par,anim; const Y0=112, GX=()=>E.H-88, MX=9;
const cx=(r,c)=>MX+R+c*R*2+((r+par)%2?R:0), cy=r=>Y0+R+r*RH-anim; const nc=()=>Math.min(6,4+Math.floor(E.score/2500)); const row=()=>Array.from({length:NC},()=>rint(0,nc()-1));
const colors=()=>{ const s=[...new Set(grid.flat().filter(v=>v>=0))]; return s.length?pick(s):0; };
function nb(r,c){ const o=(r+par)%2; return [[r,c-1],[r,c+1],[r-1,c-1+o],[r-1,c+o],[r+1,c-1+o],[r+1,c+o]].filter(([a,b])=>a>=0&&b>=0&&b<NC&&grid[a]&&grid[a][b]>=0); }
function flood(s,ok){ const seen=new Set(), q=[...s]; q.forEach(p=>seen.add(p[0]*50+p[1])); while(q.length){ const [r,c]=q.pop(); for(const [a,b] of nb(r,c)) if(!seen.has(a*50+b)&&ok(a,b)){ seen.add(a*50+b); q.push([a,b]); } } return seen; }
function bub(g,x,y,v,k=1){ put(g,spr("p"+v,54,54,s=>{ const q=s.createRadialGradient(20,18,2,27,27,22); q.addColorStop(0,"#fff"); q.addColorStop(.28,CO[v]); q.addColorStop(1,CO[v]); circ(s,27,27,21.5); s.fillStyle=q; s.fill(); s.save(); s.clip(); circ(s,27,20,30); s.fillStyle="#0000"; s.strokeStyle="#0003"; s.lineWidth=9; circ(s,24,22,29); s.stroke(); s.restore(); s.fillStyle="#ffffffb0"; s.beginPath(); s.ellipse(19,17,6,4,-.7,0,TAU); s.fill(); }),x,y,0,k); }
function land(){ let best,bd=1e9; for(let r=0;r<grid.length+1;r++) for(let c=0;c<NC;c++){ if(grid[r]&&grid[r][c]>=0) continue; const d=Math.hypot(cx(r,c)-ball.x,cy(r)-ball.y); if(d<bd&&(r===0||nb(r,c).length)){ bd=d; best=[r,c]; } } const [r,c]=best, v=ball.v; ball=null; if(!grid[r]) grid[r]=Array(NC).fill(-1); grid[r][c]=v; sfx.hit();
 const s=flood([[r,c]],(a,b)=>grid[a][b]===v); if(s.size>=3){ let i=0; for(const k of s){ const a=k/50|0,b=k%50; grid[a][b]=-1; E.burst(cx(a,b),cy(a),CO[v],7,{k:2,g:200}); sfx.good(i++); } let n=s.size*10; const top=[]; grid[0].forEach((q,b)=>{ if(q>=0) top.push([0,b]); }); const keep=flood(top,()=>true); let f=0; grid.forEach((q,a)=>q.forEach((w,b)=>{ if(w>=0&&!keep.has(a*50+b)){ f++; grid[a][b]=-1; fall.push({x:cx(a,b),y:cy(a),v:w,vx:rnd(-90,90),vy:-80}); } })); n+=f*20+(f>4?f*10:0); E.add(n); E.pop("+"+n,cx(r,c),cy(r),"#ffd35c"); if(f>4) E.shake(7); } else if(--sh<=0){ push(); }
 while(grid.length&&grid[grid.length-1].every(q=>q<0)) grid.pop(); if(grid.length<4) while(grid.length<6) push(); if(grid.length*RH+Y0>GX()-70) E.over(); }
function push(){ grid.unshift(row()); par^=1; anim+=RH; lim=Math.max(2,lim-.25); sh=Math.round(lim); }
const aim=(x,y)=>{ ang=clamp(Math.atan2(x-240,GX()-y),-1.38,1.38); if(y>GX()) ang=clamp((x-240)/140,-1.38,1.38); };
function fire(){ if(ball||E.state!=="play") return; ball={x:240,y:GX(),vx:Math.sin(ang),vy:-Math.cos(ang),v:cur}; cur=nxt; nxt=colors(); sfx.whoosh(); }
const touch=(x,y)=>{ if(y<Y0+R) return true; for(let r=0;r<grid.length;r++) if(Math.abs(cy(r)-y)<2*R) for(let c=0;c<NC;c++) if(grid[r][c]>=0&&Math.hypot(cx(r,c)-x,cy(r)-y)<R*1.75) return true; return false; };
register({
 init(){ par=0; anim=0; grid=Array.from({length:6},()=>[]); grid=grid.map(()=>Array.from({length:NC},()=>rint(0,3))); fall=[]; ball=null; ang=0; lim=6; sh=6; cur=colors(); nxt=colors(); },
 down:aim, move:aim, lift(x,y){ if(y>100) fire(); }, key(k){ if(k==="s"||k==="u") fire(); },
 up(dt){ ang=clamp(ang+((E.keys.r?1:0)-(E.keys.l?1:0))*1.5*dt,-1.38,1.38); anim=Math.max(0,anim-dt*160); if(ball) for(let i=0;i<8&&ball;i++){ ball.x+=ball.vx*1150*dt/8; ball.y+=ball.vy*1150*dt/8; if(ball.x<MX+R){ ball.x=MX+R; ball.vx*=-1; } if(ball.x>471-R){ ball.x=471-R; ball.vx*=-1; } if(touch(ball.x,ball.y)) land(); } E.note("Qator tushishiga: "+sh); this.idle(dt); },
 idle(dt){ for(const f of fall){ f.vy+=1100*dt; f.x+=f.vx*dt; f.y+=f.vy*dt; } fall=fall.filter(f=>f.y<E.B+40); },
 draw(g){
  sky(g,"#0c4a6e","#137a8c","#5cc2b0"); for(let i=0;i<26;i++){ const r=8+i*7%34, yy=E.B-((i*137+E.t*(14+i%5*8))%(E.B-E.T+100))+50; g.strokeStyle="#ffffff22"; g.lineWidth=2; circ(g,E.L+(i*263%1000)/1000*(E.R-E.L),yy,r); g.stroke(); }
  rr(g,0,96,480,E.B,[20,20,0,0],"#06283d8c"); g.strokeStyle="#ff534088"; g.lineWidth=3; g.setLineDash([12,10]); g.beginPath(); g.moveTo(8,GX()-58); g.lineTo(472,GX()-58); g.stroke(); g.setLineDash([]);
  grid.forEach((q,r)=>q.forEach((v,c)=>{ if(v>=0) bub(g,cx(r,c),cy(r),v); }));
  if(E.state!=="over"&&!ball){ let x=240,y=GX(),vx=Math.sin(ang),vy=-Math.cos(ang); for(let i=0;i<70;i++){ x+=vx*11; y+=vy*11; if(x<MX+R||x>471-R){ vx*=-1; x+=vx*11; } if(touch(x,y)) break; if(i>2&&i%2) circ(g,x,y,4.4-i*.03,"#ffffffcc"); } }
  g.save(); g.translate(240,GX()); g.rotate(ang); rr(g,-20,-58,40,62,9,"#8a4f25"); rr(g,-23,-64,46,13,6,"#ffd35c"); g.restore(); circ(g,240,GX(),36,"#6a3a1a"); circ(g,240,GX(),30,"#a86a35"); if(!ball||true) bub(g,240,GX(),cur); bub(g,330,GX()+18,nxt,.72); g.font="700 14px Onest,sans-serif"; g.textAlign="left"; g.textBaseline="middle"; g.fillStyle="#fff"; g.fillText("keyingi",352,GX()+19); if(ball) bub(g,ball.x,ball.y,ball.v); for(const f of fall) bub(g,f.x,f.y,f.v);
 }
}); }
