"use strict";
/* Server bilan aloqa. QAMIR_API bo'sh bo'lsa, hammasi shu brauzerning o'zida saqlanadi. */
window.Qamir = (() => {
  const S = { get(k){ try { return JSON.parse(localStorage.getItem("qamir_"+k)); } catch(e){ return null; } }, set(k,v){ try { v==null ? localStorage.removeItem("qamir_"+k) : localStorage.setItem("qamir_"+k, JSON.stringify(v)); } catch(e){} } };
  const API = window.QAMIR_API || "", local = !API;
  let dev = S.get("device");
  if (!dev) { dev = [...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,"0")).join(""); S.set("device", dev); }

  async function call(a, d = {}) {
    if (local) return Local[a] ? Local[a](d) : { ok:false, error:"Bu amal uchun server kerak." };
    try {
      const r = await fetch(API.replace(/\/+$/,"")+"/rest/v1/rpc/qamir", { method:"POST", headers:{ "apikey":window.QAMIR_KEY, "Content-Type":"application/json" }, body: JSON.stringify({ req:{ a, device:dev, token:S.get("token")||"", ...d } }) });
      const j = await r.json();
      if (!r.ok) return { ok:false, error:"Server xatosi: "+(j.message||r.status) };
      if (j.auth) { S.set("token", null); S.set("user", null); }
      return j;
    } catch(e) { return { ok:false, net:true, error:"Serverga ulanib bo'lmadi. Internetni tekshiring." }; }
  }
  const mon = t => { const d = new Date(t); d.setHours(0,0,0,0); d.setDate(d.getDate() - (d.getDay()+6)%7); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
  /* ---- serversiz rejim ---- */
  const Local = {
    visit(){ return { ok:true, user:S.get("user") }; },
    register(d){ const name=(d.name||"").trim().replace(/\s+/g," "); if(name.length<2||name.length>24) return {ok:false,error:"Ism 2 tadan 24 tagacha harf bo'lsin."}; return { ok:true, token:"local", user:{ id:name.toLowerCase(), name, login:name } }; },
    logout(){ return { ok:true }; },
    start({game}){ const u=S.get("user"); return u ? { ok:true, play:game, best:Math.max(0,...(S.get("scores")||[]).filter(s=>s.u===u.id&&s.g===game).map(s=>s.s)) } : {ok:false,auth:true}; },
    score({play,score}){
      const u=S.get("user"), all=S.get("scores")||[], w=mon(Date.now()), old=Math.max(0,...all.filter(s=>s.u===u.id&&s.g===play).map(s=>s.s));
      const e=all.find(s=>s.u===u.id&&s.g===play&&s.w===w); if(e){ e.s=Math.max(e.s,score); e.n=u.name; } else all.push({u:u.id,n:u.name,g:play,w,s:score}); S.set("scores",all);
      const top=Local.week({}).games[play]||[]; return { ok:true, best:Math.max(old,score), record:score>old, place:1+all.filter(s=>s.g===play&&s.w===w&&s.s>all.find(x=>x.u===u.id&&x.g===play&&x.w===w).s).length, top };
    },
    week({week}){
      const all=S.get("scores")||[], w=week||mon(Date.now()), u=S.get("user")||{}, games={}, pt={}, best={};
      for(const o of OYINLAR){ const l=all.filter(s=>s.g===o.id&&s.w===w&&s.s>0).sort((a,b)=>b.s-a.s); games[o.id]=l.slice(0,3).map(s=>({name:s.n,score:s.s,me:s.u===u.id})); l.slice(0,10).forEach((s,i)=>{ const p=pt[s.u]=pt[s.u]||{name:s.n,points:0,wins:0,me:s.u===u.id}; p.points+=10-i; if(!i)p.wins++; }); }
      for(const s of all) if(s.u===u.id) best[s.g]=Math.max(best[s.g]||0,s.s);
      return { ok:true, week:w, weeks:[...new Set([mon(Date.now()),...all.map(s=>s.w)])].sort().reverse(), games, best, overall:Object.values(pt).sort((a,b)=>b.points-a.points||b.wins-a.wins).slice(0,10) };
    }
  };
  let play = null, wait = null;
  const Q = {
    local, S, call,
    user: () => S.get("token") && S.get("user"),
    async enter(kind, d) { const r = await call(kind, { ...d, screen:screen.width+"x"+screen.height, src:location.hostname }); if (r.ok) { S.set("token", r.token); S.set("user", r.user); } return r; },
    async logout() { await call("logout"); S.set("token", null); S.set("user", null); },
    // bitta brauzer oynasi = bitta kirish
    async visit() { let v; try { v = sessionStorage.getItem("qv"); sessionStorage.setItem("qv","1"); } catch(e){} if (!v) return call("visit", { screen:screen.width+"x"+screen.height, src:location.hostname }); },
    begin(game) { play = null; wait = call("start", { game }).then(r => { if (r.ok) { play = r.play; const u = S.get("user"), a = S.get("plays") || {}; if (u) { const m = a[u.id] = a[u.id] || {}; m[game] = (m[game]||0) + 1; S.set("plays", a); } } return r; }); return wait; },
    async finish(score) { await wait; if (play == null) return { ok:false, error:"Natija saqlanmadi: serverga ulanib bo'lmadi." }; const p = play; play = null; return call("score", { play:p, score }); },
    guard(id) { if (!Q.user()) { location.replace("index.html#" + id); return false; } Q.visit(); return true; }
  };
  return Q;
})();
