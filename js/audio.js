// Festive 16-bit MIDI/Chiptune Christmas Soundtrack — 5 public-domain holiday classics, one per deck!
// Deck 10: Deck the Halls | Deck 6: Jingle Bells | Deck 12: We Wish You a Merry Christmas
// Deck 13: Up on the Housetop (fast jogging tempo) | Deck 14: God Rest Ye Merry Gentlemen
(function () {
  let ctx = null, master = null, musicGain = null, sfxGain = null;
  let muted = false;
  try { muted = localStorage.getItem('neverender_muted') === '1'; } catch (e) {}
  let timer = null, nextTime = 0, step = 0, playing = false;
  let themeId = 1;

  // Each melody step is an 8th note (midi note number, 0 = rest).
  // Bass plays root/fifth festive oom-pah underneath; sleigh bells jingle on off-beats!
  const SONGS = {
    // Room 1 (Deck 10): Deck the Halls (G major, bright holiday bells)
    1: {
      bpm: 132,
      mel: [
        74,74,74,72, 71,71,69,69, 67,67,69,69, 71,71,67,67,
        69,71,72,69, 71,71,71,69, 67,67,66,66, 67,67,0,0,
        74,74,74,72, 71,71,69,69, 67,67,69,69, 71,71,67,67,
        69,71,72,69, 71,71,71,69, 67,67,66,66, 67,67,0,0,
        69,69,69,71, 72,72,69,69, 71,71,71,72, 74,74,69,69,
        71,72,74,76, 78,78,79,79, 78,78,76,76, 74,74,0,0,
        74,74,74,72, 71,71,69,69, 67,67,69,69, 71,71,67,67,
        76,76,76,76, 74,74,74,72, 71,71,69,69, 67,67,0,0
      ],
      bass: [
        43,50,43,50, 43,50,45,52, 43,50,48,55, 43,50,43,50,
        45,52,50,57, 43,50,43,50, 48,55,50,57, 43,50,43,50,
        43,50,43,50, 43,50,45,52, 43,50,48,55, 43,50,43,50,
        45,52,50,57, 43,50,43,50, 48,55,50,57, 43,50,43,50,
        50,57,50,57, 50,57,50,57, 43,50,43,50, 50,57,50,57,
        43,50,47,54, 45,52,45,52, 50,57,45,52, 50,57,50,57,
        43,50,43,50, 43,50,45,52, 43,50,48,55, 43,50,43,50,
        48,55,48,55, 43,50,43,50, 48,55,50,57, 43,50,43,50
      ]
    },
    // Room 2 (Deck 6): Jingle Bells (C major, classic upbeat casino holiday swing)
    2: {
      bpm: 138,
      mel: [
        76,76,76,0, 76,76,76,0, 76,79,72,74, 76,76,0,0,
        77,77,77,77, 77,76,76,76, 76,74,74,76, 74,0,79,0,
        76,76,76,0, 76,76,76,0, 76,79,72,74, 76,76,0,0,
        77,77,77,77, 77,76,76,76, 79,79,77,74, 72,72,0,0
      ],
      bass: [
        48,55,48,55, 48,55,48,55, 48,55,48,55, 48,55,48,55,
        53,60,53,60, 48,55,48,55, 50,57,50,57, 55,62,55,62,
        48,55,48,55, 48,55,48,55, 48,55,48,55, 48,55,48,55,
        53,60,53,60, 48,55,48,55, 55,62,55,62, 48,55,48,55
      ]
    },
    // Room 3 (Deck 12): We Wish You a Merry Christmas (G major, bright festive 3/4 bounce)
    3: {
      bpm: 144,
      mel: [
        67,0, 72,0,72,74, 72,71,69,0,69,0,
        69,0, 74,0,74,76, 74,72,71,0,67,0,
        67,0, 76,0,76,77, 76,74,72,0,69,0,
        67,67, 69,0,74,0, 71,0,72,0,0,0,
        67,0, 72,0,72,0, 72,0,71,0,0,0,
        71,0, 72,0,71,0, 69,0,67,0,0,0,
        74,0, 76,0,74,0, 72,0,79,0,67,0,
        67,67, 69,0,74,0, 71,0,72,0,0,0
      ],
      bass: [
        43,50, 48,55,48,55, 45,52,45,52,45,52,
        45,52, 50,57,50,57, 43,50,43,50,43,50,
        43,50, 48,55,48,55, 45,52,45,52,45,52,
        43,50, 45,52,50,57, 43,50,48,55,48,55,
        43,50, 48,55,48,55, 48,55,43,50,43,50,
        43,50, 48,55,43,50, 50,57,43,50,43,50,
        50,57, 48,55,50,57, 48,55,43,50,43,50,
        43,50, 45,52,50,57, 43,50,48,55,48,55
      ]
    },
    // Room 4 (Deck 13): Up on the Housetop (F major, energetic 154 BPM jogging sprint!)
    4: {
      bpm: 154,
      mel: [
        77,77,77,79, 77,74,72,69, 72,0,74,0, 72,0,0,0,
        77,77,77,79, 77,74,72,69, 72,0,74,0, 72,0,0,0,
        74,74,74,0, 72,72,72,0, 70,70,70,72, 69,0,65,0,
        74,74,74,77, 72,72,72,69, 70,70,72,74, 72,0,65,0
      ],
      bass: [
        41,48,41,48, 41,48,41,48, 46,53,46,53, 41,48,41,48,
        41,48,41,48, 41,48,41,48, 46,53,46,53, 41,48,41,48,
        46,53,46,53, 41,48,41,48, 43,50,48,55, 41,48,41,48,
        46,53,46,53, 41,48,41,48, 43,50,48,55, 41,48,41,48
      ]
    },
    // Room 5 (Deck 14): God Rest Ye Merry Gentlemen (E minor, rich festive holiday finale!)
    5: {
      bpm: 134,
      mel: [
        64,0, 64,0,71,0, 71,0,69,0,67,0, 66,0,64,0, 62,0,64,0,66,0,67,0, 69,0,71,0,71,0,0,0,
        64,0, 64,0,71,0, 71,0,69,0,67,0, 66,0,64,0, 62,0,64,0,66,0,67,0, 69,0,71,0,71,0,0,0,
        72,0, 69,0,71,0, 72,0,74,0,76,0, 71,0,69,0, 67,0,64,0,66,0,67,0, 69,0,67,0,69,0,71,0,
        72,0, 71,69,67,0, 66,0,64,0,67,0, 66,0,64,0, 69,0,67,66,64,0,62,0, 64,0,64,0,0,0,0,0
      ],
      bass: [
        40,47, 40,47,40,47, 40,47,45,52,43,50, 47,54,40,47, 38,45,40,47,47,54,43,50, 45,52,47,54,47,54,47,54,
        40,47, 40,47,40,47, 40,47,45,52,43,50, 47,54,40,47, 38,45,40,47,47,54,43,50, 45,52,47,54,47,54,47,54,
        48,55, 45,52,47,54, 48,55,38,45,40,47, 47,54,45,52, 43,50,40,47,47,54,43,50, 45,52,43,50,45,52,47,54,
        48,55, 47,54,43,50, 47,54,40,47,43,50, 47,54,40,47, 45,52,47,54,40,47,38,45, 40,47,40,47,40,47,40,47
      ]
    }
  };

  function curSong() { return SONGS[themeId] || SONGS[1]; }
  function curStepDur() { return 60 / curSong().bpm / 2; } // 8th notes
  function midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.34; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.62; sfxGain.connect(master);
    const delay = ctx.createDelay(); delay.delayTime.value = 0.24;
    const fb = ctx.createGain(); fb.gain.value = 0.18;
    const wet = ctx.createGain(); wet.gain.value = 0.22;
    musicGain.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
  }

  function tone(freq, t, dur, type, vol, dest, opts) {
    opts = opts || {};
    const o = ctx.createOscillator(); o.type = type || 'square'; o.frequency.setValueAtTime(freq, t);
    if (opts.slide) o.frequency.exponentialRampToValueAtTime(opts.slide, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (opts.attack || 0.004));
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
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp || 7000;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || musicGain); s.start(t); s.stop(t + dur + 0.02);
  }

  function chime(freq, t, vol) {
    tone(freq, t, 0.55, 'sine', vol, musicGain, { attack: 0.002 });
    tone(freq * 2, t, 0.28, 'triangle', vol * 0.4, musicGain, { attack: 0.002 });
    tone(freq * 3, t, 0.14, 'sine', vol * 0.16, musicGain, { attack: 0.002 });
  }

  function scheduleStep(s, t) {
    const song = curSong(), STEP = curStepDur();
    const i = s % song.mel.length;
    const m = song.mel[i];
    const b = song.bass[i % song.bass.length];

    // Bright chiptune + holiday glockenspiel melody!
    if (m) {
      tone(midi(m), t, STEP * 0.92, 'square', 0.11, musicGain, { filter: 2800 });
      chime(midi(m + 12), t, 0.15);
    }
    // Warm oom-pah festive triangle bass
    if (b) {
      tone(midi(b), t, STEP * 0.88, 'triangle', 0.28, musicGain);
    }
    // Crisp sleigh-bell jingles on every beat & off-beat
    if (s % 2 === 0) {
      noise(t, 0.07, 0.14, 7800);
      if (s % 4 === 0) tone(110, t, 0.12, 'sine', 0.22, musicGain, { slide: 46 });
    } else {
      noise(t, 0.05, 0.10, 8800);
    }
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
      if (SONGS[id] && themeId !== id) { themeId = id; step = 0; }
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
      [84, 88, 91, 96].forEach((n, i) => {
        tone(midi(n), t + i * 0.055, 0.32, 'triangle', 0.34, sfxGain);
        tone(midi(n + 12), t + i * 0.055, 0.24, 'sine', 0.14, sfxGain);
      });
    },
    miss() {
      if (!ctx) return; const t = ctx.currentTime;
      tone(150, t, 0.16, 'sine', 0.35, sfxGain, { slide: 65 });
      noise(t, 0.06, 0.10, 320, sfxGain);
    },
    pop() {
      if (!ctx) return; const t = ctx.currentTime;
      tone(540, t, 0.08, 'triangle', 0.18, sfxGain, { slide: 980 });
    },
    hint() {
      if (!ctx) return; const t = ctx.currentTime;
      [79, 83, 86, 91].forEach((n, i) => tone(midi(n), t + i * 0.08, 0.38, 'sine', 0.24, sfxGain));
    },
    click() {
      if (!ctx) return; tone(680, ctx.currentTime, 0.06, 'triangle', 0.12, sfxGain, { slide: 920 });
    },
    fanfare() {
      if (!ctx) return; const t = ctx.currentTime;
      // "We Wish You a Merry Christmas" celebratory chime burst!
      const mel = [[67,0],[72,.14],[72,.28],[74,.38],[72,.48],[71,.58],[69,.68],[69,.82],[74,.96],[71,1.10],[72,1.24]];
      mel.forEach(([n, d]) => {
        tone(midi(n), t + d, 0.34, 'square', 0.16, sfxGain, { filter: 3200 });
        tone(midi(n + 12), t + d, 0.45, 'sine', 0.18, sfxGain);
      });
      for (let i = 0; i < 12; i++) noise(t + 0.1 + i * 0.1, 0.07, 0.12, 7800, sfxGain);
    },
    grandFanfare() {
      if (!ctx) return; const t = ctx.currentTime;
      const mel = [[67,0],[72,.13],[72,.26],[74,.36],[72,.46],[71,.56],[69,.66],[74,.80],[76,.92],[74,1.04],[72,1.16],[79,1.32],[84,1.50]];
      mel.forEach(([n, d]) => {
        tone(midi(n), t + d, 0.42, 'square', 0.18, sfxGain, { filter: 3400 });
        tone(midi(n + 12), t + d, 0.55, 'sine', 0.22, sfxGain);
      });
      [48, 52, 55, 60].forEach(n => tone(midi(n), t + 1.5, 1.6, 'triangle', 0.16, sfxGain));
      for (let i = 0; i < 18; i++) noise(t + 0.1 + i * 0.09, 0.08, 0.14, 8000, sfxGain);
    }
  };
  window.GameAudio = A;
})();
