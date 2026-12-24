/* Do'kon, ism bezagi, taklif, versiya */
(() => {
"use strict";
const rpc=async(fn,body)=>{
  if(!window.QAMIR_API) return null;
  try{ const r=await fetch(QAMIR_API.replace(/\/+$/,"")+"/rest/v1/rpc/"+fn,{method:"POST",headers:{apikey:QAMIR_KEY,"Content-Type":"application/json"},body:JSON.stringify(body)}); return r.ok?await r.json():null; }catch(e){ return null; }
};
window.qamirDokon=(amal="",nom="")=>rpc("qamir_dokon",{token:Qamir.S.get("token")||"",amal,nom});
const make=(t,c,s)=>{ const e=document.createElement(t); e.className=c||""; if(s!=null) e.textContent=s; return e; };
const MOL=[["oltin","Oltin ism",500],["muz","Muz rang ism",500],["olov","Olov rang ism",500],["neon","Neon ramka",300],["qor","Qor ramka",300]];
addEventListener("DOMContentLoaded",async()=>{
  const bezak=await rpc("qamir_bezak",{})||{};
  const boya=()=>document.querySelectorAll("b,span,li,td").forEach(e=>{
    if(e.children.length>1) return;
    const n=[...e.childNodes].find(c=>c.nodeType===3); if(!n) return;
    const v=bezak[n.textContent.replace(/^\s*\d+\.\s*/,"").trim()]; if(!v) return;
    if(v[0]) e.classList.add("rang-"+v[0]); if(v[1]) e.classList.add("ramka-"+v[1]);
  });
  if(Object.keys(bezak).length){ boya(); new MutationObserver(boya).observe(document.body,{childList:true,subtree:true}); }

  const main=document.querySelector("main"); if(!main||!document.querySelector("header")) return;
  const d=make("dialog","stat"); document.body.append(d);
  const open=(title,...body)=>{ const x=make("button","statx","Yopish"); x.onclick=()=>d.close(); d.replaceChildren(make("h2","",title),...body,x); if(!d.open) d.showModal(); };
  const shop=(j,xabar)=>{
    const list=make("ul");
    for(const [id,nom,narx] of MOL){
      const li=make("li","mol"), on=j.rang===id||j.ramka===id, bor=j.bor.includes(id);
      const b=make("button","sot",on?"✔ Tanlangan":bor?"Tanlash":narx+" tanga"); b.disabled=on;
      b.onclick=async()=>{ if(!bor&&!confirm(nom+": "+narx+" tanga. Sotib olasizmi?")) return; b.disabled=true; const r=await qamirDokon(bor?"tanlash":"sotib",id); if(r&&r.ok) location.reload(); else shop(j,(r&&r.error)||"Xatolik"); };
      li.append(make("span",(id==="neon"||id==="qor"?"ramka-":"rang-")+id,nom),b); list.append(li);
    }
    open("Do‘kon · "+j.jami+" tanga",make("p","small",xabar||"Bezak haftalik reytingda ismingizda ko‘rinadi."),list);
  };
  const bar=make("div","tugmalar"), dk=make("button","statbtn","🛍 Do‘kon"), tk=make("button","statbtn","✉️ Taklif yuborish");
  bar.append(dk,tk); main.prepend(bar);
  const kirgan=()=>Qamir.user()||(ask("register"),false);
  dk.onclick=async()=>{ if(!kirgan()) return; const j=await qamirDokon(); j&&j.ok?shop(j):open("Do‘kon",make("p","","Hozircha ishlamayapti.")); };
  tk.onclick=()=>{ if(!kirgan()) return;
    const t=make("textarea"), p=make("p","small"), b=make("button","statx","Yuborish"); t.maxLength=500; t.rows=4; t.placeholder="Qaysi o‘yin yoki funksiyani xohlaysiz?";
    b.onclick=async()=>{ b.disabled=true; const r=await qamirDokon("taklif",t.value); p.textContent=r&&r.ok?"Rahmat, taklifingiz qabul qilindi!":(r&&r.error)||"Yuborilmadi."; if(r&&r.ok) t.value=""; b.disabled=false; };
    open("Taklif yuborish",t,p,b);
  };
  main.append(make("p","eslatma","Qamir Game v1.1"));
  if(Qamir.S.get("versiya")!=="1.1"){
    const ul=make("ul","yangilik"); ["Tanga va kunlik mukofot","Kunlik vazifalar","Yangi yutuqlar","Do‘kon","Yangi o‘yin: Qor otishma","Taklif yuborish","Rekordlarni ulashish"].forEach(s=>ul.append(make("li","",s)));
    open("Nima yangi? v1.1",ul); Qamir.S.set("versiya","1.1");
  }
});
})();
