/* Tema natalizio di Azione Under 30 Marche.
   Si accende da solo dall'8 dicembre al 6 gennaio compreso (ora italiana) e si spegne da solo il 7 gennaio.
   Anteprima: aggiungi ?natale=1 all'indirizzo; per vedere il sito senza tema: ?natale=0.
   Colori del sito: blu, blu notte, bianco e giallo. Niente rosso né verde. */
(function () {
  "use strict";
  var q = location.search, force = /[?&]natale=1\b/.test(q), off = /[?&]natale=0\b/.test(q);
  function romeDate() {
    try {
      var p = new Intl.DateTimeFormat("it-IT", { timeZone: "Europe/Rome", month: "numeric", day: "numeric" }).formatToParts(new Date());
      var m = 0, d = 0; p.forEach(function (x) { if (x.type === "month") m = +x.value; if (x.type === "day") d = +x.value; });
      return { m: m, d: d };
    } catch (e) { var n = new Date(); return { m: n.getMonth() + 1, d: n.getDate() }; }
  }
  var r = romeDate();
  var season = (r.m === 12 && r.d >= 8) || (r.m === 1 && r.d <= 6);
  if (off || (!season && !force)) return;

  var root = /\/(rassegna|eventi|social|voci|avamposto|presentazione)\//.test(location.pathname) ? "../" : "";
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 6.9H22l-6 4.6 2.3 7.1L12 16.3 5.7 20.6 8 13.5 2 8.9h7.6z"/></svg>';

  var css = [
    ".natale-strip{position:relative;z-index:60;background:linear-gradient(90deg,#0C1467,#312781 50%,#0C1467);color:#fff;font-family:Montserrat,Arial,sans-serif;",
    "font-weight:700;font-size:14px;letter-spacing:-.005em;line-height:1.35;text-align:center;padding:10px 44px;border-bottom:2px solid #FCCA00;overflow:hidden}",
    ".natale-strip b{color:#FCCA00;font-weight:800}",
    ".natale-strip a{color:#FCCA00;text-decoration:underline;text-underline-offset:3px}",
    ".natale-strip .ns-star{display:inline-block;width:13px;height:13px;margin:0 8px;vertical-align:-1px;fill:#FCCA00;animation:nsTw 2.4s ease-in-out infinite}",
    ".natale-strip .ns-star:last-of-type{animation-delay:1.2s}",
    ".natale-strip button{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.12);",
    "color:#fff;font:700 18px/30px Montserrat,Arial,sans-serif;cursor:pointer;padding:0}",
    ".natale-strip button:hover,.natale-strip button:focus-visible{background:rgba(255,255,255,.25)}",
    ".natale-lights{position:relative;z-index:59;height:16px;pointer-events:none;background-color:#0C1467;background-image:radial-gradient(circle at 50% 30%,#FCCA00 0 3px,transparent 4px),",
    "radial-gradient(circle at 50% 30%,#ffffff 0 3px,transparent 4px);background-size:44px 16px,44px 16px;background-position:0 0,22px 0;",
    "background-repeat:repeat-x;animation:nsBlink 1.6s steps(2) infinite;opacity:.9}",
    "@keyframes nsBlink{50%{background-position:22px 0,0 0}}",
    "@keyframes nsTw{0%,100%{transform:scale(1) rotate(0);opacity:1}50%{transform:scale(.7) rotate(20deg);opacity:.6}}",
    "#natale-neve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998}",
    "@media (max-width:600px){.natale-strip{font-size:13px;padding:9px 40px}.natale-strip .ns-star{margin:0 5px}}",
    "@media (prefers-reduced-motion:reduce){.natale-strip .ns-star,.natale-lights{animation:none}}"
  ].join("");
  var st = document.createElement("style"); st.id = "natale-css"; st.textContent = css; document.head.appendChild(st);

  function strip() {
    var hidden = false; try { hidden = sessionStorage.getItem("natale-chiuso") === "1"; } catch (e) {}
    if (hidden) return;
    var d = document.createElement("div"); d.className = "natale-strip"; d.setAttribute("role", "note");
    d.innerHTML = '<span class="ns-star">' + STAR + "</span><b>Buone feste</b> da Azione Under 30 Marche. Ci rivediamo nel 2027 con una sorpresa: " +
      '<a href="' + root + '#unisciti">iscriviti alla newsletter</a> per non perderla.<span class="ns-star">' + STAR + "</span>" +
      '<button type="button" aria-label="Chiudi gli auguri">×</button>';
    var lights = document.createElement("div"); lights.className = "natale-lights"; lights.setAttribute("aria-hidden", "true");
    d.querySelector("button").addEventListener("click", function () { d.remove(); lights.remove(); try { sessionStorage.setItem("natale-chiuso", "1"); } catch (e) {} });
    document.body.insertBefore(lights, document.body.firstChild);
    document.body.insertBefore(d, document.body.firstChild);
  }

  function snow() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas"); cv.id = "natale-neve"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1), flakes = [];
    function size() {
      W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, Math.max(35, W * H / 14000)));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function make(anywhere) {
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r: 1 + Math.random() * 2.6, v: .35 + Math.random() * .9,
        sw: Math.random() * Math.PI * 2, gold: Math.random() < .12, a: .45 + Math.random() * .5 };
    }
    var last = 0, raf = 0;
    function tick(t) {
      raf = requestAnimationFrame(tick);
      var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * dt; f.sw += .02 * dt; f.x += Math.sin(f.sw) * .35 * dt;
        if (f.y > H + 6) flakes[i] = f = make(false);
        ctx.globalAlpha = f.a; ctx.fillStyle = f.gold ? "#FCCA00" : "#ffffff";
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        if (!f.gold) { ctx.globalAlpha = f.a * .55; ctx.strokeStyle = "#B9BCEB"; ctx.lineWidth = .8; ctx.stroke(); } // si vede anche sugli sfondi chiari
      }
    }
    size(); addEventListener("resize", size);
    document.addEventListener("visibilitychange", function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = 0; raf = requestAnimationFrame(tick); } });
    raf = requestAnimationFrame(tick);
  }

  function start() { strip(); snow(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
