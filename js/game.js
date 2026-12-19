/* S.S. Neverender: Find the Fence — Complete 5-Deck Mobile Game (Real-Phone Optimized) */
(function () {
  'use strict';
  const D = window.GAME_DATA, A = window.GameAudio;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const STORE_KEY = 'neverender_progress_v1';
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.cleared === 'object') return parsed;
      }
    } catch (e) {}
    return { cleared: {} };
  }
  function saveProgress(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
  }
  let progress = loadProgress();

  function formatTime(secs) {
    return Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
  }
  function clearedCount() {
    return Object.keys(progress.cleared).filter(k => D.rooms[k]).length;
  }

  let toastTimer = 0;
  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  // ---------- screens ----------
  function show(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    if (id === 'screen-map') { stopAutoTalk(); renderDeckMap(); sizeMapTop(); }
    if (id === 'screen-room') { requestAnimationFrame(() => { cam.fit(true); startAutoTalk(); }); }
    if (id === 'screen-title') { stopAutoTalk(); A.setTheme(1); }
    if (id === 'screen-map') A.setTheme(1);
  }

  // ---------- audio unlock + mute ----------
  function unlockAudio() { A.unlock(); updateMute(); }
  window.addEventListener('pointerdown', unlockAudio, { once: false });
  window.addEventListener('keydown', unlockAudio, { once: true });
  function updateMute() { $$('[data-mute]').forEach(b => { b.classList.toggle('muted', A.isMuted()); b.textContent = A.isMuted() ? '♪' : '♫'; }); }
  $$('[data-mute]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); A.unlock(); A.toggleMute(); updateMute(); }));
  updateMute();

  function nextUnclearedRoom() {
    for (const d of D.decks) {
      if (!progress.cleared[d.room]) return d.room;
    }
    return 1;
  }

  $('#btn-play').addEventListener('click', () => { A.click(); startRoom(nextUnclearedRoom()); });
  $('#btn-decks').addEventListener('click', () => { A.click(); show('screen-map'); });
  $('#btn-map-back').addEventListener('click', () => { A.click(); show('screen-title'); });
  $('#btn-room-back').addEventListener('click', () => { A.click(); hideBubble(); show('screen-map'); });
  $('#btn-open-finale').addEventListener('click', () => { A.click(); openGrandFinale(); });

  // ---------- Fresh Game / Reset Progress ----------
  const resetBtn = $('#btn-reset-progress');
  let resetConfirmTimer = 0;
  function clearResetConfirm() {
    clearTimeout(resetConfirmTimer);
    resetBtn.classList.remove('confirming');
    resetBtn.textContent = '↻ Fresh Game / Reset Progress';
  }
  resetBtn.addEventListener('click', () => {
    A.click();
    if (!resetBtn.classList.contains('confirming')) {
      resetBtn.classList.add('confirming');
      resetBtn.textContent = 'Tap again to confirm reset (0/5)';
      clearTimeout(resetConfirmTimer);
      resetConfirmTimer = setTimeout(clearResetConfirm, 4200);
      return;
    }
    clearResetConfirm();
    progress = { cleared: {} };
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    saveProgress(progress);
    renderDeckMap();
    showToast('Progress reset — fresh 5-deck voyage ready!');
  });

  // ---------- deck map ----------
  function sizeMapTop() {
    const tb = document.querySelector('#screen-map .topbar');
    if (tb) document.documentElement.style.setProperty('--map-top', (tb.getBoundingClientRect().bottom + 6) + 'px');
  }
  window.addEventListener('resize', sizeMapTop);
  new MutationObserver(sizeMapTop).observe(document.getElementById('screen-map'), { attributes: true });

  function renderDeckMap() {
    clearResetConfirm();
    const list = $('#deck-list');
    list.innerHTML = '';
    const nCleared = clearedCount();
    $('#mp-count').textContent = nCleared + ' / 5 Decks Cleared' + (nCleared === 5 ? ' 🎉' : '');
    $('#mp-items').textContent = (nCleared * 10) + '/50 Items';
    $('#mp-fill').style.width = (nCleared * 20) + '%';
    $('#btn-open-finale').hidden = nCleared < 5;

    D.decks.forEach(d => {
      const rec = progress.cleared[d.room];
      const row = document.createElement('button');
      row.className = 'deck-row playable' + (rec ? ' cleared' : '');
      row.dataset.room = String(d.room);
      const badgeHtml = rec
        ? '<span class="badge badge-cleared">★ CLEARED · ' + formatTime(rec.secs) + '</span>'
        : '<span class="badge badge-play">▶ PLAY</span>';
      row.innerHTML = '<div class="deck-medal"><span class="dm-lbl">DECK</span><span class="dm-num">' + d.deck + '</span></div>' +
        '<div class="deck-info">' + badgeHtml +
        '<div class="di-name">' + d.name + '</div><div class="di-where">' + d.where + '</div><div class="di-tease">' + d.tease + '</div></div>';
      row.addEventListener('click', () => { A.click(); startRoom(d.room); });
      list.appendChild(row);
    });
  }
  renderDeckMap();

  // ---------- particles (snow + sparkles + sea spray) ----------
  function makeParticles(canvas, opts) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, parts = [], raf = 0, running = false;
    function resize() { const r = canvas.getBoundingClientRect(); w = canvas.width = Math.max(1, r.width * devicePixelRatio); h = canvas.height = Math.max(1, r.height * devicePixelRatio); }
    function spawn(init) {
      const t = Math.random();
      return { x: Math.random() * w, y: init ? Math.random() * h : -10, r: (t < .7 ? 1 + Math.random() * 2.2 : 2 + Math.random() * 2.5) * devicePixelRatio,
        vy: (18 + Math.random() * 32) * devicePixelRatio, vx: (Math.random() - .5) * 14 * devicePixelRatio,
        a: .35 + Math.random() * .55, gold: t > .72, p: Math.random() * 6.28 };
    }
    function start() {
      if (running) return; running = true; resize();
      parts = Array.from({ length: opts.count || 42 }, () => spawn(true));
      let last = performance.now();
      const tick = now => {
        if (!running) return;
        const dt = Math.min(.05, (now - last) / 1000); last = now;
        ctx.clearRect(0, 0, w, h);
        for (const p of parts) {
          p.p += dt * 1.6; p.x += (p.vx + Math.sin(p.p) * 8) * dt; p.y += p.vy * dt;
          if (p.y > h + 12) { p.y = -10; p.x = Math.random() * w; }
          if (p.x < -12) p.x = w + 10; if (p.x > w + 12) p.x = -10;
          const tw = .65 + .35 * Math.sin(p.p * 2);
          ctx.fillStyle = p.gold ? 'rgba(255,224,130,' + (p.a * tw) + ')' : 'rgba(220,245,255,' + (p.a * tw) + ')';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    window.addEventListener('resize', resize);
    start();
  }
  $$('[data-fx]').forEach(c => makeParticles(c, { count: 38 }));

  // ---------- ROOM ENGINE ----------
  let R = D.rooms[1];
  const viewport = $('#viewport'), world = $('#world'), roomBg = $('#room-bg');
  const itemsLayer = $('#items-layer'), hotspotsLayer = $('#hotspots-layer'), fxLayer = $('#fx-layer');
  const keyScroll = $('#key-scroll'), bubble = $('#bubble'), cluePop = $('#clue-pop');
  const panLeftBtn = $('#btn-pan-left'), panRightBtn = $('#btn-pan-right');
  const state = { roomId: 1, found: new Set(), startTime: 0, hints: 0, charIdx: {}, done: false };
  let itemEls = {}, keyEls = {};

  function buildRoom(roomId) {
    R = D.rooms[roomId] || D.rooms[1];
    state.roomId = R.room;
    world.style.width = R.w + 'px';
    world.style.height = R.h + 'px';
    roomBg.src = R.bg;
    $('#hud-deck').textContent = 'DECK ' + R.deck;
    $('#hud-name').textContent = R.name;

    itemsLayer.innerHTML = '';
    hotspotsLayer.innerHTML = '';
    keyScroll.innerHTML = '';
    fxLayer.innerHTML = '';
    itemEls = {};
    keyEls = {};

    R.items.forEach(it => {
      const el = document.createElement('div');
      el.className = 'hitem';
      el.dataset.id = it.id;
      el.style.left = it.x + 'px'; el.style.top = it.y + 'px';
      el.style.setProperty('--rot', (it.rot || 0) + 'deg');
      if (it.fx) el.style.setProperty('--item-fx', it.fx);
      const img = document.createElement('img');
      img.src = 'assets/items/' + it.id + '.webp';
      img.alt = it.name; img.draggable = false;
      img.style.height = it.h + 'px'; img.style.width = 'auto';
      img.addEventListener('load', () => { it._w = img.naturalWidth * (it.h / img.naturalHeight); updateHitSizes(); });
      const hit = document.createElement('div');
      hit.className = 'hit'; hit.dataset.item = it.id;
      el.appendChild(img); el.appendChild(hit);
      itemsLayer.appendChild(el);
      itemEls[it.id] = el;

      const slot = document.createElement('button');
      slot.className = 'key-slot'; slot.dataset.id = it.id; slot.type = 'button';
      slot.innerHTML = '<img src="assets/items/' + it.id + '.webp" alt=""><span class="ks-name">' + it.name + '</span><span class="ks-check">✓</span>';
      slot.addEventListener('click', e => {
        e.stopPropagation(); A.pop();
        if (state.found.has(it.id)) return;
        showClue(it, slot);
      });
      keyScroll.appendChild(slot);
      keyEls[it.id] = slot;
    });

    R.characters.forEach(c => {
      const h = document.createElement('div');
      h.className = 'hotspot'; h.dataset.char = c.id;
      h.style.left = c.x + 'px'; h.style.top = c.y + 'px';
      h.style.width = (c.r * 2) + 'px'; h.style.height = (c.r * 2) + 'px';
      hotspotsLayer.appendChild(h);
    });

    updateHitSizes();
  }

  let clueTimer = 0;
  function showClue(it, slot) {
    cluePop.textContent = it.clue;
    cluePop.hidden = false;
    const r = slot.getBoundingClientRect();
    const cw = Math.min(250, innerWidth - 20);
    cluePop.style.left = clamp(r.left + r.width / 2 - cw / 2, 10, innerWidth - cw - 10) + 'px';
    cluePop.style.bottom = ($('#keybar').offsetHeight + 10) + 'px';
    clearTimeout(clueTimer);
    clueTimer = setTimeout(() => { cluePop.hidden = true; }, 3800);
  }

  // ---------- camera (pan + pinch zoom + portrait pan arrows + iOS swipe guard) ----------
  const cam = { x: 0, y: 0, s: 1, minS: .5, maxS: 3, vw: 0, vh: 0, anim: 0 };
  function insets() {
    const top = ($('#screen-room .hud-top').offsetHeight || 56) + 4;
    const bot = ($('#keybar').offsetHeight || 86) + 4;
    return { top, bot };
  }
  function updatePanArrows() {
    const ww = R.w * cam.s;
    const canPanX = ww > cam.vw + 16;
    panLeftBtn.hidden = !canPanX || cam.x >= -8;
    panRightBtn.hidden = !canPanX || cam.x <= cam.vw - ww + 8;
  }
  cam.clamp = function () {
    const ins = insets();
    const availW = cam.vw, availH = cam.vh - ins.top - ins.bot;
    const ww = R.w * cam.s, wh = R.h * cam.s;
    if (ww <= availW) cam.x = (availW - ww) / 2;
    else cam.x = clamp(cam.x, availW - ww, 0);
    if (wh <= availH) cam.y = ins.top + (availH - wh) / 2;
    else cam.y = clamp(cam.y, ins.top + availH - wh, ins.top);
  };
  cam.apply = function () {
    world.style.transform = 'translate3d(' + cam.x.toFixed(1) + 'px,' + cam.y.toFixed(1) + 'px,0) scale(' + cam.s.toFixed(4) + ')';
    world.style.setProperty('--cam-s', cam.s.toFixed(4));
    updatePanArrows();
    positionBubble();
  };
  cam.fit = function (center) {
    const r = viewport.getBoundingClientRect();
    cam.vw = r.width || innerWidth; cam.vh = r.height || innerHeight;
    const ins = insets();
    const availH = Math.max(120, cam.vh - ins.top - ins.bot);
    cam.minS = Math.max(cam.vw / R.w, availH / R.h);
    cam.maxS = Math.max(cam.minS * 2.8, 2.2);
    if (center || cam.s < cam.minS) {
      cam.s = cam.minS;
      cam.x = (cam.vw - R.w * cam.s) / 2;
      cam.y = ins.top + (availH - R.h * cam.s) / 2;
    }
    cam.clamp(); cam.apply(); updateHitSizes();
  };
  cam.animateTo = function (tx, ty, ts, dur) {
    cancelAnimationFrame(cam.anim);
    const sx = cam.x, sy = cam.y, ss = cam.s, t0 = performance.now();
    dur = dur || 420;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      cam.s = ss + (ts - ss) * e; cam.x = sx + (tx - sx) * e; cam.y = sy + (ty - sy) * e;
      cam.clamp(); cam.apply(); updateHitSizes();
      if (k < 1) cam.anim = requestAnimationFrame(step);
    };
    cam.anim = requestAnimationFrame(step);
  };
  cam.panTo = function (wx, wy, zoomIn) {
    const ins = insets();
    const ts = zoomIn ? Math.max(cam.s, Math.min(cam.maxS, cam.minS * 1.6)) : cam.s;
    const cy = ins.top + (cam.vh - ins.top - ins.bot) / 2;
    cam.animateTo(cam.vw / 2 - wx * ts, cy - wy * ts, ts, 550);
  };
  cam.zoomAt = function (px, py, ns) {
    ns = clamp(ns, cam.minS, cam.maxS);
    const wx = (px - cam.x) / cam.s, wy = (py - cam.y) / cam.s;
    cam.s = ns; cam.x = px - wx * ns; cam.y = py - wy * ns;
    cam.clamp(); cam.apply(); updateHitSizes();
  };
  window.addEventListener('resize', () => { if ($('#screen-room').classList.contains('active')) cam.fit(false); });
  window.addEventListener('orientationchange', () => setTimeout(() => cam.fit(true), 250));

  panLeftBtn.addEventListener('click', e => {
    e.stopPropagation(); A.click(); hideTip();
    const step = Math.max(180, cam.vw * 0.62);
    cam.animateTo(Math.min(0, cam.x + step), cam.y, cam.s, 320);
  });
  panRightBtn.addEventListener('click', e => {
    e.stopPropagation(); A.click(); hideTip();
    const step = Math.max(180, cam.vw * 0.62);
    const minX = cam.vw - R.w * cam.s;
    cam.animateTo(Math.max(minX, cam.x - step), cam.y, cam.s, 320);
  });

  // Generous invisible hitboxes: minimum 58x58 CSS px even on tiny sneaky items!
  function updateHitSizes() {
    R.items.forEach(it => {
      const el = itemEls[it.id];
      if (!el) return;
      const hit = el.querySelector('.hit');
      const iw = (it._w || it.h), ih = it.h;
      const minWorld = 58 / Math.max(0.25, cam.s);
      hit.style.width = Math.max(iw + 18, minWorld) + 'px';
      hit.style.height = Math.max(ih + 18, minWorld) + 'px';
    });
  }

  // Block iOS Safari / Android Chrome edge-swipe back/forward navigation inside the game viewport!
  viewport.addEventListener('touchstart', e => { e.preventDefault(); }, { passive: false });
  viewport.addEventListener('touchmove', e => { e.preventDefault(); }, { passive: false });

  // Pointer handling with generous 22px tap-vs-drag threshold for real fingers!
  const DRAG_THRESHOLD = 22;
  const pointers = new Map();
  let gesture = null, moved = false, lastTap = { t: 0, x: 0, y: 0 };
  viewport.addEventListener('pointerdown', e => {
    viewport.setPointerCapture && viewport.setPointerCapture(e.pointerId);
    cancelAnimationFrame(cam.anim);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { gesture = { type: 'pan', sx: e.clientX, sy: e.clientY, cx: cam.x, cy: cam.y, target: e.target }; moved = false; }
    else if (pointers.size === 2) {
      const [a, b] = Array.from(pointers.values());
      gesture = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), s: cam.s, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, cx: cam.x, cy: cam.y };
      moved = true;
    }
    viewport.classList.add('dragging');
  });
  viewport.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!gesture) return;
    if (gesture.type === 'pan' && pointers.size === 1) {
      const dx = e.clientX - gesture.sx, dy = e.clientY - gesture.sy;
      if (Math.hypot(dx, dy) > DRAG_THRESHOLD) { moved = true; }
      if (moved) { cam.x = gesture.cx + dx; cam.y = gesture.cy + dy; cam.clamp(); cam.apply(); hideTip(); }
    } else if (gesture.type === 'pinch' && pointers.size >= 2) {
      const [a, b] = Array.from(pointers.values());
      const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const ns = clamp(gesture.s * d / Math.max(1, gesture.d), cam.minS, cam.maxS);
      const vr = viewport.getBoundingClientRect();
      const wx = (gesture.mx - vr.left - gesture.cx) / gesture.s, wy = (gesture.my - vr.top - gesture.cy) / gesture.s;
      cam.s = ns; cam.x = mx - vr.left - wx * ns; cam.y = my - vr.top - wy * ns;
      cam.clamp(); cam.apply(); updateHitSizes(); hideTip();
    }
  });
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    const wasTap = !moved && gesture && gesture.type === 'pan' && pointers.size === 1;
    pointers.delete(e.pointerId);
    if (pointers.size === 1) { const p = Array.from(pointers.values())[0]; gesture = { type: 'pan', sx: p.x, sy: p.y, cx: cam.x, cy: cam.y }; moved = true; return; }
    if (pointers.size === 0) {
      viewport.classList.remove('dragging');
      if (wasTap && e.type === 'pointerup') handleTap(e);
      gesture = null;
    }
  }
  viewport.addEventListener('pointerup', endPointer);
  viewport.addEventListener('pointercancel', endPointer);
  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    const vr = viewport.getBoundingClientRect();
    const f = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    cam.zoomAt(e.clientX - vr.left, e.clientY - vr.top, cam.s * f);
  }, { passive: false });

  function hideTip() { $('#pan-tip').classList.add('hide'); }

  // Smart nearest-unfound-item screen-space fallback (+22px generous finger cushion)
  function findNearestUnfoundItem(cx, cy) {
    const PAD = 22;
    let bestId = null, bestDist = Infinity;
    for (const it of R.items) {
      if (state.found.has(it.id)) continue;
      const el = itemEls[it.id];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (cx >= r.left - PAD && cx <= r.right + PAD && cy >= r.top - PAD && cy <= r.bottom + PAD) {
        const mx = (r.left + r.right) / 2, my = (r.top + r.bottom) / 2;
        const dist = Math.hypot(cx - mx, cy - my);
        if (dist < bestDist) { bestDist = dist; bestId = it.id; }
      }
    }
    return bestId;
  }

  function handleTap(e) {
    const now = performance.now();
    const vr = viewport.getBoundingClientRect();
    const px = e.clientX - vr.left, py = e.clientY - vr.top;
    cluePop.hidden = true;

    // 1. Direct DOM hit on an item
    const t = document.elementFromPoint(e.clientX, e.clientY) || e.target;
    const hitEl = t && t.closest && t.closest('.hit');
    if (hitEl) {
      const id = hitEl.dataset.item;
      if (!state.found.has(id)) { findItem(id); return; }
    }

    // 2. Generous padded screen-space nearest-item fallback (effortless real-phone tapping!)
    const nearId = findNearestUnfoundItem(e.clientX, e.clientY);
    if (nearId) { findItem(nearId); return; }

    // 3. Tapping a character pops/cycles their joke immediately
    const charEl = t && t.closest && t.closest('.hotspot');
    if (charEl) { talk(charEl.dataset.char, false); return; }

    // 4. Double-tap to zoom
    if (now - lastTap.t < 320 && Math.hypot(px - lastTap.x, py - lastTap.y) < 38) {
      lastTap.t = 0;
      const targetS = cam.s > cam.minS * 1.25 ? cam.minS : Math.min(cam.maxS, cam.minS * 1.9);
      const wx = (px - cam.x) / cam.s, wy = (py - cam.y) / cam.s;
      cam.animateTo(px - wx * targetS, py - wy * targetS, targetS, 320);
      return;
    }
    lastTap = { t: now, x: px, y: py };

    A.miss();
    const wx = (px - cam.x) / cam.s, wy = (py - cam.y) / cam.s;
    const rip = document.createElement('div'); rip.className = 'miss-ring';
    rip.style.left = wx + 'px'; rip.style.top = wy + 'px';
    fxLayer.appendChild(rip); setTimeout(() => rip.remove(), 550);
  }

  // ---------- finding items ----------
  function findItem(id) {
    const it = R.items.find(x => x.id === id);
    if (!it || state.found.has(id)) return;
    state.found.add(id);
    A.found();
    if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) {}

    const el = itemEls[id];
    el.classList.remove('hinted');
    el.classList.add('found');
    setTimeout(() => { el.style.visibility = 'hidden'; }, 500);

    spawnBurst(it.x, it.y);
    const fly = document.createElement('div'); fly.className = 'float-name'; fly.textContent = '✓ ' + it.name;
    fly.style.left = it.x + 'px'; fly.style.top = (it.y - 20) + 'px';
    fxLayer.appendChild(fly); setTimeout(() => fly.remove(), 1100);

    const slot = keyEls[id]; slot.classList.add('found');
    slot.scrollIntoView && slot.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

    $('#found-count').textContent = state.found.size;
    const ctr = $('#hud-counter'); ctr.classList.remove('bump'); void ctr.offsetWidth; ctr.classList.add('bump');

    if (state.found.size === R.items.length) setTimeout(complete, 650);
  }

  function spawnBurst(x, y) {
    const cols = ['#ffd166', '#2ec4b6', '#ffffff', '#ff6b6b', '#7bdff2'];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283 + Math.random() * .3, d = 35 + Math.random() * 55;
      const p = document.createElement('div'); p.className = 'spark';
      p.style.left = x + 'px'; p.style.top = y + 'px';
      p.style.background = cols[i % cols.length];
      p.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
      p.style.setProperty('--dy', (Math.sin(a) * d).toFixed(1) + 'px');
      fxLayer.appendChild(p); setTimeout(() => p.remove(), 650);
    }
  }

  // ---------- Auto-looping character speech bubbles (strictly BEHIND #items-layer, pointer-events: none) ----------
  let bubbleChar = null, bubbleTimer = 0, autoTalkTimer = 0, autoCharCursor = 0;
  function worldToScreen(wx, wy) { return { x: cam.x + wx * cam.s, y: cam.y + wy * cam.s }; }

  function talk(id, isAuto) {
    const c = R.characters.find(ch => ch.id === id);
    if (!c) return;
    const key = R.room + ':' + id;
    const i = state.charIdx[key] || 0; state.charIdx[key] = i + 1;
    if (!isAuto) A.pop();
    $('.bubble-name', bubble).textContent = c.name;
    $('.bubble-text', bubble).textContent = c.lines[i % c.lines.length];
    bubble.hidden = false;
    bubbleChar = c;
    positionBubble();
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(hideBubble, isAuto ? 3800 : 4500);
    if (!isAuto) scheduleNextAutoTalk(5200);
  }

  function positionBubble() {
    if (!bubbleChar || bubble.hidden) return;
    const c = bubbleChar;
    const s = Math.max(0.25, cam.s);
    const inv = 1 / s;
    // Counter-scale bubble inside #world so it stays crisp CSS-pixel size while sitting strictly BEHIND #items-layer!
    bubble.style.transform = 'scale(' + inv.toFixed(4) + ')';
    const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
    const p = worldToScreen(c.x, c.y - c.r * 0.8);
    const pc = worldToScreen(c.x, c.y);

    let leftScr = clamp(p.x - bw / 2, 8, innerWidth - bw - 8);
    let topScr = p.y - bh - 16;
    const hudBottom = ($('#screen-room .hud-top').getBoundingClientRect().bottom) + 6;
    const keyTop = ($('#keybar').getBoundingClientRect().top) - 8;
    const maxTop = Math.max(hudBottom, keyTop - bh);

    bubble.classList.remove('below');
    if (topScr < hudBottom) {
      const belowTop = worldToScreen(c.x, c.y + c.r * 0.8).y + 14;
      if (belowTop + bh <= keyTop) {
        topScr = belowTop;
        bubble.classList.add('below');
      } else {
        topScr = clamp(pc.y - bh / 2, hudBottom, maxTop);
      }
    }
    topScr = clamp(topScr, hudBottom, maxTop);

    // Convert clamped screen coords back into #world coordinates
    const wx = (leftScr - cam.x) / s;
    const wy = (topScr - cam.y) / s;
    bubble.style.left = wx.toFixed(1) + 'px';
    bubble.style.top = wy.toFixed(1) + 'px';
    bubble.style.setProperty('--tail', clamp(p.x - leftScr, 18, bw - 18) + 'px');
  }

  function hideBubble() { bubble.hidden = true; bubbleChar = null; }

  function stopAutoTalk() { clearTimeout(autoTalkTimer); }
  function scheduleNextAutoTalk(delayMs) {
    clearTimeout(autoTalkTimer);
    autoTalkTimer = setTimeout(() => {
      if (!$('#screen-room').classList.contains('active') || state.done || !heatherPop.hidden || !completeModal.hidden || !finaleModal.hidden) {
        scheduleNextAutoTalk(2500);
        return;
      }
      if (!R.characters.length) return;
      // Prefer characters currently visible in the viewport so players see the joke right in front of them!
      const visChars = R.characters.filter(c => {
        const sc = worldToScreen(c.x, c.y);
        return sc.x >= -20 && sc.x <= innerWidth + 20;
      });
      const pool = visChars.length ? visChars : R.characters;
      const pick = pool[autoCharCursor % pool.length];
      autoCharCursor++;
      talk(pick.id, true);
      scheduleNextAutoTalk(4600);
    }, delayMs);
  }
  function startAutoTalk() {
    autoCharCursor = 0;
    scheduleNextAutoTalk(1200);
  }

  // ---------- Heather hints ----------
  const hintBtn = $('#btn-hint'), heatherPop = $('#heather-pop');
  let hintCoolTimer = 0, heatherTimer = 0;
  const COOL = 12;
  hintBtn.classList.add('ready');
  function heatherSay(text) {
    hideBubble();
    $('#heather-text').textContent = text;
    heatherPop.hidden = false; heatherPop.classList.remove('out', 'top', 'right');
    $$('.heather-img, .heather-bubble', heatherPop).forEach(n => { n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; });
    clearTimeout(heatherTimer);
    heatherTimer = setTimeout(() => { heatherPop.classList.add('out'); setTimeout(() => heatherPop.hidden = true, 360); }, 5200);
  }
  heatherPop.addEventListener('pointerdown', () => { clearTimeout(heatherTimer); heatherPop.classList.add('out'); setTimeout(() => heatherPop.hidden = true, 360); });
  hintBtn.addEventListener('click', () => {
    if (hintBtn.classList.contains('cooling')) { A.pop(); heatherSay("Hold your seahorses! Give me a sec to check the clipboard…"); return; }
    if (state.done) return;
    const left = R.items.filter(i => !state.found.has(i.id));
    if (!left.length) return;
    const it = left[Math.floor(Math.random() * left.length)];
    A.hint(); state.hints++;
    heatherSay(it.hint);
    cam.panTo(it.x, it.y, true);
    const el = itemEls[it.id]; el.classList.remove('hinted'); void el.offsetWidth; el.classList.add('hinted');
    setTimeout(() => el.classList.remove('hinted'), 4100);
    setTimeout(() => {
      const ring = document.createElement('div'); ring.className = 'hint-ring';
      const size = Math.max(it.h, it._w || it.h) * 2.0;
      ring.style.width = ring.style.height = size + 'px'; ring.style.left = it.x + 'px'; ring.style.top = it.y + 'px';
      ring.style.transform = 'translate(-50%,-50%)';
      fxLayer.appendChild(ring); setTimeout(() => ring.remove(), 4100);
    }, 400);
    heatherPop.classList.remove('top', 'right');
    setTimeout(() => {
      if (heatherPop.hidden || state.found.has(it.id)) return;
      const el = itemEls[it.id]; const pad = 14;
      const overlaps = () => { const r = el.getBoundingClientRect();
        return $$('.heather-img, .heather-bubble', heatherPop).map(n => n.getBoundingClientRect())
          .some(q => r.left < q.right + pad && r.right > q.left - pad && r.top < q.bottom + pad && r.bottom > q.top - pad); };
      if (!overlaps()) return;
      const spots = [['top'], ['right'], ['top', 'right']];
      for (const sp of spots) {
        heatherPop.classList.remove('top', 'right'); sp.forEach(c => heatherPop.classList.add(c));
        if (!overlaps()) return;
      }
      heatherPop.classList.remove('top', 'right');
    }, 700);
    hintBtn.classList.add('cooling'); hintBtn.classList.remove('ready');
    let n = COOL; const cool = $('#hint-cool'); cool.textContent = n;
    clearInterval(hintCoolTimer);
    hintCoolTimer = setInterval(() => { n--; cool.textContent = n; if (n <= 0) { clearInterval(hintCoolTimer); hintBtn.classList.remove('cooling'); hintBtn.classList.add('ready'); } }, 1000);
  });

  // ---------- start / reset / complete / grand finale ----------
  function startRoom(roomId) {
    const id = roomId || state.roomId || 1;
    buildRoom(id);
    resetRoom();
    A.setTheme(id);
    show('screen-room');
    const tip = $('#pan-tip'); tip.classList.remove('hide'); setTimeout(() => tip.classList.add('hide'), 4500);
  }
  function resetRoom() {
    state.found.clear(); state.done = false; state.startTime = performance.now(); state.hints = 0;
    R.items.forEach(it => { const el = itemEls[it.id]; el.classList.remove('found', 'hinted'); el.style.visibility = ''; keyEls[it.id].classList.remove('found'); });
    $('#found-count').textContent = '0';
    fxLayer.innerHTML = ''; hideBubble(); clearTimeout(heatherTimer); heatherPop.hidden = true; heatherPop.classList.remove('out', 'top', 'right'); cluePop.hidden = true;
    clearInterval(hintCoolTimer); hintBtn.classList.remove('cooling'); hintBtn.classList.add('ready'); $('#hint-cool').textContent = '';
    keyScroll.scrollLeft = 0;
  }

  const completeModal = $('#modal-complete');
  const finaleModal = $('#modal-finale');

  function openGrandFinale() {
    stopAutoTalk();
    let totalSecs = 0, totalHints = 0;
    Object.keys(progress.cleared).forEach(k => {
      const r = progress.cleared[k];
      if (r) { totalSecs += (r.secs || 0); totalHints += (r.hints || 0); }
    });
    $('#finale-stats').textContent = '50/50 Items Found · Total Time ' + formatTime(totalSecs) + (totalHints ? ' · ' + totalHints + ' hint' + (totalHints > 1 ? 's' : '') : ' · Zero hints!');
    completeModal.hidden = true; confetti.stop();
    finaleModal.hidden = false; finaleModal.classList.add('show');
    A.grandFanfare();
    confettiFinale.start();
  }

  function complete() {
    state.done = true;
    stopAutoTalk();
    const secs = Math.max(1, Math.round((performance.now() - state.startTime) / 1000));
    const wasAllCleared = clearedCount() === 5;
    const prev = progress.cleared[R.room];
    progress.cleared[R.room] = {
      secs: prev ? Math.min(prev.secs, secs) : secs,
      hints: prev ? Math.min(prev.hints, state.hints) : state.hints
    };
    saveProgress(progress);
    const nCleared = clearedCount();

    if (nCleared === 5 && !wasAllCleared) {
      openGrandFinale();
      return;
    }

    $('#complete-title').textContent = 'Deck ' + R.deck + ' Cleared!';
    $('#complete-sub').innerHTML = R.name + ' · <span id="complete-time">Found all 10 in ' + formatTime(secs) + (state.hints ? ' · ' + state.hints + ' hint' + (state.hints > 1 ? 's' : '') : ' · no hints!') + '</span>';
    const jokes = R.completeJokes || D.completeJokes;
    $('#complete-joke').textContent = jokes[Math.floor(Math.random() * jokes.length)];
    $('#complete-progress').textContent = nCleared === 5
      ? 'All 5 notorious decks cleared! Tap below to replay or revisit the 2027 Mermaid toast.'
      : nCleared + ' of 5 notorious decks cleared! Clear all 5 for the 2027 Mermaid’s Grand Finale toast.';
    const nextRoom = nextUnclearedRoom();
    const nextBtn = $('#btn-next-deck');
    if (nCleared < 5) {
      const nd = D.decks.find(x => x.room === nextRoom);
      nextBtn.textContent = 'Deck ' + nd.deck + ' →';
      nextBtn.onclick = () => { A.click(); completeModal.hidden = true; confetti.stop(); startRoom(nextRoom); };
    } else {
      nextBtn.textContent = '🥂 Grand Finale';
      nextBtn.onclick = () => { A.click(); openGrandFinale(); };
    }
    completeModal.hidden = false; completeModal.classList.add('show');
    A.fanfare(); confetti.start();
  }

  $('#btn-replay').addEventListener('click', () => { A.click(); completeModal.hidden = true; confetti.stop(); startRoom(R.room); });
  $('#btn-complete-map').addEventListener('click', () => { A.click(); completeModal.hidden = true; confetti.stop(); show('screen-map'); });
  $('#btn-finale-map').addEventListener('click', () => { A.click(); finaleModal.hidden = true; confettiFinale.stop(); show('screen-map'); });
  $('#btn-finale-replay').addEventListener('click', () => { A.click(); finaleModal.hidden = true; confettiFinale.stop(); startRoom(R.room); });

  function makeConfetti(canvasId) {
    const cv = $(canvasId), ctx = cv.getContext('2d'); let parts = [], raf = 0, running = false;
    const cols = ['#e63946', '#2ec4b6', '#ffd166', '#ffffff', '#7bdff2', '#f4a261'];
    function start() {
      cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
      parts = Array.from({ length: 150 }, () => ({ x: Math.random() * cv.width, y: -Math.random() * cv.height, w: (5 + Math.random() * 7) * devicePixelRatio, h: (8 + Math.random() * 8) * devicePixelRatio,
        vy: (60 + Math.random() * 120) * devicePixelRatio, vx: (Math.random() - .5) * 40 * devicePixelRatio, r: Math.random() * 6.28, vr: (Math.random() - .5) * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
      running = true; let last = performance.now();
      const tick = now => { if (!running) return; const dt = Math.min(.05, (now - last) / 1000); last = now; ctx.clearRect(0, 0, cv.width, cv.height);
        for (const p of parts) { p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.r) * 20) * dt; p.r += p.vr * dt; if (p.y > cv.height + 20) { p.y = -20; p.x = Math.random() * cv.width; }
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * .7)) + 1); ctx.restore(); }
        raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }
    function stop() { running = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, cv.width, cv.height); }
    return { start, stop };
  }
  const confetti = makeConfetti('#confetti');
  const confettiFinale = makeConfetti('#confetti-finale');

  buildRoom(1);

  window.__game = { state, cam, findItem, startRoom, show, talk, complete, openGrandFinale, renderDeckMap, getRoom: () => R };
})();
