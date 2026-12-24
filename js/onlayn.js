/* "Men saytdaman" signali: admin panelidagi onlayn hisobi uchun */
(() => {
"use strict";
if(!window.QAMIR_API) return;
let id=Qamir.S.get("qurilma");
if(!id){ id=Math.random().toString(36).slice(2)+Date.now().toString(36); Qamir.S.set("qurilma",id); }
const oyin=location.pathname.endsWith("otinchi.html")?"otinchi":new URLSearchParams(location.search).get("g")||"";
const yubor=o=>fetch(QAMIR_API.replace(/\/+$/,"")+"/rest/v1/rpc/qamir_ping",{method:"POST",keepalive:true,headers:{apikey:QAMIR_KEY,"Content-Type":"application/json"},body:JSON.stringify({qurilma:id,token:Qamir.S.get("token")||"",oyin:o})}).catch(()=>{});
const ping=()=>yubor(document.hidden?"-":oyin);
ping(); setInterval(()=>{ if(!document.hidden) yubor(oyin); },5000);
document.addEventListener("visibilitychange",ping); addEventListener("pagehide",()=>yubor("-")); addEventListener("pageshow",ping);
})();
