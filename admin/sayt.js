"use strict";
TABS.push("Sayt boshqaruvi");
const oldingi=list;
list=function(){
  if(tab!==TABS.length-1) return oldingi();
  $("out").replaceChildren(); const c=card("Sayt boshqaruvi"); c.append(el("p","","Yuklanmoqda…"));
  rpc("qamir_sozlash",{parol}).then(j=>chizSayt(c,j.val)).catch(fail);
};
function chizSayt(c,v){
  const saqla=()=>rpc("qamir_sozlash",{parol,val:v}).then(j=>{ chizSayt(c,j.val); $("msg").textContent="Saqlandi"; }).catch(fail);
  const b=(t,fn)=>{ const x=el("button","",t); x.style.margin="4px"; x.onclick=fn; return x; };
  const i=el("input"); i.placeholder="Yangilik matni"; i.maxLength=200; i.style.width="100%";
  c.replaceChildren(el("h2","","Yangi yil bezagi"),b(v.yil!==false?"🎄 Yoqilgan — o'chirish":"O'chirilgan — yoqish",()=>{ v.yil=v.yil===false; saqla(); }),
    el("h2","","Saytga yangilik yozish"),i,b("E'lon qilish",()=>{ const m=i.value.trim(); if(!m) return; v.yangilik=[{matn:m,sana:new Date().toLocaleDateString("ru",{timeZone:"Asia/Tashkent"})},...(v.yangilik||[])].slice(0,20); saqla(); }),
    ...(v.yangilik||[]).map((n,k)=>{ const p=el("p","",n.sana+" — "+n.matn+" "); p.append(b("O'chirish",()=>{ v.yangilik.splice(k,1); saqla(); })); return p; }),
    el("h2","","O'yinlarni vaqtincha yopish"),...OYINLAR.map(o=>{ const y=(v.yopiq||[]).includes(o.id); return b((y?"🔒 ":"✅ ")+o.nom,()=>{ v.yopiq=y?v.yopiq.filter(g=>g!==o.id):[...(v.yopiq||[]),o.id]; saqla(); }); }));
}
