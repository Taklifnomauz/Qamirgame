{ // QO'SHALOQ
let tl,busy,by,lost; const S=100,G0=12,BX=10;
const COL={2:["#fbeed3","#5b3a1c"],4:["#f7d9a0","#5b3a1c"],8:["#f5b14c","#fff"],16:["#ec8234","#fff"],32:["#dd4b3a","#fff"],64:["#b81f3d","#fff"],128:["#8c2a78","#fff"],256:["#5a3a9b","#fff"],512:["#2d5fb0","#fff"],1024:["#158a8a","#fff"],2048:["#1c9a56","#fff"]};
const X=c=>BX+G0+c*(S+G0), Y=r=>by+G0+r*(S+G0);
function spawn(){ const f=[]; for(let r=0;r<4;r++) for(let c=0;c<4;c++) if(!tl.some(t=>t.r===r&&t.c===c&&!t.die)) f.push([r,c]); if(!f.length) return; const [r,c]=pick(f); tl.push({r,c,v:Math.random()<.88?2:4,x:X(c),y:Y(r),s:0}); }
const at=(r,c)=>tl.find(t=>t.r===r&&t.c===c&&!t.die);
function go(k){
 if(busy>0) return; const dr=k==="u"?-1:k==="d"?1:0, dc=k==="l"?-1:k==="r"?1:0; if(!dr&&!dc) return; let mv=false,sum=0; const ord=[0,1,2,3]; if(dr>0||dc>0) ord.reverse();
 for(const a of ord) for(const b of ord){ const t=at(a,b); if(!t) continue; for(;;){ const r=t.r+dr,c=t.c+dc; if(r<0||c<0||r>3||c>3) break; const o=at(r,c); if(!o){ t.r=r; t.c=c; mv=true; continue; } if(o.v===t.v&&!o.mg&&!t.mg){ t.die=true; t.r=r; t.c=c; o.mg=true; o.nv=o.v*2; mv=true; sum+=o.v*2; } break; } }
 if(!mv) return; busy=.13; sfx.tick(); if(sum) setTimeout(()=>sfx.good(Math.log2(sum)),90); go.sum=sum;
}
const sw=swiper(go);
register({
 init(){ by=Math.round((E.H-460)/2)+10; tl=[]; busy=0; lost=0; go.sum=0; spawn(); spawn(); spawn(); },
 down:sw.down, move:sw.move, key:go,
 up(dt){
  for(const t of tl){ const k=1-Math.pow(1e-9,dt*1.4); t.x=lerp(t.x,X(t.c),k); t.y=lerp(t.y,Y(t.r),k); t.s=Math.min(1,t.s+dt*7); t.p=Math.max(0,(t.p||0)-dt*5); }
  if(busy>0&&(busy-=dt)<=0){ tl=tl.filter(t=>!t.die); for(const t of tl) if(t.mg){ t.v=t.nv; t.mg=false; t.p=1; E.burst(X(t.c)+50,Y(t.r)+50,(COL[t.v]||COL[2048])[0],t.v>=64?16:7); if(t.v>=128) E.shake(5); }
   if(go.sum){ E.add(go.sum); E.pop("+"+go.sum,240,by-20,"#ffd35c"); } spawn();
   if(tl.length===16&&!tl.some(t=>[[0,1],[1,0]].some(([a,b])=>{ const o=at(t.r+a,t.c+b); return o&&o.v===t.v; }))) lost=.6; }
  if(lost&&(lost-=dt)<=0) E.over();
 },
 draw(g){
  sky(g,"#7d2247","#b23a4a","#e58a4e"); for(let i=0;i<9;i++){ const y=E.H*.05+i*E.H*.12; for(let x=E.L-40;x<E.R+80;x+=120){ g.fillStyle="#ffffff0d"; poly(g,[x+(i%2)*60,y,x+34+(i%2)*60,y+50,x+(i%2)*60,y+100,x-34+(i%2)*60,y+50],"#ffffff10"); } }
  rr(g,BX,by+8,460,460,24,"#0004"); rr(g,BX,by,460,460,24,"#4a1830"); for(let r=0;r<4;r++) for(let c=0;c<4;c++) rr(g,X(c),Y(r),S,S,15,"#6b2a46");
  for(const t of [...tl].sort((a,b)=>(b.die?1:0)-(a.die?1:0))){ const [b,f]=COL[t.v]||COL[2048], k=(.4+.6*t.s)*(1+.13*Math.sin((t.p||0)*Math.PI)); g.save(); g.translate(t.x+S/2,t.y+S/2); g.scale(k,k); rr(g,-S/2,-S/2+5,S,S,15,"#0004"); rr(g,-S/2,-S/2,S,S-3,15,b); rr(g,-S/2+7,-S/2+6,S-14,26,10,"#ffffff2e"); txt(g,t.v,0,2,t.v<100?38:t.v<1000?31:24,f); g.restore(); }
 }
}); }
