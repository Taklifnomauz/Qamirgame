/* 1.2: yangiliklar, hafta o'yini, rekord xabari, g'oliblar, duel, avatar, tiklash, qo'llanma */
(() => {
"use strict";
if(!window.QAMIR_API) return;
const rpc=async(amal="",qiymat="")=>{ try{ const r=await fetch(QAMIR_API.replace(/\/+$/,"")+"/rest/v1/rpc/qamir_sayt",{method:"POST",headers:{apikey:QAMIR_KEY,"Content-Type":"application/json"},body:JSON.stringify({token:Qamir.S.get("token")||"",amal,qiymat})}); return r.ok?await r.json():null; }catch(e){ return null; } };
const make=(t,c,s)=>{ const e=document.createElement(t); e.className=c||""; if(s!=null) e.textContent=s; return e; };
const q=new URLSearchParams(location.search);
const id=location.pathname.endsWith("otinchi.html")?"otinchi":q.get("g");
const oyin=g=>(window.OYINLAR||[]).find(o=>o.id===g)||{nom:g==="otinchi"?"O‘tinchi":g};
const bayram=v=>document.documentElement.classList.toggle("nobayram",v===false);
bayram(Qamir.S.get("yil"));
const lenta=s=>{ const e=make("div","lenta",s); document.body.append(e); setTimeout(()=>e.remove(),6000); };

// Duel: silkadagi raqib natijasi
const raqib=+q.get("s"), kim=(q.get("n")||"").slice(0,24);
const finish=Qamir.finish;
Qamir.finish=async score=>{
  const r=await finish(score), u=Qamir.user(), p=document.getElementById("panel");
  if(r.ok&&id&&u&&p&&score>0){
    if(raqib>0) p.append(make("p","duelx",score>raqib?"🏆 Duelda yutdingiz! "+score+" : "+raqib:score===raqib?"🤝 Durang":"Duel: "+kim+" oldinda, "+raqib+" : "+score));
    const url=new URL((id==="otinchi"?"otinchi.html":"play.html?g="+id), location.href); url.searchParams.set("s",score); url.searchParams.set("n",u.name);
    const a=make("a","duel","⚔️ Duelga chaqirish"); a.target="_blank"; a.rel="noopener";
    a.href="https://t.me/share/url?url="+encodeURIComponent(url.href)+"&text="+encodeURIComponent("⚔️ Duel! "+oyin(id).nom+": "+score+" ochko. O‘ta olasanmi?");
    p.querySelectorAll(".duel").forEach(x=>x.remove()); p.append(a);
  }
  return r;
};

addEventListener("DOMContentLoaded",async()=>{
  const j=await rpc(); if(!j||!j.ok) return;
  const s=j.sayt; Qamir.S.set("yil",s.yil!==false); bayram(s.yil);
  const yopiq=s.yopiq||[];
  if(id){
    if(yopiq.includes(id)){ alert("Bu o‘yin vaqtincha yopiq."); location.replace("index.html"); return; }
    if(!Qamir.S.get("qollanma-"+id)){
      Qamir.S.set("qollanma-"+id,true);
      const e=make("div","qollanma"); e.append(make("i","","👆"),make("b","",oyin(id).nom),make("p","",oyin(id).how||"Bosib o‘yna va ochko to‘pla!"));
      e.onclick=()=>e.remove(); document.body.append(e); setTimeout(()=>e.remove(),3000);
    }
    return;
  }
  const main=document.querySelector("main"); if(!main) return;
  const yop=()=>yopiq.forEach(g=>document.querySelectorAll('a[href*="'+(g==="otinchi"?"otinchi.html":"g="+g)+'"]').forEach(a=>a.hidden=true));
  yop(); new MutationObserver(yop).observe(main,{childList:true,subtree:true});

  const blok=make("div","yangi");
  (s.yangilik||[]).slice(0,3).forEach(n=>blok.append(make("p","elon","📰 "+n.sana+" — "+n.matn)));
  blok.append(make("p","","⭐ Hafta o‘yini: "+oyin(j.oyin).nom+" — tanga ikki baravar"));
  const bar=make("div","tugmalar"), z=make("button","statbtn","🏆 G‘oliblar zali"), pr=make("button","statbtn","👤 Profil");
  bar.append(z,pr); main.prepend(blok,bar);
  const d=make("dialog","stat"); document.body.append(d);
  const och=(t,...b)=>{ const x=make("button","statx","Yopish"); x.onclick=()=>d.close(); d.replaceChildren(make("h2","",t),...b,x); d.showModal(); };
  z.onclick=()=>{ const ul=make("ul"); j.zal.forEach(([h,n,b])=>{ const li=make("li"); li.append(make("span","",n),make("small","",h),make("b","",b)); ul.append(li); }); och("G‘oliblar zali",j.zal.length?ul:make("p","","Birinchi chempion dushanba kuni chiqadi.")); };
  pr.onclick=()=>{
    const av=make("div","badges"), p=make("p","small"), kod=make("button","statx","🔑 Tiklash kodini olish"), inp=make("textarea"), ok=make("button","statx","Akkauntni tiklash");
    ['🦊','🐯','🐼','🦁','🐸','🐧','🚀','⚽'].forEach(a=>{ const b=make("button","sot",a); b.onclick=async()=>{ if(await rpc("avatar",a)) location.reload(); }; av.append(b); });
    inp.rows=1; inp.placeholder="Tiklash kodi";
    kod.onclick=async()=>{ if(!Qamir.user()) return; const r=await rpc("kod"); p.textContent=r&&r.kod?"Kodingiz: "+r.kod+" — yozib oling va hech kimga bermang.":"Kod olinmadi."; };
    ok.onclick=async()=>{ const r=await rpc("tikla",inp.value); if(r&&r.ok){ Qamir.S.set("token",r.token); Qamir.S.set("user",r.user); location.reload(); } else p.textContent=(r&&r.error)||"Xatolik"; };
    och("Profil",...(Qamir.user()?[make("h3","","Avatar"),av,kod]:[]),make("h3","","Boshqa qurilmadagi akkaunt"),inp,ok,p);
  };

  // "Rekordingni urishdi": oldin top-3 da bo'lgan o'yinlar bilan solishtirish
  if(Qamir.user()){
    const r=await Qamir.call("week",{week:""}); if(!r.ok) return;
    const top=Object.keys(r.games).filter(g=>r.games[g].some(p=>p.me)), eski=Qamir.S.get("top3");
    if(eski&&eski.uid===Qamir.user().id&&eski.week===r.week){
      const ketdi=eski.top.filter(g=>!top.includes(g));
      if(ketdi.length) lenta("⚠️ Rekordingni urishdi: "+ketdi.map(g=>oyin(g).nom).join(", ")+". Qaytarib ol!");
    }
    Qamir.S.set("top3",{uid:Qamir.user().id,week:r.week,top});
  }
});
})();
