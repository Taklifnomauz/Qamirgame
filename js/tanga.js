/* Tanga, kunlik mukofot va vazifalar (server hisoblaydi) */
(() => {
"use strict";
const rpc=async()=>{
  const token=Qamir.S.get("token"); if(!token||!window.QAMIR_API) return null;
  try{
    const r=await fetch(QAMIR_API.replace(/\/+$/,"")+"/rest/v1/rpc/qamir_tanga",{method:"POST",headers:{apikey:QAMIR_KEY,"Content-Type":"application/json"},body:JSON.stringify({token})});
    const j=await r.json(); return j.ok?j:null;
  }catch(e){ return null; }
};
const finish=Qamir.finish;
Qamir.finish=async s=>{ const r=await finish(s); if(r.ok) rpc(); return r; };
addEventListener("DOMContentLoaded",()=>{
  const main=document.querySelector("main"); if(!main||!document.querySelector("header")) return;
  const make=(t,c,s)=>{ const e=document.createElement(t); e.className=c||""; if(s!=null) e.textContent=s; return e; };
  const btn=make("button","statbtn tbtn","Tanga va vazifalar"), d=make("dialog","stat");
  btn.type="button"; btn.prepend(make("img","coin")); btn.firstChild.src="img/tanga.svg"; btn.firstChild.alt=""; main.prepend(btn); document.body.append(d);
  const coin=()=>{ const i=make("img","coin"); i.src="img/tanga.svg"; i.alt=""; return i; };
  const show=j=>{
    const kunlar=make("div","kunlar");
    [10,15,20,25,30,40,60].forEach((v,i)=>kunlar.append(make("span",i<j.kun?"on":"",(i+1)+"-kun\n+"+v)));
    const nom=((window.OYINLAR||[]).find(o=>o.id===j.oyin)||{nom:j.oyin}).nom;
    const list=make("ul");
    [["3 xil o‘yin o‘yna",3],["Haftalik rekordingni yangila",1],[nom+"ni 2 marta o‘yna",2]].forEach(([t,k],i)=>{
      const li=make("li"), n=j.vazifa[i];
      li.append(make("span","",t),make("small","",n+"/"+k),make("b","",n>=k?"✅":"+20")); list.append(li);
    });
    const h=make("h2","",j.jami+" tanga"); h.prepend(coin());
    const x=make("button","statx","Yopish"); x.onclick=()=>d.close();
    d.replaceChildren(h,make("h3","","Kunlik mukofot"),kunlar,make("h3","","Bugungi vazifalar"),list,make("p","small","Har yangi o‘yinga +5 tanga (kuniga 25 gacha)."),x);
    if(!d.open) d.showModal();
  };
  const load=async open=>{
    const j=await rpc(); if(!j) return false;
    btn.replaceChildren(coin(), j.jami+" · Vazifalar");
    if(open||(j.yangi>0)) show(j);
    return true;
  };
  btn.onclick=async()=>{ if(!Qamir.user()) return ask("register"); if(!await load(true)) alert("Tanga hozircha ishlamayapti."); };
  load(false);
});
})();
