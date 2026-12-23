/* Uch til: o'zbek, rus, ingliz. Sahifadagi va o'yin maydonidagi yozuvlarni tarjima qiladi. */
(() => {
"use strict";
let til = "uz"; try { til = localStorage.getItem("qamir_til") || "uz"; } catch(e){}
// Har qator: o'zbekcha|ruscha|inglizcha
const L = `O'tinchi|Дровосек|Lumberjack
Uchar gilam|Ковёр-самолёт|Flying Carpet
Meva kesar|Резать фрукты|Fruit Slicer
Penalti|Пенальти|Penalty
Tez yo'l|Быстрая дорога|Fast Road
Kamonchi|Лучник|Archer
Marvarid|Жемчужины|Pearls
Minora|Башня|Tower
Yulduz jangi|Звёздный бой|Star Battle
Pufak otar|Стрелок пузырей|Bubble Shooter
Bulutda sakrash|Прыжки по облакам|Cloud Jump
Ilon|Змейка|Snake
G'isht buzar|Разбей кирпичи|Brick Breaker
Qo'shaloq|Сложи числа|Number Merge
Kuy xotira|Музыкальная память|Melody Memory
Chap yoki o'ngga bosib daraxtni chop. Shoxga urilma.|Жми слева или справа и руби дерево. Не задень ветку.|Tap left or right to chop. Avoid the branches.
Bosib tursang gilam ko'tariladi, qo'yib yuborsang tushadi. Minoralarga tegma, yulduzlarni yig'.|Держи — ковёр поднимается, отпусти — опускается. Не задевай башни, собирай звёзды.|Hold to rise, release to fall. Dodge towers and collect stars.
Barmog'ing bilan mevalarni kes. Bir zarbada ko'p kessang, qo'shimcha ochko. Tikanga tegma!|Режь фрукты пальцем. Много за раз — бонус. Не трогай колючки!|Swipe to slice fruit. Slice many at once for a bonus. Avoid thorns!
Darvozaning qayeriga tepmoqchi bo'lsang, o'sha yerga bos. Halqaga tushirsang 3 ochko.|Нажми туда, куда хочешь ударить. Попадание в кольцо — 3 очка.|Tap where you want to shoot. Hitting the ring gives 3 points.
Mashinani barmoq bilan sur yoki ← → tugmalarini bos. Tangalarni yig', to'qnashma.|Веди машину пальцем или клавишами ← →. Собирай монеты, не врезайся.|Drag the car or use ← →. Collect coins, don't crash.
Bosib o'q ot. Aylanayotgan nishondagi boshqa o'qlarga tegma, olmalarni ur.|Нажимай, чтобы стрелять. Не попади в другие стрелы, бей по яблокам.|Tap to shoot. Don't hit other arrows, hit the apples.
Yonma-yon toshlarni sur: 3 ta bir xili qator bo'lsa, yo'qoladi. Vaqt tugamasin.|Меняй соседние камни: 3 в ряд исчезают. Следи за временем.|Swap neighbours: 3 in a row vanish. Watch the time.
Blok ustma-ust kelganda bos. Aniq tushirsang, minora torayib ketmaydi.|Жми, когда блок над башней. При точном попадании башня не сужается.|Tap when the block lines up. A perfect drop keeps the tower wide.
Kemani barmoq bilan boshqar, u o'zi otadi. Dushmanlardan qoch, kuchaytirgichlarni ol.|Веди корабль пальцем, он стреляет сам. Уклоняйся от врагов, бери бонусы.|Drag the ship; it fires itself. Dodge enemies, grab power-ups.
Mo'ljalla va qo'yib yubor. 3 ta bir xil rang yig'ilsa, yoriladi.|Прицелься и отпусти. 3 одного цвета лопаются.|Aim and release. 3 of one colour pop.
Barmoqni chap-o'ngga sur yoki ← → bos. Bulutdan bulutga sakrab, eng balandga chiq.|Веди пальцем или жми ← →. Прыгай по облакам как можно выше.|Drag or use ← →. Jump from cloud to cloud as high as you can.
Surib yoki strelkalar bilan boshqar. Anorni ye, devorga va o'zingga urilma.|Управляй свайпом или стрелками. Ешь гранаты, не врезайся в стены и в себя.|Swipe or use arrows. Eat pomegranates, avoid walls and yourself.
Taxtachani sur, to'pni tushirma. G'ishtlardan tushgan sovg'alarni tut.|Двигай платформу, не роняй мяч. Лови подарки из кирпичей.|Move the paddle, keep the ball up. Catch gifts from bricks.
Surib bir xil sonlarni qo'sh. Joy qolmasa, o'yin tugaydi.|Свайпай и складывай одинаковые числа. Нет места — игра окончена.|Swipe to merge equal numbers. No space means game over.
Yongan ranglarni eslab qol va xuddi shu tartibda bos.|Запомни цвета и нажми в том же порядке.|Remember the colours and tap them in the same order.
Ekranning chap yoki o'ng tomoniga bosib daraxtni chop. Kompyuterda ← va → tugmalari. Shoxga urilma, kuching tugab qolmasin!|Жми слева или справа, чтобы рубить. На компьютере клавиши ← и →. Не задень ветку и не трать все силы!|Tap left or right to chop. On a computer use ← and →. Avoid branches and keep your energy up!
Qamir Game — 15 ta bepul o'yin|Qamir Game — 15 бесплатных игр|Qamir Game — 15 free games
O'yinlar|Игры|Games
Hafta kuchlilari|Лидеры недели|Weekly leaders
Hafta|Неделя|Week
Umumiy reyting|Общий рейтинг|Overall ranking
Har bir o'yinda 1-o'rin 10 ball, 2-o'rin 9 ball, 10-o'rin 1 ball beradi. Hafta dushanba kuni yangilanadi.|В каждой игре 1-е место даёт 10 баллов, 2-е — 9, 10-е — 1. Неделя обновляется в понедельник.|In each game 1st place gives 10 points, 2nd 9, 10th 1. The week resets on Monday.
O'yin|Игра|Game
1-o'rin|1-е место|1st
2-o'rin|2-е место|2nd
3-o'rin|3-е место|3rd
Ismingni yoz va o'yna|Напиши имя и играй|Enter your name and play
Qaytganingdan xursandmiz|С возвращением|Welcome back
Ism|Имя|Name
Login|Логин|Username
Parol|Пароль|Password
Boshlash|Начать|Start
Kirish|Войти|Log in
Chiqish|Выйти|Log out
Akkauntim bor, kirish|У меня есть аккаунт|I have an account
Yangi akkaunt ochish|Создать аккаунт|Create account
Sayt kirish vaqti, IP manzil va qurilma turini saqlaydi. Reytingda faqat isming ko'rinadi.|Сайт сохраняет время входа, IP-адрес и тип устройства. В рейтинге видно только имя.|The site stores visit time, IP address and device type. Only your name appears in rankings.
Bu hafta hali rekord yo'q|На этой неделе рекордов нет|No record this week
Hali hech kim o'ynamadi. Birinchi bo'l!|Пока никто не играл. Будь первым!|Nobody has played yet. Be the first!
Rekording:|Твой рекорд:|Your best:
Hamma o'yinlar|Все игры|All games
Boshqa o'yin|Другая игра|Other game
Bu hafta kuchlilar|Лидеры этой недели|This week's leaders
Davom etish uchun bos|Нажми, чтобы продолжить|Tap to continue
Yana o'ynash|Играть ещё|Play again
Natija saqlanmoqda…|Сохраняем результат…|Saving score…
Ovoz: o'chiq|Звук: выкл|Sound: off
Ovoz: yoniq|Звук: вкл|Sound: on
zarba|ударов|hits
rekord|рекорд|best
Yangi rekord!|Новый рекорд!|New record!
Shoxga urilding|Ты задел ветку|You hit a branch
Kuching tugadi|Силы кончились|Out of energy
Yuqoridagi keyingi shoxga oldindan qarab tur.|Смотри заранее на следующую ветку.|Watch the next branch ahead.
Tezroq ur: har bir zarba kuch qaytaradi.|Руби быстрее: каждый удар возвращает силы.|Chop faster: each hit restores energy.
Asal! Kuch qaytdi|Мёд! Силы вернулись|Honey! Energy restored
Qattiq g'o'lalar: 2 marta ur!|Твёрдые брёвна: бей 2 раза!|Hard logs: hit twice!
keyingi|дальше|next
Bosib tur|Держи|Hold
Qo'yib yubor|Отпусти|Release
Yangi ranglar!|Новые цвета!|New colours!
Xato|Ошибка|Wrong
Tingla|Слушай|Listen
Barakalla!|Молодец!|Well done!
Aralashtirildi|Перемешано|Shuffled
O'tib ketdi|Пропустил|Missed
Aniq!|Точно!|Perfect!
Vaqt tugadi|Время вышло|Time's up
Darvozaga tegmadi|Мимо ворот|Off target
Darvozabon ushladi|Вратарь поймал|Keeper saved it
Halqaga! +3|В кольцо! +3|Ring! +3
Gol!|Гол!|Goal!
Olma! +3|Яблоко! +3|Apple! +3
Yaqin! +5|Впритык! +5|Close! +5
Boshliq keldi!|Пришёл босс!|Boss incoming!
Kuch +1|Сила +1|Power +1
Jon +1|Жизнь +1|Life +1
Serverga ulanib bo'lmadi. Internetni tekshiring.|Нет связи с сервером. Проверьте интернет.|Can't reach the server. Check your connection.
Natija saqlanmadi: serverga ulanib bo'lmadi.|Результат не сохранён: нет связи.|Score not saved: no connection.
Ism 2 tadan 24 tagacha harf bo'lsin.|Имя: от 2 до 24 букв.|Name must be 2 to 24 letters.
Login 3-20 ta lotin harfi yoki raqam bo'lsin.|Логин: 3–20 латинских букв или цифр.|Username: 3–20 Latin letters or digits.
Parol kamida 6 belgi bo'lsin.|Пароль минимум 6 знаков.|Password needs at least 6 characters.
Bu login band.|Этот логин занят.|This username is taken.
Login yoki parol noto'g'ri.|Неверный логин или пароль.|Wrong username or password.
Qaytadan kiring.|Войдите снова.|Please log in again.
Natija qabul qilinmadi.|Результат не принят.|Score was not accepted.
Juda ko'p urinish. 10 daqiqadan keyin qaytadan urining.|Слишком много попыток. Повторите через 10 минут.|Too many attempts. Try again in 10 minutes.`;
const D = {}, k = til === "ru" ? 1 : 2;
for (const q of L.split("\n")) { const a = q.split("|"); D[a[0]] = a[k]; }
const ru = til === "ru";
// Ichida son yoki ism bor yozuvlar
const R = [
  [/^Hafta kuchlisi:(.*)$/, m => (ru ? "Лидер недели:" : "Week's best:") + m[1]],
  [/^(\d+) ball$/, m => m[1] + (ru ? " баллов" : " points")],
  [/^(\d+)-daraja · Rekord (\d+)$/, m => ru ? `Уровень ${m[1]} · Рекорд ${m[2]}` : `Level ${m[1]} · Best ${m[2]}`],
  [/^Natija saqlandi\. Bu hafta (\d+)-o'rindasan\.$/, m => ru ? `Сохранено. Ты на ${m[1]}-м месте.` : `Saved. You are #${m[1]} this week.`],
  [/^Yangi shaxsiy rekord! Bu hafta (\d+)-o'rindasan\.$/, m => ru ? `Личный рекорд! Ты на ${m[1]}-м месте.` : `New personal best! You are #${m[1]} this week.`],
  [/^Shaxsiy rekording: (.+)\. Bu hafta (\d+)-o'rindasan\.$/, m => ru ? `Твой рекорд: ${m[1]}. Место за неделю: ${m[2]}.` : `Your best: ${m[1]}. Rank this week: ${m[2]}.`],
  [/^(.+) ochko$/, m => m[1] + (ru ? " очков" : " points")],
  [/^(\d+)-bosqich$/, m => (ru ? "Уровень " : "Level ") + m[1]],
  [/^Qaytar: (.+)$/, m => (ru ? "Повтори: " : "Repeat: ") + m[1]],
  [/^Qator tushishiga:(.*)$/, m => (ru ? "До нового ряда:" : "Next row in:") + m[1]],
  [/^(\d+) ta birdan! (\+\d+)$/, m => ru ? `${m[1]} сразу! ${m[2]}` : `${m[1]} at once! ${m[2]}`],
  [/^Aniq (×\d+)$/, m => (ru ? "Точно " : "Perfect ") + m[1]],
  [/^(.+) — Qamir Game$/, m => tr(m[1]) + " — Qamir Game"]
];
function tr(s) {
  if (til === "uz" || typeof s !== "string") return s;
  const t = s.trim(); if (!t) return s;
  let out = D[t];
  if (out == null) for (const [re, f] of R) { const m = t.match(re); if (m) { out = f(m); break; } }
  return out == null ? s : s.replace(t, () => out);
}
function walk(n) {
  if (n.nodeType === 3) {
    const p = n.parentElement;
    if (!p || p.closest("script,style,#who b,#top li,#tb td+td,#qtil")) return;
    const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v;
  } else if (n.nodeType === 1) n.childNodes.forEach(walk);
}
if (til !== "uz") {
  const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (P) for (const f of ["fillText","strokeText","measureText"]) { const old = P[f]; P[f] = function(s, ...a) { return old.call(this, tr(s), ...a); }; }
}
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.lang = til;
  if (til !== "uz") {
    walk(document.body); document.title = tr(document.title);
    new MutationObserver(list => list.forEach(m => m.type === "characterData" ? walk(m.target) : m.addedNodes.forEach(walk)))
      .observe(document.body, { childList:true, subtree:true, characterData:true });
  }
  // Til tanlash faqat bosh sahifada
  const head = document.querySelector("header"); if (!head) return;
  const box = document.createElement("div"); box.id = "qtil"; box.style.cssText = "display:flex;gap:4px;margin-left:auto;margin-right:12px";
  for (const [id, n] of [["uz","UZ"],["ru","RU"],["en","EN"]]) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = n;
    b.style.cssText = "font:inherit;font-weight:700;border:0;border-radius:8px;padding:6px 10px;cursor:pointer;color:#14272b;background:" + (id === til ? "#ffc43d" : "#fff");
    b.onclick = () => { try { localStorage.setItem("qamir_til", id); } catch(e){} location.reload(); };
    box.append(b);
  }
  head.insertBefore(box, document.getElementById("who"));
});
})();
