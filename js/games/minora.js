{ // MINORA
const BH=40; let bl,cur,cam,fall,combo,n; const hue=i=>"hsl("+((345+i*7)%360)+" 62% "; const DX=26,DY=15;
function next(){ const p=bl[bl.length-1], d=n%2?1:-1; cur={x:240-d*(240+p.w/2),w:p.w,d,v:Math.min(560,215+n*7.5)}; }
function drop(){ if(!cur) return; const p=bl[bl.length-1], y=n*BH, o=cur.x-p.x; if(Math.abs(o)<7+Math.min(3,cur.v/200)){ combo++; cur.x=p.x; const gr=combo>=4?Math.min(14,190-cur.w):0; cur.w+=Math.max(0,gr); bl.push({x:cur.x,w:cur.w,f:1}); E.add(combo>=3?3:2); sfx.good(combo); E.pop(combo>1?"Aniq ×"+combo:"Aniq!",cur.x,sy(y)-30,"#ffd35c"); E.burst(cur.x,sy(y),["#ffd35c","#fff"],12,{k:1}); }
 else { const l=Math.max(p.x-p.w/2,cur.x-cur.w/2), r=Math.min(p.x+p.w/2,cur.x+cur.w/2), w=r-l; if(w<=5){ fall.push({x:cur.x,w:cur.w,y,i:n,vx:0,vy:0,a:0,s:Math.sign(o)}); cur=null; return E.over(); } combo=0; const cw=cur.w-w; fall.push({x:o>0?r+cw/2:l-cw/2,w:cw,y,i:n,vx:Math.sign(o)*70,vy:0,a:0,s:Math.sign(o)}); bl.push({x:(l+r)/2,w,f:.4}); E.add(1); sfx.hit(); E.shake(3); }
 n++; next(); }
const sy=y=>E.H-150-y+cam;
function box(g,x,y,w,i,f){ const h=hue(i); poly(g,[x-w/2,y,x-w/2+DX,y-DY,x+w/2+DX,y-DY,x+w/2,y],h+(68+(f||0)*25)+"%)"); poly(g,[x+w/2,y,x+w/2+DX,y-DY,x+w/2+DX,y-DY+BH,x+w/2,y+BH],h+"33%)"); g.fillStyle=h+(52+(f||0)*30)+"%)"; g.fillRect(x-w/2,y,w,BH+.5); g.save(); g.beginPath(); g.rect(x-w/2,y,w,BH); g.clip(); g.fillStyle="#ffffff2c"; for(let k=Math.floor((x-w/2)/34);k<(x+w/2)/34+1;k++) poly(g,[k*34,y+7,k*34+11,y+BH/2,k*34,y+BH-7,k*34-11,y+BH/2]); for(let k=Math.floor((x-w/2)/34);k<(x+w/2)/34+1;k++){ poly(g,[k*34,y+7,k*34+11,y+BH/2,k*34,y+BH-7,k*34-11,y+BH/2],"#ffffff2c"); } g.fillStyle="#0000001f"; g.fillRect(x-w/2,y+BH-5,w,5); g.restore(); }
register({
 init(){ bl=[{x:240,w:190}]; n=1; cam=0; fall=[]; combo=0; next(); }, down:drop, key(k){ if(k==="s"||k==="d") drop(); },
 idle(dt){ this.ph(dt); }, ph(dt){ cam=lerp(cam,Math.max(0,n*BH-E.H*.38),dt*4); for(const f of fall){ f.vy+=1100*dt; f.y-=f.vy*dt; f.x+=f.vx*dt; f.a+=f.s*2*dt; } fall=fall.filter(f=>sy(f.y)<E.B+200); for(const b of bl) if(b.f) b.f=Math.max(0,b.f-dt*3); },
 up(dt){ cur.x+=cur.d*cur.v*dt; const m=150+cur.w*.2; if(cur.x>240+m) cur.d=-1; if(cur.x<240-m) cur.d=1; this.ph(dt); },
 draw(g){
  const k=clamp(cam/2400,0,1), mix=(a,b)=>"rgb("+a.map((c,i)=>Math.round(lerp(c,b[i],k)))+")"; sky(g,mix([63,150,190],[18,14,58]),mix([250,205,150],[120,60,130]));
  for(let i=0;i<70;i++){ g.globalAlpha=k*(.4+.5*Math.sin(E.t*2+i)); if(k>.1){ g.fillStyle="#fff"; g.fillRect(E.L+(i*317%1000)/1000*(E.R-E.L),(i*131+cam*.1)%E.H,2,2); } } g.globalAlpha=1; circ(g,380,190+cam*.12,42,"#fff1c4");
  for(let i=0;i<14;i++){ const yy=E.H*.7-i*230+cam*.45, xx=((i*211+E.t*(8+i%3*5))%(E.R-E.L+260))+E.L-130; if(yy<E.T-60||yy>E.B+60) continue; g.fillStyle="#ffffff"; g.globalAlpha=.55-k*.35; g.beginPath(); g.ellipse(xx,yy,62,18,0,0,TAU); g.ellipse(xx-22,yy-13,28,19,0,0,TAU); g.ellipse(xx+16,yy-18,32,24,0,0,TAU); g.fill(); g.globalAlpha=1; }
  const gy=E.H-110+cam; for(let i=0;i<30;i++){ const x=E.L-40+i*((E.R-E.L+80)/28), h=60+(i*53%90); g.fillStyle="#2f7f86"; g.fillRect(x-20,gy-h+cam*-.2,42,h+cam*.2+60); g.beginPath(); g.moveTo(x-20,gy-h-cam*.2); g.quadraticCurveTo(x-18,gy-h-30-cam*.2,x+1,gy-h-40-cam*.2); g.quadraticCurveTo(x+20,gy-h-30-cam*.2,x+22,gy-h-cam*.2); if(i%3) g.fill(); }
  g.fillStyle="#7a4a29"; g.fillRect(E.L-20,gy,E.R-E.L+40,E.B-gy+200); rr(g,110,gy-1,290,18,4,"#c98d4b");
  for(let i=Math.max(0,bl.length-24);i<bl.length;i++) box(g,bl[i].x,sy(i*BH),bl[i].w,i,bl[i].f); if(cur&&E.state!=="over") box(g,cur.x,sy(n*BH),cur.w,n);
  for(const f of fall){ g.save(); g.translate(f.x,sy(f.y)+BH/2); g.rotate(f.a); box(g,0,-BH/2,f.w,f.i); g.restore(); }
 }
}); }
