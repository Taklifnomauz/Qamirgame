"use strict";
TABS.push("Barcha o'yinchilar","Takliflar","Shubhali","Tarix","Sozlama");
const asos=list; let M=null;
const vaqt=t=>t?new Date(t).toLocaleString("ru",{timeZone:"Asia/Tashkent"}):"—";
async function boshqar(amal,p){
  try{ M=await rpc("qamir_boshqaruv",{parol,amal:amal||"",p:p||{}}); if(amal==="parol") parol=p.yangi; if(amal==="natija") await load(data.week); else list(); if(amal) $("msg").textContent="Bajarildi"; }catch(e){ fail(e); }
}
const tugma=(nom,fn)=>{ const b=el("button","",nom); b.onclick=fn; return b; };
const guruh=(...x)=>{ const s=el("span"); s.append(...x); return s; };
function csv(rows){
  const q=v=>'"'+String(v).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
  const a=el("a"); a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.map(r=>r.map(q).join(";")).join("\n")],{type:"text/csv"})); a.download="qamir-oyinchilar.csv"; a.click();
}
function karta(u){
  $("out").replaceChildren(); const c=card(u.ism+" ("+u.login+")");
  c.append(el("p","",u.tanga+" tanga · "+u.marta+" o'yin · oxirgi: "+vaqt(u.oxirgi)+(u.blok?" · BLOKLANGAN":"")));
  table(c,["O'yin","Rekord"],Object.entries(u.rekord).map(([g,s])=>[nom(g),s])); c.append(tugma("← Orqaga",list));
}
list=function(){
  if(tab<2) return asos();
  if(tab===2){ asos(); const rows=data.scores.filter(s=>(!oyin||s[0]===oyin)&&(s[2]+" "+s[3]).toLowerCase().includes(q.toLowerCase()));
    $("out").replaceChildren(); return table(card("Haftalik rekordlar"),["O'yin","O'rin","Ism","Login","Rekord","Amal"],rows.map(s=>[nom(s[0]),s[1],s[2],s[3],s[4],tugma("Natijani o'chirish",()=>{ if(sor(s[2]+": "+nom(s[0])+" natijasi o'chirilsinmi?")) boshqar("natija",{login:s[3],oyin:s[0],hafta:data.week}); })])); }
  $("out").replaceChildren();
  if(!M){ boshqar(); return; }
  if(tab===3){
    const rows=M.oyinchilar.filter(u=>(u.ism+" "+u.login).toLowerCase().includes(q.toLowerCase())&&(!oyin||u.rekord[oyin]!=null));
    const c=card("Barcha o'yinchilar: "+rows.length);
    c.append(tugma("Excel uchun yuklab olish",()=>csv([["Ism","Login","Tanga","O'yinlar","Oxirgi","Blok"],...rows.map(u=>[u.ism,u.login,u.tanga,u.marta,vaqt(u.oxirgi),u.blok?"ha":""])])));
    table(c,["Ism","Tanga","O'yinlar","Oxirgi","Amallar"],rows.map(u=>[u.ism+(u.blok?" 🚫":""),u.tanga,u.marta,vaqt(u.oxirgi),guruh(tugma("Karta",()=>karta(u)),
      tugma("± Tanga",()=>kirit("Tanga qo'shish yoki ayirish (masalan 50 yoki -50)",v=>boshqar("tanga",{login:u.login,soni:parseInt(v,10)||0}))),
      tugma(u.blok?"Blokdan chiqarish":"Bloklash",()=>{ if(sor(u.ism+(u.blok?" blokdan chiqarilsinmi?":" bloklansinmi?"))) boshqar("blok",{login:u.login}); }),actions(u.login,u.ism))]));
  } else if(tab===4) table(card("Takliflar"),["Kimdan","Taklif","Vaqt",""],M.takliflar.map(t=>{ const m=el("div","",t.matn); m.style.cssText="white-space:pre-wrap;min-width:220px"; return [t.ism,m,vaqt(t.at),tugma("O'chirish",()=>{ if(sor("Taklif o'chirilsinmi?")) boshqar("taklif",{id:t.id}); })]; }));
  else if(tab===5) table(card("Rad etilgan (shubhali) natijalar"),["Ism","Login","O'yin","Vaqt"],M.shubhali.map(s=>[s.ism,s.login,nom(s.oyin),vaqt(s.at)]));
  else if(tab===6) table(card("Admin amallari"),["Vaqt","Amal"],M.tarix.map(t=>[vaqt(t.at),t.amal]));
  else card("Parolni almashtirish").append(tugma("Yangi parol kiritish",()=>kirit("Yangi parol (kamida 8 belgi)",v=>boshqar("parol",{yangi:v}),true)));
};
function sor(t){ return confirm(t); }
function kirit(t,fn,maxfiy){
  const d=el("dialog"), i=el("input"); i.type=maxfiy?"password":"text"; d.append(el("h2","",t),i,tugma("Tasdiqlash",()=>{ const v=i.value.trim(); d.remove(); if(v) fn(v); }),tugma("Bekor qilish",()=>d.remove()));
  document.body.append(d); d.showModal();
}

// Hozir saytda kim bor (har 15 soniyada yangilanadi)
const jonli=el("section","card"); $("tools").before(jonli); jonli.append(el("h2","","Onlayn"),el("p","","Yuklanmoqda…"));
let kimlar=[], olindi=0, band=false;
const muddat=s=>(s>=60?Math.floor(s/60)+" daq ":"")+Math.floor(s%60)+" s";
function chiz(){
  const otdi=(Date.now()-olindi)/1000;
  jonli.replaceChildren(el("h2","","🟢 Hozir saytda: "+kimlar.length+" kishi"),...kimlar.map(([ism,o,s])=>el("p","",(ism||"Mehmon")+" — "+(o?nom(o):"Bosh sahifa")+" · "+muddat((+s||0)+otdi))));
}
async function onlayn(){
  if(band||$("app").hidden||document.hidden) return; band=true;
  try{ const j=await rpc("qamir_onlayn",{parol}); kimlar=j.kim; olindi=Date.now(); chiz(); }
  catch(e){ olindi=0; jonli.replaceChildren(el("h2","","Onlayn"),el("p","",e.message)); }
  band=false;
}
setInterval(onlayn,3000); setInterval(()=>{ if(olindi) chiz(); },1000);
new MutationObserver(onlayn).observe($("app"),{attributes:true,attributeFilter:["hidden"]});
