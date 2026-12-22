{ // KUY XOTIRA
const C=[["#d8394a","#ff8a92"],["#ffb81f","#ffe48a"],["#1f9e74","#7af0c2"],["#2478d0","#8cc9ff"],["#8a46c0","#dca8ff"],["#f07a2c","#ffc394"]], F=[262,330,392,523,587,698];
let seq,i,ph,tm,lit,lt,np,cy,lim; const R=()=>200;
const show=()=>{ ph="show"; i=0; tm=.7; }; const spd=()=>Math.max(.2,.55-seq.length*.022);
function light(k,d){ lit=k; lt=d; tone(F[k],F[k],.3,.28,"triangle"); tone(F[k]*2,F[k]*2,.2,.07); }
function more(){ if(seq.length===7) { np=6; E.pop("Yangi ranglar!",240,cy-230,"#ffd35c"); } seq.push(rint(0,np-1)); show(); }
function tap(k){ if(ph!=="play") return; light(k,.22); const p=pad(k); if(seq[i]!==k){ E.burst(p[0],p[1],"#fff",20); E.pop("Xato",240,cy,"#ff9d9d"); return E.over(); } E.burst(p[0],p[1],C[k],8,{g:0}); lim=1; if(++i===seq.length){ E.add(1); ph="wait"; tm=.75; sfx.star(); } }
const pad=k=>{ const a=-Math.PI/2+(k+.5)*TAU/np; return [240+Math.cos(a)*138,cy+Math.sin(a)*138]; };
register({
 init(){ cy=E.H*.52; np=4; seq=[]; lit=-1; lt=0; lim=1; more(); tm=1.1; },
 down(x,y){ const d=Math.hypot(x-240,y-cy); if(d<62||d>232) return; let a=Math.atan2(y-cy,x-240)+Math.PI/2; a=(a+TAU)%TAU; tap(Math.floor(a/TAU*np)); },
 key(k){ const m={u:0,r:1,d:2,l:3}[k]; if(m!=null&&np===4) tap(m); },
 up(dt){ lt-=dt; if(lt<=0) lit=-1; if(ph==="show"){ if((tm-=dt)<=0){ if(i<seq.length){ light(seq[i++],spd()*.8); tm=spd()+.08; } else { ph="play"; i=0; lim=1; } } } else if(ph==="wait"){ if((tm-=dt)<=0) more(); } else { lim-=dt/Math.max(2,5-seq.length*.12); if(lim<=0) return E.over(); } E.bar(ph==="play"?lim:1); E.note(ph==="show"?"Tingla":ph==="play"?"Qaytar: "+i+" / "+seq.length:"Barakalla!"); },
 draw(g){
  sky(g,"#24124a","#451a5e","#7d2a5c"); g.save(); g.translate(240,cy); for(let r=0;r<5;r++){ g.rotate(E.t*.03*(r%2?1:-1)); g.strokeStyle="#ffffff10"; g.lineWidth=10; g.beginPath(); for(let k=0;k<=48;k++){ const a=k/48*TAU, q=265+r*62+(k%2)*22; g.lineTo(Math.cos(a)*q,Math.sin(a)*q); } g.stroke(); } g.restore();
  circ(g,240,cy+8,222,"#0005"); circ(g,240,cy,222,"#1b1030");
  for(let k=0;k<np;k++){ const a0=-Math.PI/2+k*TAU/np+.045, a1=-Math.PI/2+(k+1)*TAU/np-.045, on=lit===k, p=on?6:0, m=(a0+a1)/2; g.save(); g.translate(240+Math.cos(m)*p,cy+Math.sin(m)*p); if(on){ g.shadowColor=C[k][1]; g.shadowBlur=50; } g.beginPath(); g.arc(0,0,208,a0,a1); g.arc(0,0,76,a1-.05,a0+.05,true); g.closePath(); const q=g.createRadialGradient(0,0,70,0,0,210); q.addColorStop(0,on?"#fff":C[k][0]); q.addColorStop(1,on?C[k][1]:C[k][0]); g.fillStyle=q; g.globalAlpha=on||ph==="play"?1:.72; g.fill(); g.shadowBlur=0; g.globalAlpha=on?.9:.28; g.fillStyle="#fff"; const x=Math.cos(m)*143,y=Math.sin(m)*143; for(let j=0;j<8;j++){ g.save(); g.translate(x,y); g.rotate(j*TAU/8+m); g.beginPath(); g.ellipse(20,0,13,5.5,0,0,TAU); g.fill(); g.restore(); } g.restore(); }
  circ(g,240,cy,66,"#2f1c4d"); const b=lit>=0?1:0; qamir(g,240,cy+7,40+b*3,{lx:lit>=0?Math.cos(-Math.PI/2+(lit+.5)*TAU/np):0,ly:lit>=0?Math.sin(-Math.PI/2+(lit+.5)*TAU/np):0,dead:E.state==="over"});
 }
}); }
