"use strict";
const $=id=>document.getElementById(id), el=(t,c,s)=>{ const e=document.createElement(t); if(c) e.className=c; if(s!=null) e.textContent=s; return e; }, num=n=>n.toLocaleString("ru");
let want=null, mode="register";
const url=id=>id==="otinchi"?"otinchi.html":"play.html?g="+id;
function who(){ const u=Qamir.user(), w=$("who"); w.replaceChildren(); if(u){ w.append(el("b","",u.name)); const b=el("button","","Chiqish"); b.onclick=async()=>{ await Qamir.logout(); who(); load(); }; w.append(b); } else { const b=el("button","in","Kirish"); b.onclick=()=>ask("login"); w.append(b); } }
function setMode(){ mode="register"; $("ln").hidden=false; $("ll").hidden=$("lp").hidden=$("sw").hidden=true; $("dt").textContent="Ismingni yoz va o'yna"; $("ok").textContent="Boshlash"; $("err").textContent=""; }
// Login va parol o'zi yaratiladi va shu qurilmada saqlanadi
const tasodif=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,"0")).join("");
async function kirit(name){
  if(Qamir.local) return Qamir.enter("register",{name});
  name=name.trim().replace(/\s+/g," ");
  const a=Qamir.S.get("acc");
  if(a&&a.name.toLowerCase()===name.toLowerCase()){ const r=await Qamir.enter("login",{login:a.login,pass:a.pass}); if(r.ok||r.net) return r; }
  const yangi={ name, login:"u"+tasodif(6), pass:tasodif(16) };
  const r=await Qamir.enter("register",yangi); if(r.ok) Qamir.S.set("acc",yangi); return r;
}
function ask(m){ setMode(Qamir.local?"register":m); $("dlg").showModal(); $("f").elements.name.focus(); }
$("sw").onclick=()=>setMode(mode==="register"?"login":"register"); $("x").onclick=()=>$("dlg").close(); $("dlg").addEventListener("close",()=>{ want=null; });
$("f").onsubmit=async e=>{ e.preventDefault(); const f=$("f"); $("ok").disabled=true; $("err").textContent=""; const r=await kirit(f.elements.name.value); $("ok").disabled=false; if(!r.ok){ $("err").textContent=r.error; return; } f.pass.value=""; if(want){ location.href=url(want); return; } $("dlg").close(); who(); load(); };
function go(id){ if(Qamir.user()) location.href=url(id); else { want=id; $("dlg").open||ask("register"); } }
const tiles={};
for(const o of OYINLAR){ const a=el("a","g"); a.href=url(o.id); a.onclick=e=>{ if(!Qamir.user()){ e.preventDefault(); go(o.id); } }; const p=el("div","pic"), i=el("img"); i.src="img/"+o.id+".jpg"; i.alt=""; i.loading="lazy"; p.append(i); const t=el("div","t"), l=el("p"), m=el("p"); t.append(el("h2","",o.nom),l,m); a.append(p,t); $("games").append(a); tiles[o.id]=[l,m]; l.textContent="Bu hafta hali rekord yo'q"; }
const fmt=w=>{ const a=new Date(w+"T00:00:00"), b=new Date(a); b.setDate(b.getDate()+6); const f=d=>String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0"); return f(a)+" – "+f(b)+"."+b.getFullYear(); };
async function load(w){
  const r=await Qamir.call("week",{week:w||""}); if(!r.ok){ $("msg").hidden=false; $("msg").textContent=r.error; return; } $("msg").hidden=true;
  if(!w){ $("wk").replaceChildren(...r.weeks.map(x=>{ const o=el("option","",fmt(x)); o.value=x; return o; })); for(const o of OYINLAR){ const [l,m]=tiles[o.id], t=(r.games[o.id]||[])[0]; l.replaceChildren(); if(t) l.append("Hafta kuchlisi: "+t.name+" ",el("b","",num(t.score))); else l.textContent="Bu hafta hali rekord yo'q"; m.replaceChildren(); if(r.best[o.id]) m.append("Rekording: ",el("b","",num(r.best[o.id]))); } }
  $("all").replaceChildren(...(r.overall.length?r.overall.map((p,i)=>{ const l=el("li",p.me?"me":""); l.append(el("span","",(i+1)+". "+p.name),el("b","",p.points+" ball")); return l; }):[el("li","","Hali hech kim o'ynamadi. Birinchi bo'l!")]));
  $("tb").replaceChildren(...OYINLAR.map(o=>{ const tr=el("tr"); tr.append(el("td","",o.nom)); for(let i=0;i<3;i++){ const p=(r.games[o.id]||[])[i], td=el("td",p?"":"no",p?p.name:"—"); if(p) td.append(el("b","",num(p.score))); tr.append(td); } return tr; }));
}
$("wk").onchange=()=>load($("wk").value);
who(); (async()=>{ await Qamir.visit(); who(); load(); })();
const h=location.hash.slice(1); if(OYINLAR.some(o=>o.id===h)){ history.replaceState(null,"","index.html"); if(!Qamir.user()) go(h); }
