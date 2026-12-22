// Portfolio v18: what moves in the crystal look.
// 1. His J mark on the first screen turns as the page is scrolled (33 pictures rendered in Blender, drawn on a canvas,
//    one blended into the next). It arrives with a short turn, once. Nothing here runs by a clock after that.
// 2. "What I publish": the film plays while it is on screen; under it one published piece plays at a time, in turn, or
//    the one under the pointer. One Pause holds both. With less motion asked for, everything is a still picture.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(max-width: 720px)");
  const saving = !!(navigator.connection && navigator.connection.saveData);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // ── 1. The crystal J
  const box = document.querySelector(".hero-j");
  const REST = 26, LAST = 32, END = 0;   // the picture it rests on (the <img> in the page: its facets show), the last one, and where the scroll leads
  if (box && !reduce.matches && !saving) {
    const canvas = box.querySelector("canvas"), ctx = canvas.getContext("2d");
    const step = phone.matches ? 3 : 1;  // a phone loads a third of the pictures; the blend covers the gaps
    const ids = []; for (let i = 0; i <= LAST; i += step) ids.push(i); if (ids[ids.length - 1] !== LAST) ids.push(LAST);
    const pics = new Map();
    let shown = -1, at = 0, ready = false, queued = false, t0 = 0;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1), r = box.getBoundingClientRect(); canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); shown = -1; };
    function draw(f) {
      f = clamp(f, 0, LAST);
      if (Math.abs(f - shown) < 0.02) return;
      shown = f;
      let a = ids[0], b = ids[0];
      for (const i of ids) { if (i <= f) a = i; if (i >= f) { b = i; break; } }
      const t = b === a ? 0 : (f - a) / (b - a), W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      // the first at full strength, the next over it: a plain cross-fade would let the page show through at half way
      ctx.globalAlpha = 1; ctx.drawImage(pics.get(t > 0.5 ? b : a), 0, 0, W, H);
      const o = t > 0.5 ? 1 - t : t;
      if (o > 0.02) { ctx.globalAlpha = o; ctx.drawImage(pics.get(t > 0.5 ? a : b), 0, 0, W, H); ctx.globalAlpha = 1; }
    }
    const goal = () => { const h = box.getBoundingClientRect().height * 1.9 + 120; return REST + (END - REST) * clamp(scrollY / h, 0, 1); };
    function tick(now) {
      queued = false;
      const intro = clamp((now - t0) / 1300, 0, 1), e = 1 - Math.pow(1 - intro, 3);
      const to = goal() * e;
      at += (to - at) * (intro < 1 ? 1 : 0.28);
      draw(at);
      if (intro < 1 || Math.abs(to - at) > 0.05) queue();
    }
    const queue = () => { if (!queued && ready) { queued = true; requestAnimationFrame(tick); } };
    const start = () => {
      Promise.all(ids.map((i) => new Promise((ok, no) => { const im = new Image(); im.onload = () => { pics.set(i, im); ok(); }; im.onerror = no; im.src = `img/ja/${String(i).padStart(2, "0")}.webp`; })))
        .then(() => {
          size(); ready = true;
          // the turn on arrival only if the first screen is still in view; otherwise it is simply where the scroll says
          if (scrollY < 80) { t0 = performance.now(); at = 0; draw(0); } else { t0 = -1e4; at = goal(); draw(at); }
          box.classList.add("is-drawn");
          queue();
        }).catch(() => { /* a picture did not load: the still one stays */ });
    };
    if (document.readyState === "complete") start(); else addEventListener("load", start);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", () => { if (ready) { size(); draw(at); queue(); } });
  }

  // ── 2. The film and the pieces
  const sec = document.querySelector("#channels");
  if (!sec) return;
  const film = sec.querySelector(".film-frame"), ctl = sec.querySelector(".play-ctl");
  const pieces = [...sec.querySelectorAll(".piece")];
  const TURN = 4200;
  let filmIn = false, piecesIn = false, held = reduce.matches || saving, over = null, cur = -1, timer = null;
  const busy = () => document.hidden || document.documentElement.classList.contains("has-window");
  function play(host) {
    const v = host.querySelector("video");
    if (!v.src) v.src = v.dataset.src;
    const p = v.play();
    if (p) p.then(() => host.classList.add("is-playing")).catch(() => { /* the still picture stays */ });
  }
  function stop(host, rewind) {
    const v = host.querySelector("video");
    if (!v.src) return;
    v.pause();
    if (rewind) { host.classList.remove("is-playing"); v.currentTime = 0; }
  }
  function one(i) {
    pieces.forEach((p, k) => { if (k !== i) stop(p, true); });
    cur = i;
    if (i >= 0) play(pieces[i]);
  }
  function next() {
    // on a phone the strip passes sideways: only a piece that is really in view takes its turn
    const inView = pieces.map((p, i) => { const r = p.getBoundingClientRect(); return r.left > -r.width * 0.4 && r.right < innerWidth + r.width * 0.4 ? i : -1; }).filter((i) => i >= 0);
    if (inView.length) one(inView[(inView.indexOf(cur) + 1) % inView.length]);
  }
  function sync() {
    clearInterval(timer); timer = null;
    const on = !held && !busy();
    if (on && filmIn) play(film); else stop(film, false);
    if (on && over !== null) one(over);
    else if (on && piecesIn && !filmIn) { next(); timer = setInterval(next, TURN); }
    else one(-1);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { filmIn = e.intersectionRatio >= 0.5; sync(); }, { threshold: [0, 0.5] }).observe(film);
    new IntersectionObserver(([e]) => { piecesIn = e.intersectionRatio >= 0.35; sync(); }, { threshold: [0, 0.35] }).observe(sec.querySelector(".pieces"));
  }
  pieces.forEach((p, i) => {
    p.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { over = i; sync(); } });
    p.addEventListener("pointerleave", () => { if (over !== null) { over = null; sync(); } });
  });
  const words = () => { const es = document.documentElement.lang === "es"; ctl.textContent = held ? (es ? "Reproducir" : "Play") : (es ? "Pausa" : "Pause"); ctl.setAttribute("aria-pressed", String(held)); };
  ctl.addEventListener("click", () => { held = !held; words(); sync(); });
  document.addEventListener("langchange", words);
  document.addEventListener("visibilitychange", sync);
  // a window opening or closing over the page holds or frees them
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  words();
})();
