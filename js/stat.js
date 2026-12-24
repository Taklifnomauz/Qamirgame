/* "Mening statistikam" oynasi */
(() => {
"use strict";
let til="uz"; try{ til=localStorage.getItem("qamir_til")||"uz"; }catch(e){}
const T={
 uz:["Mening statistikam","O'ynab ko'rilgan","Top-3 dagi o'yinlar","Reyting balli","Rekord","marta","Yutuqlar","Birinchi o'yin","5 ta o'yin","Barcha 16 o'yin","Hafta chempioni","Yopish","O'yinlar soni shu qurilmada sanaladi."],
 ru:["Моя статистика","Опробовано игр","Игр в топ-3","Баллы рейтинга","Рекорд","раз","Достижения","Первая игра","5 игр","Все 16 игр","Чемпион недели","Закрыть","Число запусков считается на этом устройстве."],
 en:["My stats","Games tried","Games in top 3","Rating points","Best","plays","Achievements","First game","5 games","All 16 games","Weekly champion","Close","Plays are counted on this device."]
}[til];
const btn=el("button","statbtn",T[0]); btn.type="button";
const d=el("dialog","stat");
document.querySelector("main").prepend(btn); document.body.append(d);
btn.onclick=async()=>{
  const u=Qamir.user(); if(!u) return ask("register");
  btn.disabled=true; const r=await Qamir.call("week",{week:""}); btn.disabled=false;
  const x=el("button","statx",T[11]); x.onclick=()=>d.close();
  if(!r.ok){ d.replaceChildren(el("p","",r.error),x); return d.showModal(); }
  const n=(Qamir.S.get("plays")||{})[u.id]||{};
  const tried=OYINLAR.filter(o=>r.best[o.id]>0||n[o.id]).length;
  const top=OYINLAR.filter(o=>(r.games[o.id]||[]).some(p=>p.me)).length;
  const champ=OYINLAR.some(o=>((r.games[o.id]||[])[0]||{}).me);
  const me=r.overall.find(p=>p.me);
  const nums=el("div","nums");
  for(const [v,l] of [[tried+" / "+OYINLAR.length,T[1]],[top,T[2]],[me?me.points:"—",T[3]]]){ const c=el("div"); c.append(el("b","",v),el("span","",l)); nums.append(c); }
  const bad=el("div","badges");
  for(const [ok,l] of [[tried>0,T[7]],[tried>=5,T[8]],[tried>=OYINLAR.length,T[9]],[champ,T[10]]]) bad.append(el("span",ok?"on":"",(ok?"★ ":"☆ ")+l));
  const list=el("ul");
  for(const o of OYINLAR){ const li=el("li"); li.append(el("span","",o.nom),el("small","",n[o.id]?n[o.id]+" "+T[5]:""),el("b","",r.best[o.id]?num(r.best[o.id]):"—")); const s=el("a","ulash",r.best[o.id]?"📤":"");
    if(r.best[o.id]){ const url=new URL("s/"+o.id+".html", location.href).href;
      const k=r.best[o.id], txt={uz:`🎮 ${o.nom}\n🏆 Rekordim: ${k} ochko\n\n🔥 Meni yenga olasanmi?`,ru:`🎮 ${o.nom}\n🏆 Мой рекорд: ${k}\n\n🔥 Сможешь лучше?`,en:`🎮 ${o.nom}\n🏆 My best: ${k}\n\n🔥 Can you beat me?`}[til]||"";
      s.href="https://t.me/share/url?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(txt); s.target="_blank"; s.rel="noopener"; s.setAttribute("aria-label","Telegram: "+o.nom); }
    li.append(s); list.append(li); }
  d.replaceChildren(el("h2","",u.name),nums,el("h3","",T[6]),bad,el("h3","",T[4]),list,el("p","small",T[12]),x);
  d.showModal();
  const all=OYINLAR.filter(o=>r.best[o.id]>0);
  if(all.length){
    const a=el("a","hammasi","📤 Hamma rekordlarni yuborish"); a.target="_blank"; a.rel="noopener";
    a.href="https://t.me/share/url?url="+encodeURIComponent(new URL("index.html",location.href).href)+"&text="+encodeURIComponent("🏆 Qamir Game rekordlarim:\n\n"+all.map(o=>"🎮 "+o.nom+": "+r.best[o.id]).join("\n")+"\n\n🔥 Meni yenga olasanmi?");
    a.onclick=()=>Qamir.S.set("ulashdi",true); x.before(a);
  }
  const u1=Qamir.S.get("ulashdi"), j=window.qamirDokon&&await qamirDokon(), y=(j&&j.yutuq)||[];
  ["7 kun ketma-ket","1000 tanga yig‘di","O‘tinchida 100","10 o‘yinda rekord"].forEach((l,i)=>bad.append(el("span",y[i]?"on":"",(y[i]?"★ ":"☆ ")+l)));
  bad.append(el("span",u1?"on":"",(u1?"★ ":"☆ ")+"Natija ulashdi"));
};
})();
