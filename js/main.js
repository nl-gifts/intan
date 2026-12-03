(function () {
  const C = window.CONTENT;
  const $ = id => document.getElementById(id);

  /* ---------- Text from content.js ---------- */
  $("top-name").textContent = `${C.name}'s Day`;
  $("top-date").textContent = C.dateText;
  $("foot-date").textContent = C.dateText;
  $("hero-name").textContent = C.name;
  $("hero-nick").textContent = C.nickname;
  $("hero-thanks").textContent = `“ ${C.thankYou} ”`;
  $("gate-question").textContent = C.passwordQuestion;
  $("after-title").textContent = `Happy Birthday, ${C.name}!`;

  /* ---------- Password gate ---------- */
  const gate = $("gate");
  function unlock() {
    gate.classList.add("open");
    document.body.classList.remove("locked");
    try { sessionStorage.setItem("intan_ok", "1"); } catch (e) {}
  }
  let ok = false;
  try { ok = sessionStorage.getItem("intan_ok") === "1"; } catch (e) {}
  if (ok) { gate.style.display = "none"; document.body.classList.remove("locked"); }
  let tries = 0;
  $("gate-form").addEventListener("submit", e => {
    e.preventDefault();
    const val = $("gate-input").value.trim();
    if (val === String(C.password).trim()) {
      $("gate-msg").style.color = "#2c3b78";
      $("gate-msg").textContent = "Welcome, birthday girl ✨";
      setTimeout(unlock, 700);
    } else {
      tries++;
      const card = gate.querySelector(".gate-card");
      card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
      $("gate-msg").textContent = tries < 3
        ? "Hmm, not quite… try again 🙂"
        : "Think back to the first time we all met here 🇳🇱";
      $("gate-input").select();
    }
  });

  /* ---------- Sparkles ---------- */
  const starPath = '<svg viewBox="0 0 20 20"><path d="M10 0 C10.6 6 14 9.4 20 10 C14 10.6 10.6 14 10 20 C9.4 14 6 10.6 0 10 C6 9.4 9.4 6 10 0Z"/></svg>';
  [[18, 22, 16], [80, 16, 12], [84, 33, 20], [15, 38, 10], [34, 40, 10], [66, 40, 10], [8, 60, 14], [92, 58, 12]].forEach(([x, y, s], i) => {
    const el = document.createElement("span");
    el.className = "spark";
    el.style.cssText = `left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${i * .45}s`;
    el.innerHTML = starPath;
    $("sparkles").appendChild(el);
  });

  /* ---------- Heart of photos ---------- */
  const mask = [
    ".XX...XX.",
    "XXXX.XXXX",
    "XXXXXXXXX",
    "XXXXXXXXX",
    ".XXXXXXX.",
    "..XXXXX..",
    "...XXX...",
    "....X...."
  ];
  const bigs = [[1, 1], [6, 1], [3, 3], [5, 3]]; // 2x2 tiles (col,row of top-left)
  // (3,3) and (5,3) would overlap with each other only if adjacent — they are not (cols 3-4 and 5-6)
  const used = new Set();
  const tiles = [];
  bigs.forEach(([c, r]) => {
    tiles.push({ c, r, s: 2 });
    [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([dc, dr]) => used.add(`${c + dc},${r + dr}`));
  });
  mask.forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch === "X" && !used.has(`${c},${r}`)) tiles.push({ c, r, s: 1 });
  }));
  const heart = $("heart");
  tiles.forEach((t, i) => {
    const el = document.createElement("div");
    el.className = "tile";
    el.style.gridColumn = `${t.c + 1} / span ${t.s}`;
    el.style.gridRow = `${t.r + 1} / span ${t.s}`;
    el.style.transitionDelay = `${(t.r * 9 + t.c) * 18}ms`;
    t.el = el;
    heart.appendChild(el);
  });

  async function listPhotos() {
    try {
      const res = await fetch(`https://api.github.com/repos/${C.repo}/contents/photos`);
      if (!res.ok) throw new Error(res.status);
      const files = await res.json();
      const imgs = files.filter(f => f.type === "file" && /\.(jpe?g|png|webp|gif|avif)$/i.test(f.name)).map(f => "photos/" + f.name);
      if (imgs.length) return imgs;
    } catch (e) { /* fall back to the list in content.js */ }
    return C.photos || [];
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function setPhoto(tile, src) {
    let img = tile.el.querySelector("img");
    if (!img) { img = document.createElement("img"); img.loading = "lazy"; img.alt = ""; tile.el.appendChild(img); }
    img.style.opacity = 0;
    img.onload = () => { img.style.opacity = 1; };
    img.src = src;
    tile.el.classList.add("has");
    tile.src = src;
  }
  let allPhotos = [];
  listPhotos().then(photos => {
    const featured = (C.featuredPhotos || []).filter(Boolean);
    allPhotos = featured.concat(photos.filter(p => !featured.includes(p)));
    const bigTiles = tiles.filter(t => t.s === 2);
    const smallTiles = shuffle(tiles.filter(t => t.s === 1));
    // Featured photos always sit in the big tiles
    bigTiles.forEach((t, i) => { if (featured[i]) setPhoto(t, featured[i]); });
    const freeBig = bigTiles.filter(t => !t.src);
    const pool = shuffle(photos.filter(p => !featured.includes(p)));
    const order = freeBig.concat(smallTiles);
    // Fewer photos than tiles: reuse photos so the heart is always full
    order.forEach((t, i) => { if (pool.length) setPhoto(t, pool[i % pool.length]); });
    const extra = pool.slice(order.length);
    if (extra.length) {
      // More photos than tiles: gently swap one small tile every few seconds
      setInterval(() => {
        const t = order[Math.floor(Math.random() * order.length)];
        const next = extra.shift(); extra.push(t.src); setPhoto(t, next);
      }, 3500);
    }
  });
  new IntersectionObserver((en, ob) => {
    if (en[0].isIntersecting) { heart.classList.add("show"); ob.disconnect(); }
  }, { threshold: .2 }).observe(heart);

  /* ---------- Photo viewer (prev / next / close) ---------- */
  const lb = $("lightbox"), lbImg = $("lb-img");
  let lbIndex = 0;
  function showPhoto(i) {
    const n = allPhotos.length;
    if (!n) return;
    lbIndex = (i + n) % n;
    lbImg.src = allPhotos[lbIndex];
    $("lb-count").textContent = `${lbIndex + 1} / ${n}`;
  }
  function openViewer(src) {
    const i = allPhotos.findIndex(p => src.endsWith(p));
    showPhoto(i < 0 ? 0 : i);
    lb.classList.add("on");
    document.body.style.overflow = "hidden";
  }
  function closeViewer() {
    lb.classList.remove("on");
    document.body.style.overflow = "";
  }
  heart.addEventListener("click", e => {
    if (e.target.tagName === "IMG") openViewer(e.target.src);
  });
  $("lb-prev").addEventListener("click", e => { e.stopPropagation(); showPhoto(lbIndex - 1); });
  $("lb-next").addEventListener("click", e => { e.stopPropagation(); showPhoto(lbIndex + 1); });
  $("lb-close").addEventListener("click", e => { e.stopPropagation(); closeViewer(); });
  lbImg.addEventListener("click", e => e.stopPropagation());
  lb.addEventListener("click", closeViewer); // tap outside the photo closes it
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("on")) return;
    if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
    if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
    if (e.key === "Escape") closeViewer();
  });
  // Swipe left / right on phones
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Cake & candles ---------- */
  const party = $("party");
  const candleXs = [64, 82, 100, 118, 136];
  const colors = ["#f8f5ee", "#8fb2dc", "#f8f5ee", "#8fb2dc", "#f8f5ee"];
  $("candles").innerHTML = candleXs.map((x, i) => `
    <g>
      <rect x="${x - 4}" y="46" width="8" height="36" rx="2" fill="${colors[i]}" stroke="#1b2550" stroke-width="1.2"/>
      <path d="M${x - 4} 56 l8 -4 M${x - 4} 66 l8 -4 M${x - 4} 76 l8 -4" stroke="#1b2550" stroke-width="1" opacity=".5"/>
      <line x1="${x}" y1="46" x2="${x}" y2="41" stroke="#333" stroke-width="1.4"/>
      <circle class="halo" cx="${x}" cy="30" r="16" fill="url(#halo)" opacity="0"/>
      <g class="fwrap" data-x="${x}" transform="translate(${x} 42)"><path class="flame unlit" d="M0 0 C7 -6 8 -16 0 -28 C-8 -16 -7 -6 0 0 Z" fill="url(#fl)"/></g>
      <circle class="smoke" cx="${x}" cy="34" r="5" fill="#9aa0b5" style="transform-box:fill-box;transform-origin:center"/>
    </g>`).join("");
  const flames = [...document.querySelectorAll(".flame")];
  const halos = [...document.querySelectorAll(".halo")];
  const smokes = [...document.querySelectorAll(".smoke")];
  let lit = flames.length;
  let finished = false, candlesOn = false;

  function lightCandles() {
    if (candlesOn) return;
    candlesOn = true;
    flames.forEach((f, i) => setTimeout(() => {
      f.classList.remove("unlit");
      halos[i].setAttribute("opacity", "1");
    }, 900 + i * 260));
  }
  function blowOut(i) {
    const f = flames[i];
    if (!f || f.classList.contains("out") || f.classList.contains("unlit")) return;
    f.classList.add("out");
    halos[i].setAttribute("opacity", "0");
    smokes[i].classList.add("go");
    if (navigator.vibrate) navigator.vibrate(30);
    lit--;
    if (lit <= 0) finish();
  }
  function blowNext() {
    const i = flames.findIndex(f => !f.classList.contains("out") && !f.classList.contains("unlit"));
    if (i >= 0) blowOut(i);
  }
  flames.forEach((f, i) => f.addEventListener("click", () => blowOut(i)));
  $("tap-btn").addEventListener("click", blowNext);

  // Lights go off when the cake reaches the middle of the screen
  function enterNight() {
    if (finished) return;
    document.body.classList.add("night");
    lightCandles();
    musicIn();
    startMic();
  }
  function exitNight() {
    document.body.classList.remove("night");
    if (!finished) musicOut(1.2);
  }
  new IntersectionObserver(en => {
    if (finished) return;
    en[0].isIntersecting ? enterNight() : exitNight();
  }, { rootMargin: "-42% 0px -42% 0px" }).observe($("cake"));

  // Microphone: blowing = loud, noisy sound for a short moment
  let stream = null, audioCtx = null, rafId, micAsked = false;
  function ensureAudio() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      hookMusic();
    } catch (e) {}
  }

  /* ---------- Birthday music: fades in with the candles, fades out after blowing ---------- */
  const bgm = $("bgm");
  const MUSIC_VOL = 0.45;
  let musicGain = null, musicUnlocked = false, fadeTimer = null;
  function hookMusic() {
    if (musicGain || !audioCtx) return;
    try {
      const srcNode = audioCtx.createMediaElementSource(bgm);
      musicGain = audioCtx.createGain();
      musicGain.gain.value = 0;
      srcNode.connect(musicGain).connect(audioCtx.destination);
    } catch (e) { musicGain = null; }
  }
  function unlockMusic() {
    // Phones only allow sound after a tap: play silently once on the first tap
    if (musicUnlocked) return;
    musicUnlocked = true;
    ensureAudio();
    if (!musicGain) bgm.volume = 0;
    const p = bgm.play();
    if (p && p.then) p.then(() => { if (!document.body.classList.contains("night")) bgm.pause(); }).catch(() => { musicUnlocked = false; });
  }
  ["touchend", "click"].forEach(ev => document.addEventListener(ev, unlockMusic, { passive: true }));

  function fadeTo(target, seconds, done) {
    clearInterval(fadeTimer);
    if (musicGain && audioCtx) {
      const g = musicGain.gain, t = audioCtx.currentTime;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(target, t + seconds);
      if (done) fadeTimer = setTimeout(done, seconds * 1000 + 50);
    } else {
      // Fallback without Web Audio: step the element volume
      const start = bgm.volume, steps = Math.max(1, Math.round(seconds * 20));
      let k = 0;
      fadeTimer = setInterval(() => {
        k++;
        bgm.volume = Math.max(0, Math.min(1, start + (target - start) * k / steps));
        if (k >= steps) { clearInterval(fadeTimer); if (done) done(); }
      }, 50);
    }
  }
  function musicIn() {
    ensureAudio();
    if (!musicGain) bgm.volume = 0;
    const p = bgm.play();
    if (p && p.catch) p.catch(() => {});
    fadeTo(MUSIC_VOL, 2.5);
  }
  function musicOut(seconds) {
    fadeTo(0, seconds, () => bgm.pause());
  }

  async function startMic() {
    if (micAsked) return;
    micAsked = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (e) {
      $("mic-text").textContent = "No microphone? Tap the button below 👇";
      return;
    }
    ensureAudio();
    $("mic-dot").classList.add("on");
    $("mic-text").textContent = "Close your eyes and make a wish… 🤫";
    const src = audioCtx.createMediaStreamSource(stream);
    const an = audioCtx.createAnalyser();
    an.fftSize = 1024;
    src.connect(an);
    an.smoothingTimeConstant = 0.3;
    const spec = new Float32Array(an.frequencyBinCount);
    // Blowing on a mic = strong low "wind" rumble (below ~400 Hz). Phone speakers can't play
    // much bass, so the music barely touches this band — we listen only there.
    const binHz = audioCtx.sampleRate / an.fftSize;
    const lo = Math.max(1, Math.floor(30 / binHz)), hi = Math.max(lo + 1, Math.ceil(400 / binHz));
    const mLo = Math.ceil(600 / binHz), mHi = Math.ceil(2500 / binHz); // "music" band to compare with
    let base = 0, midBase = 0, n = 0, blowMs = 0, last = performance.now();
    const micStart = performance.now();
    const loop = now => {
      const dt = now - last; last = now;
      if (audioCtx.state !== "running") { $("mic-text").textContent = "Tap anywhere once, then blow 🌬️"; rafId = requestAnimationFrame(loop); return; }
      if (n === 30) $("mic-text").textContent = "Now blow towards your phone's microphone 🌬️";
      an.getFloatFrequencyData(spec);
      let sum = 0; for (let i = lo; i < hi; i++) sum += Math.max(-120, spec[i]);
      const low = sum / (hi - lo); // average loudness of the low band, in dB
      let msum = 0; for (let i = mLo; i < mHi; i++) msum += Math.max(-120, spec[i]);
      const mid = msum / (mHi - mLo);
      // Blowing raises the bass band much more than the mid band (music raises both, or mostly mids)
      // Measure the background for ~0.5 s once the music has fully faded in, so the music counts as "background"
      if (performance.now() - micStart < 2600) { rafId = requestAnimationFrame(loop); return; }
      if (n < 30) { base += low / 30; midBase += mid / 30; n++; rafId = requestAnimationFrame(loop); return; }
      const windy = (low - base) - (mid - midBase) > 8 || low - mid > 8;
      const thr = Math.max(base + 12, -62);
      const level = Math.max(0, Math.min(1, (low - base) / (thr - base + 12)));
      $("meter").firstElementChild.style.width = (level * 100) + "%";
      document.querySelectorAll(".fwrap").forEach(g => { g.style.transform = `translate(${g.dataset.x}px, 42px) skewX(${-level * 28}deg) scale(${1 - level * .2}, ${1 - level * .3})`; });
      if (low > thr && windy && candlesOn) {
        blowMs += dt;
        if (blowMs > 180) { blowNext(); blowMs = 0; }
      } else {
        blowMs = Math.max(0, blowMs - dt);
        base = base * 0.99 + Math.min(low, base + 6) * 0.01; // follow slow room-noise changes only
        midBase = midBase * 0.99 + Math.min(mid, midBase + 6) * 0.01;
      }
      if (!finished) rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }
  function stopMic() {
    cancelAnimationFrame(rafId);
    if (stream) stream.getTracks().forEach(t => t.stop());
    $("mic-dot").classList.remove("on");
  }

  /* ---------- Friends' stickers ---------- */
  const people = C.people || [];
  const friendsBox = $("friends");
  people.forEach((p, i) => {
    const a = (-90 + i * (360 / people.length)) * Math.PI / 180;
    const x = 50 + 37 * Math.cos(a);
    const y = 49 + 36 * Math.sin(a);
    const rot = ((i * 37) % 15) - 7;
    const btn = document.createElement("a");
    btn.className = "friend";
    btn.href = `person.html?p=${encodeURIComponent(p.id)}`;
    btn.style.left = x + "%";
    btn.style.top = y + "%";
    btn.style.setProperty("--r", rot + "deg");
    btn.style.setProperty("--d", (i * .3) + "s");
    btn.style.transitionDelay = (1.4 + i * .15) + "s";
    btn.innerHTML = `<img src="${p.sticker}" alt="${p.name}"><span class="tag">${GB.escapeHtml(p.label || p.name)}</span>`;
    friendsBox.appendChild(btn);
  });

  function finish() {
    if (finished) return;
    finished = true;
    stopMic();
    musicOut(3.5);
    setTimeout(() => {
      exitNight();
      party.classList.add("lit");
      setTimeout(confetti, 700);
      try { sessionStorage.setItem("intan_blown", "1"); } catch (e) {}
    }, 1200);
  }
  // Coming back from a friend's page: keep the party lit
  try {
    if (sessionStorage.getItem("intan_blown") === "1") {
      finished = true;
      flames.forEach(f => f.classList.add("out"));
      party.classList.add("lit");
    }
  } catch (e) {}

  /* ---------- Confetti ---------- */
  function confetti() {
    const cv = $("confetti"), ctx = cv.getContext("2d");
    const W = cv.width = innerWidth, H = cv.height = innerHeight;
    const cols = ["#1b2550", "#8fb2dc", "#d9b56a", "#ffffff", "#5d7fb6"];
    const ps = Array.from({ length: 180 }, () => ({
      x: W / 2 + (Math.random() - .5) * W * .3, y: H * .55,
      vx: (Math.random() - .5) * 14, vy: -Math.random() * 16 - 6,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 6,
      r: Math.random() * 6, vr: (Math.random() - .5) * .3,
      c: cols[Math.floor(Math.random() * cols.length)]
    }));
    let t = 0;
    (function frame() {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(p => {
        p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (++t < 260) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
    })();
  }

  /* ---------- Guestbook ---------- */
  mountThread({ page: "main", form: $("gb-form"), list: $("gb-list") });
})();
