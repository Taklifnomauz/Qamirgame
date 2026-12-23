/* Qishki mavzu. Mavsum tugagach o'chirish: pastdagi true ni false qiling. */
(() => {
"use strict";
window.QAMIR_QISH = true;
if (!window.QAMIR_QISH) return;
const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "css/qish.css";
const start = () => {
  document.head.append(css);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.id = "qor"; c.setAttribute("aria-hidden","true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5";
  document.body.append(c);
  const g = c.getContext("2d"), n = document.querySelector("header") ? 80 : 35;
  const F = Array.from({length:n}, () => ({ x:Math.random(), y:Math.random(), r:.8+Math.random()*2, v:.03+Math.random()*.06, p:Math.random()*6 }));
  const size = () => { c.width = innerWidth; c.height = innerHeight; };
  size(); addEventListener("resize", size);
  let last = 0;
  requestAnimationFrame(function loop(t){
    const dt = Math.min(.05, (t-last)/1000 || 0); last = t;
    g.clearRect(0,0,c.width,c.height); g.fillStyle = "#eaf6ff"; g.globalAlpha = .65;
    for (const f of F) { f.y = (f.y + f.v*dt) % 1; g.beginPath(); g.arc(f.x*c.width + Math.sin(t/1400+f.p)*14, f.y*c.height, f.r, 0, 7); g.fill(); }
    requestAnimationFrame(loop);
  });
};
document.readyState === "loading" ? addEventListener("DOMContentLoaded", start) : start();
})();
