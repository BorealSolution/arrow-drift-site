(async function () {
  "use strict";
  const T = window.ARROW_TEXT, play = document.getElementById("play"), mine = document.querySelector(".mine");
  const line = mine.querySelector("p"), share = mine.querySelector("button"), label = share.textContent;
  const d = new Date();
  const day = Math.max(1, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 31)) / 864e5) + 1);
  let me = {}; // { day, lost, hearts (once won), streak, won (last day won) }
  try { me = JSON.parse(localStorage.getItem("arrow-daily")) || {}; } catch (e) {}
  if (me.day !== day) me = { day, lost: 0, streak: me.won === day - 1 ? me.streak : 0, won: me.won };
  const save = () => { try { localStorage.setItem("arrow-daily", JSON.stringify(me)); } catch (e) {} };
  const score = () => "❤️".repeat(me.hearts) + "🤍".repeat(3 - me.hearts) + " " + T.tries.replace("#", me.lost + 1);
  function show() {
    mine.hidden = !me.hearts;
    if (me.hearts) line.textContent = `#${day} ${score()}. ${me.streak === 1 ? T.streak1 : T.streak.replace("#", me.streak)}. ${T.next}`;
  }
  play.addEventListener("finish", (e) => {
    if (me.hearts) return; // the first win of the day counts
    if (e.detail.won) { me.hearts = e.detail.hearts; me.streak = (me.streak || 0) + 1; me.won = day; } else me.lost++;
    save(); show();
  });
  share.addEventListener("click", async () => {
    const text = `${T.name} #${day}\n${score()}\n${document.querySelector("link[rel=canonical]").href}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); share.textContent = T.copied; setTimeout(() => { share.textContent = label; }, 2500); }
    } catch (e) { if (e.name !== "AbortError") prompt(label, text); }
  });
  show();
  try {
    const r = await fetch(`${window.ARROW_ROOT}daily/${(day - 1) % window.ARROW_DAYS + 1}.json`);
    if (!r.ok) throw r.status;
    const level = window.ARROW_LEVEL = await r.json();
    T.label = T.label.replace("#", level.a.length);
    T.won = T.won.replace("@", level.name[document.documentElement.lang.slice(0, 2)]);
    const s = document.createElement("script");
    s.src = window.ARROW_ROOT + "play.js?v=2";
    document.body.append(s);
  } catch (e) { play.querySelector(".wait").textContent = T.failed; }
})();
