// Warm, real-instrument holiday soundtrack rendered with FluidSynth + FluidR3 GM SoundFont.
// Title/Menu + Deck 10: track_cozy (Deck the Halls / We Wish You a Merry Christmas — nylon guitar, Rhodes, upright bass, brushes)
// Deck 6: track_lounge (swung Jingle Bells / God Rest Ye Merry Gentlemen — vibraphone, Rhodes, walking bass, brass pad)
// Deck 12: track_island (Deck the Halls / Jingle Bells — steel guitar, marimba, steel pan, bass, shaker)
// Deck 13: track_upbeat (Up on the Housetop / Deck the Halls — clean & acoustic guitar, bass, drum kit, glockenspiel)
// Deck 14: track_finale (Silent Night / We Wish You a Merry Christmas — strings, harp, nylon guitar, celesta)
// SFX: soft marimba/harp/glockenspiel samples. No raw oscillator bleeps.
(function () {
  const BASE = 'assets/audio/';
  const TRACKS = {
    1: 'track_cozy.mp3',
    2: 'track_lounge.mp3',
    3: 'track_island.mp3',
    4: 'track_upbeat.mp3',
    5: 'track_finale.mp3'
  };
  const SFX = {
    found: 'sfx_found.mp3', miss: 'sfx_wrong.mp3', pop: 'sfx_bubble.mp3', click: 'sfx_click.mp3',
    hint: 'sfx_hint.mp3', fanfare: 'sfx_fanfare.mp3', grandFanfare: 'sfx_grandfanfare.mp3'
  };
  const MUSIC_VOL = 0.45;
  const SFX_VOL = { found: 0.7, miss: 0.55, pop: 0.55, click: 0.5, hint: 0.65, fanfare: 0.8, grandFanfare: 0.85 };
  const XFADE = 1.1;

  let muted = false;
  try { muted = localStorage.getItem('neverender_muted') === '1'; } catch (e) {}

  let ctx = null, master = null, musicBus = null, sfxBus = null;
  const buffers = {};
  const loading = {};
  let unlocked = false;
  let wantTheme = 1;
  let current = null; // { id, src, gain, el }
  const htmlEls = {}; // fallback players
  let useFallback = false;

  function ensureCtx() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { useFallback = true; return null; }
    try {
      ctx = new AC();
    } catch (e) { useFallback = true; return null; }
    master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = MUSIC_VOL; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 1; sfxBus.connect(master);
    return ctx;
  }

  function loadBuffer(file) {
    if (buffers[file]) return Promise.resolve(buffers[file]);
    if (loading[file]) return loading[file];
    if (!ctx || !window.fetch) return Promise.resolve(null);
    loading[file] = fetch(BASE + file).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
      .then(ab => new Promise((res, rej) => {
        const p = ctx.decodeAudioData(ab, res, rej);
        if (p && p.then) p.then(res, rej);
      }))
      .then(buf => { buffers[file] = buf; return buf; })
      .catch(() => null);
    return loading[file];
  }

  // ---------- fallback: plain HTMLAudio elements (older browsers) ----------
  function htmlEl(file, loop) {
    if (!htmlEls[file]) {
      const el = new Audio(BASE + file);
      el.loop = !!loop; el.preload = 'auto';
      htmlEls[file] = el;
    }
    return htmlEls[file];
  }
  function fallbackPlayTheme(id) {
    const file = TRACKS[id] || TRACKS[1];
    Object.keys(htmlEls).forEach(f => { if (f.indexOf('track_') === 0 && f !== file) { try { htmlEls[f].pause(); } catch (e) {} } });
    const el = htmlEl(file, true);
    el.volume = muted ? 0 : MUSIC_VOL;
    const p = el.play(); if (p && p.catch) p.catch(() => {});
    current = { id, el };
  }

  // ---------- music ----------
  function startTrack(id) {
    const file = TRACKS[id] || TRACKS[1];
    if (useFallback || !ctx) { fallbackPlayTheme(id); return; }
    loadBuffer(file).then(buf => {
      if (!unlocked || wantTheme !== id) return;
      if (!buf) { useFallback = true; fallbackPlayTheme(id); return; }
      if (current && current.id === id && current.src) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(1, now + XFADE);
      src.connect(g); g.connect(musicBus);
      src.start(now);
      if (current && current.src) {
        const old = current;
        old.gain.gain.cancelScheduledValues(now);
        old.gain.gain.setValueAtTime(old.gain.gain.value, now);
        old.gain.gain.linearRampToValueAtTime(0.0001, now + XFADE);
        setTimeout(() => { try { old.src.stop(); } catch (e) {} }, (XFADE + 0.2) * 1000);
      } else if (current && current.el) {
        try { current.el.pause(); } catch (e) {}
      }
      current = { id, src, gain: g };
    });
  }

  function duck(amount, seconds) {
    if (!ctx || useFallback) return;
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setTargetAtTime(MUSIC_VOL * amount, now, 0.15);
    musicBus.gain.setTargetAtTime(MUSIC_VOL, now + seconds, 0.6);
  }

  function playSfx(name) {
    if (!unlocked) return;
    const file = SFX[name];
    if (!file) return;
    if (useFallback || !ctx) {
      try { const el = new Audio(BASE + file); el.volume = muted ? 0 : (SFX_VOL[name] || 0.6); const p = el.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
      return;
    }
    loadBuffer(file).then(buf => {
      if (!buf) return;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const g = ctx.createGain(); g.gain.value = SFX_VOL[name] || 0.6;
      src.connect(g); g.connect(sfxBus); src.start();
    });
  }

  // iOS: playing a silent buffer inside the gesture fully unlocks audio
  function kickSilent() {
    if (!ctx) return;
    try {
      const b = ctx.createBuffer(1, 1, 22050);
      const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0);
    } catch (e) {}
  }

  const A = {
    unlock() {
      ensureCtx();
      unlocked = true;
      if (ctx && ctx.state !== 'running') {
        const p = ctx.resume(); if (p && p.catch) p.catch(() => {});
      }
      kickSilent();
      if (!current || (current.id !== wantTheme)) startTrack(wantTheme);
      else if (current.el && current.el.paused) { const p = current.el.play(); if (p && p.catch) p.catch(() => {}); }
      // warm the cache for other tracks & sfx
      if (ctx && !useFallback) {
        Object.values(TRACKS).forEach(f => loadBuffer(f));
        Object.values(SFX).forEach(f => loadBuffer(f));
      }
    },
    setTheme(id) {
      id = TRACKS[id] ? id : 1;
      if (wantTheme === id && current && current.id === id) return;
      wantTheme = id;
      if (unlocked) startTrack(id);
    },
    isMuted() { return muted; },
    toggleMute() {
      muted = !muted;
      try { localStorage.setItem('neverender_muted', muted ? '1' : '0'); } catch (e) {}
      if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05);
      Object.keys(htmlEls).forEach(f => { if (f.indexOf('track_') === 0) htmlEls[f].volume = muted ? 0 : MUSIC_VOL; });
      return muted;
    },
    found() { playSfx('found'); },
    miss() { playSfx('miss'); },
    pop() { playSfx('pop'); },
    hint() { playSfx('hint'); },
    click() { playSfx('click'); },
    fanfare() { duck(0.35, 7); playSfx('fanfare'); },
    grandFanfare() { duck(0.3, 8); playSfx('grandFanfare'); },
    _debug() { return { unlocked, wantTheme, current: current ? current.id : null, useFallback, ctxState: ctx ? ctx.state : null, loaded: Object.keys(buffers) }; }
  };
  window.GameAudio = A;
})();
