// Original Web Audio chiptune soundtrack: festive bells + sleigh-bell groove + prog-rock arpeggios.
// Distinct musical motifs/arrangements per deck (Rooms 1-5) + Grand Finale fanfare.
// No samples, no copyrighted recordings or melodies.
(function () {
  let ctx = null, master = null, musicGain = null, sfxGain = null;
  let muted = false;
  try { muted = localStorage.getItem('neverender_muted') === '1'; } catch (e) {}
  let timer = null, nextTime = 0, step = 0, playing = false;
  let themeId = 1;

  // Per-deck musical arrangements: distinct key, tempo, chord progression, arpeggio, and bell melody
  const THEMES = {
    // Deck 10: Top Ten Speed — E minor driving holiday prog (classic Room 1 theme)
    1: {
      bpm: 132,
      progA: [ { r: 40, c: [0, 3, 7, 10] }, { r: 36, c: [0, 4, 7, 11] }, { r: 43, c: [0, 4, 7, 11] }, { r: 38, c: [0, 4, 7, 9] } ],
      progB: [ { r: 40, c: [0, 3, 7, 12] }, { r: 45, c: [0, 3, 7, 10] }, { r: 36, c: [0, 4, 7, 11] }, { r: 47, c: [0, 4, 7, 10] } ],
      arp: [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 3, 1, 2, 3, 2],
      bell: [76, 0, 79, 0, 83, 81, 79, 0, 76, 0, 74, 0, 71, 0, 74, 76],
      arpWave: 'square', bassFilter: 700, doubleKick: false
    },
    // Deck 6: Casino Cosmica & Open Bar — D minor velvet casino lounge-prog groove
    2: {
      bpm: 124,
      progA: [ { r: 38, c: [0, 3, 7, 10] }, { r: 43, c: [0, 3, 7, 10] }, { r: 36, c: [0, 4, 7, 10] }, { r: 45, c: [0, 4, 7, 10] } ],
      progB: [ { r: 38, c: [0, 3, 7, 14] }, { r: 41, c: [0, 4, 7, 11] }, { r: 34, c: [0, 4, 7, 11] }, { r: 45, c: [0, 4, 7, 10] } ],
      arp: [0, 2, 1, 3, 0, 3, 2, 1, 0, 2, 3, 1, 2, 3, 1, 0],
      bell: [74, 0, 77, 81, 0, 79, 77, 0, 74, 0, 72, 0, 69, 72, 74, 0],
      arpWave: 'triangle', bassFilter: 850, doubleKick: false
    },
    // Deck 12: Pool Deck Palooza & Buffet — G major / E minor starry deck party rock
    3: {
      bpm: 138,
      progA: [ { r: 43, c: [0, 4, 7, 11] }, { r: 38, c: [0, 4, 7, 12] }, { r: 40, c: [0, 3, 7, 10] }, { r: 36, c: [0, 4, 7, 11] } ],
      progB: [ { r: 36, c: [0, 4, 7, 12] }, { r: 43, c: [0, 4, 7, 11] }, { r: 45, c: [0, 3, 7, 10] }, { r: 38, c: [0, 4, 7, 10] } ],
      arp: [0, 1, 2, 3, 3, 2, 1, 0, 1, 2, 3, 2, 0, 2, 3, 1],
      bell: [79, 0, 83, 0, 86, 83, 81, 0, 79, 0, 76, 79, 81, 0, 83, 0],
      arpWave: 'square', bassFilter: 920, doubleKick: false
    },
    // Deck 13: Josh's Jogging Speedway — F# minor high-octane 150 BPM double-kick sprint!
    4: {
      bpm: 150,
      progA: [ { r: 42, c: [0, 3, 7, 10] }, { r: 38, c: [0, 4, 7, 11] }, { r: 45, c: [0, 4, 7, 11] }, { r: 40, c: [0, 4, 7, 9] } ],
      progB: [ { r: 42, c: [0, 3, 7, 12] }, { r: 47, c: [0, 3, 7, 10] }, { r: 38, c: [0, 4, 7, 11] }, { r: 49, c: [0, 4, 7, 10] } ],
      arp: [0, 3, 1, 2, 0, 3, 2, 1, 3, 2, 1, 0, 2, 3, 1, 2],
      bell: [78, 81, 0, 85, 83, 81, 78, 0, 76, 0, 78, 81, 85, 0, 83, 0],
      arpWave: 'square', bassFilter: 1100, doubleKick: true
    },
    // Deck 14: Unheavenly Sun Deck Grand Finale — A minor / C major triumphant festive anthem
    5: {
      bpm: 126,
      progA: [ { r: 45, c: [0, 3, 7, 12] }, { r: 41, c: [0, 4, 7, 11] }, { r: 36, c: [0, 4, 7, 11] }, { r: 43, c: [0, 4, 7, 11] } ],
      progB: [ { r: 41, c: [0, 4, 7, 12] }, { r: 43, c: [0, 4, 7, 11] }, { r: 45, c: [0, 3, 7, 10] }, { r: 40, c: [0, 4, 7, 11] } ],
      arp: [0, 1, 2, 3, 2, 3, 1, 2, 0, 2, 3, 2, 1, 3, 2, 3],
      bell: [81, 0, 84, 0, 88, 86, 84, 0, 81, 0, 79, 0, 76, 79, 81, 84],
      arpWave: 'triangle', bassFilter: 780, doubleKick: false
    }
  };

  function curTheme() { return THEMES[themeId] || THEMES[1]; }
  function curStepDur() { return 60 / curTheme().bpm / 4; }
  function midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.32; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.6; sfxGain.connect(master);
    const delay = ctx.createDelay(); delay.delayTime.value = 0.34;
    const fb = ctx.createGain(); fb.gain.value = 0.22;
    const wet = ctx.createGain(); wet.gain.value = 0.25;
    musicGain.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
  }

  function tone(freq, t, dur, type, vol, dest, opts) {
    opts = opts || {};
    const o = ctx.createOscillator(); o.type = type || 'square'; o.frequency.setValueAtTime(freq, t);
    if (opts.slide) o.frequency.exponentialRampToValueAtTime(opts.slide, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (opts.attack || 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (opts.filter) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = opts.filter; o.connect(f); node = f; }
    node.connect(g); g.connect(dest || musicGain);
    o.start(t); o.stop(t + dur + 0.05);
  }

  let noiseBuf = null;
  function noise(t, dur, vol, hp, dest) {
    if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp || 6000;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || musicGain); s.start(t); s.stop(t + dur + 0.02);
  }

  function bell(freq, t, vol) {
    tone(freq, t, 0.9, 'sine', vol, musicGain, { attack: 0.002 });
    tone(freq * 2.76, t, 0.35, 'sine', vol * 0.35, musicGain, { attack: 0.002 });
  }

  function scheduleStep(s, t) {
    const th = curTheme(), STEP = curStepDur();
    const bar = Math.floor(s / 16);
    const inBar = s % 16;
    const section = Math.floor(bar / 8) % 2;
    const prog = section ? th.progB : th.progA;
    const ch = prog[bar % 4];
    if (inBar % 2 === 0) {
      const oct = (inBar % 4 === 2) ? 12 : 0;
      const fifth = (inBar === 14) ? 7 : 0;
      tone(midi(ch.r + oct + fifth), t, STEP * 1.8, 'sawtooth', 0.22, musicGain, { filter: th.bassFilter });
    }
    const ai = th.arp[inBar];
    const note = ch.r + 24 + ch.c[ai % ch.c.length] + (ai >= ch.c.length ? 12 : 0);
    tone(midi(note), t, STEP * 1.4, th.arpWave, 0.08, musicGain, { filter: 3200 });
    if (bar % 2 === 1 || themeId === 5) {
      const m = th.bell[inBar];
      if (m) bell(midi(m + (section ? -2 : 0)), t, themeId === 5 ? 0.14 : 0.16);
    }
    if (inBar % 2 === 1) noise(t, 0.06, 0.10, 7000);
    if (inBar % 4 === 2) noise(t, 0.09, 0.16, 8000);
    if (inBar === 0 || inBar === 8 || (inBar === 10 && bar % 2) || (th.doubleKick && (inBar === 6 || inBar === 14))) {
      tone(120, t, 0.18, 'sine', 0.5, musicGain, { slide: 40 });
    }
    if (inBar === 4 || inBar === 12) noise(t, 0.12, 0.18, 1800);
  }

  function loop() {
    if (!playing) return;
    while (nextTime < ctx.currentTime + 0.15) {
      scheduleStep(step, nextTime);
      nextTime += curStepDur(); step++;
    }
    timer = setTimeout(loop, 40);
  }

  const A = {
    unlock() {
      ensure();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      if (!playing) { playing = true; nextTime = ctx.currentTime + 0.05; loop(); }
    },
    setTheme(id) {
      themeId = THEMES[id] ? id : 1;
    },
    isMuted() { return muted; },
    toggleMute() {
      muted = !muted;
      try { localStorage.setItem('neverender_muted', muted ? '1' : '0'); } catch (e) {}
      if (master) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.02);
      return muted;
    },
    found() {
      if (!ctx) return; const t = ctx.currentTime;
      [88, 92, 95, 100].forEach((n, i) => tone(midi(n), t + i * 0.06, 0.35, 'triangle', 0.35, sfxGain));
      tone(midi(76), t, 0.5, 'sine', 0.2, sfxGain);
    },
    miss() {
      if (!ctx) return; const t = ctx.currentTime;
      tone(140, t, 0.18, 'sine', 0.4, sfxGain, { slide: 60 });
      noise(t, 0.08, 0.12, 300, sfxGain);
    },
    pop() {
      if (!ctx) return; const t = ctx.currentTime;
      tone(520, t, 0.09, 'square', 0.18, sfxGain, { slide: 980 });
    },
    hint() {
      if (!ctx) return; const t = ctx.currentTime;
      [79, 84, 88].forEach((n, i) => tone(midi(n), t + i * 0.09, 0.4, 'sine', 0.25, sfxGain));
    },
    click() {
      if (!ctx) return; tone(660, ctx.currentTime, 0.07, 'square', 0.12, sfxGain, { slide: 880 });
    },
    fanfare() {
      if (!ctx) return; const t = ctx.currentTime;
      const mel = [[64, 0], [67, .12], [71, .24], [76, .36], [74, .6], [76, .72], [79, .84], [83, 1.0]];
      mel.forEach(([n, d]) => { tone(midi(n), t + d, 0.35, 'square', 0.18, sfxGain, { filter: 3500 }); bell(midi(n + 12), t + d, 0.12); });
      [40, 47, 52, 55].forEach(n => tone(midi(n), t + 1.0, 1.4, 'sawtooth', 0.12, sfxGain, { filter: 1200 }));
      for (let i = 0; i < 14; i++) noise(t + 1.0 + i * 0.07, 0.07, 0.12, 7000, sfxGain);
    },
    grandFanfare() {
      if (!ctx) return; const t = ctx.currentTime;
      const mel = [[60, 0], [64, .11], [67, .22], [72, .34], [71, .52], [72, .64], [76, .78], [79, .92], [84, 1.12]];
      mel.forEach(([n, d]) => {
        tone(midi(n), t + d, 0.45, 'square', 0.2, sfxGain, { filter: 3800 });
        bell(midi(n + 12), t + d, 0.18);
      });
      [48, 52, 55, 60, 64].forEach(n => tone(midi(n), t + 1.12, 1.8, 'sawtooth', 0.12, sfxGain, { filter: 1400 }));
      for (let i = 0; i < 20; i++) noise(t + 1.1 + i * 0.065, 0.08, 0.14, 7200, sfxGain);
    }
  };
  window.GameAudio = A;
})();
