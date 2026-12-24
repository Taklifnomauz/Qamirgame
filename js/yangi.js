/* Telegram kanal, natijani ulashish, hafta sanog'i, Yangi yil bezagi, eslatma */
(() => {
"use strict";
let til="uz"; try{ til=localStorage.getItem("qamir_til")||"uz"; }catch(e){}
const T={
 uz:["📢 Telegram kanalimiz — yangiliklar","📤 Natijani ulashish",(o,s)=>`🎮 ${o}\n🏆 Natijam: ${s} ochko\n\n🔥 Meni yenga olasanmi?`,(d,h)=>`⏳ Reyting yopilishiga ${d} kun ${h} soat qoldi`,"🎄 Yangi yil muborak!","Natijalaringiz shu qurilmada saqlanadi. Brauzer ma’lumotini tozalasangiz, akkaunt yo‘qoladi."],
 ru:["📢 Наш Telegram-канал — новости","📤 Поделиться результатом",(o,s)=>`🎮 ${o}\n🏆 Мой результат: ${s}\n\n🔥 Сможешь лучше?`,(d,h)=>`⏳ До закрытия рейтинга: ${d} дн. ${h} ч.`,"🎄 С Новым годом!","Результаты привязаны к этому устройству. Если очистить данные браузера, аккаунт пропадёт."],
 en:["📢 Our Telegram channel","📤 Share my score",(o,s)=>`🎮 ${o}\n🏆 My score: ${s}\n\n🔥 Can you beat me?`,(d,h)=>`⏳ Ranking closes in ${d}d ${h}h`,"🎄 Happy New Year!","Your results are tied to this device. Clearing browser data loses the account."]
}[til];
const make=(t,c,s)=>{ const e=document.createElement(t); e.className=c; if(s) e.textContent=s; return e; };
let share;
const hide=()=>{ if(share){ share.remove(); share=null; } };
const begin=Qamir.begin, finish=Qamir.finish;
Qamir.begin=g=>{ hide(); Qamir.oyin=g; return begin(g); };
Qamir.finish=async score=>{
  const g=Qamir.oyin, r=await finish(score);
  const ochko=Math.max(score||0, r.best||0);
  if(r.ok && ochko>0 && g===Qamir.oyin){
    hide();
    const nom=((window.OYINLAR||[]).find(o=>o.id===g)||{}).nom || (g==="otinchi"?"O‘tinchi":g);
    const url=new URL("s/"+g+".html", location.href).href;
    share=make("a","",T[1]); share.href="https://t.me/share/url?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(T[2](nom,ochko));
    share.target="_blank"; share.rel="noopener";
    share.style.cssText="display:block;margin-top:10px;background:#229ed9;color:#fff;padding:13px;border-radius:12px;font:800 15px system-ui;text-align:center;text-decoration:none";
    (document.getElementById("panel")||document.body).append(share);
  }
  return r;
};
addEventListener("DOMContentLoaded",()=>{
  const main=document.querySelector("main"), header=document.querySelector("header"); if(!main||!header) return;
  const now=new Date(), t=new Date(Date.now()+5*3600e3);
  const end=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+(7-(t.getUTCDay()+6)%7));
  const h=Math.floor((end-t)/3600e3);
  const box=make("div","yangi");
  if((now.getMonth()===11)||(now.getMonth()===0&&now.getDate()<15)){
    const gir=make("div","girlyanda"); gir.setAttribute("aria-hidden","true");
    for(let i=0;i<60;i++) gir.append(document.createElement("i"));
    header.after(gir);
    const kun=Math.round((Date.UTC(2027,0,1)-Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()))/864e5);
    const S={uz:`🎄 Yangi yilgacha ${kun} kun qoldi!`,ru:`🎄 До Нового года: ${kun} дн.`,en:`🎄 ${kun} days until New Year!`};
    box.append(make("h2","",kun>0?S[til]||S.uz:T[4]));
  }
  box.append(make("p","",T[3](Math.floor(h/24),h%24)));
  const tg=make("a","tg",T[0]); tg.href="https://t.me/Qamirgame"; tg.target="_blank"; tg.rel="noopener";
  box.append(tg); main.prepend(box);
  main.append(make("p","eslatma",T[5]));
});
})();
