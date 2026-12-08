'use strict';
/* ============================================================
   CORE: helpers, save data, procedural sound + lo-fi music,
         text-to-speech voice, rich text with vocabulary marks
   ============================================================ */
const MEMORIES = [];
const STAGE = {};
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const rand = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rand(a.length)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/* shuffle that never returns the original order (for ordering puzzles) */
function shuffleNew(arr) {
  if (arr.length < 2) return arr.slice();
  let a;
  do { a = shuffle(arr); } while (a.every((x, i) => x === arr[i]));
  return a;
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const words = (t) => String(t).trim().split(/\s+/).filter(Boolean);
/* normalise a token for comparison: lower case, no surrounding punctuation */
const norm = (w) => String(w).toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '');
const fmtNum = (n) => (n >= 10000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'K' : String(n));

/* find the token indexes [from, to) of a phrase inside a sentence split by spaces */
function findSpan(tokens, phrase) {
  const p = words(phrase).map(norm);
  const t = tokens.map(norm);
  for (let i = 0; i + p.length <= t.length; i++) {
    if (p.every((w, k) => t[i + k] === w)) return [i, i + p.length];
  }
  return null;
}

/* ---------- save ---------- */
const SAVE_KEY = 'throwback-recount-v1';
const DEFAULT_SETTINGS = { sound: true, music: true, voice: true, tr: false, relaxed: false };
function freshData(settings) {
  return {
    name: '', handle: '', av: 0, xp: 0, stars: {}, best: {}, plays: 0, words: {}, badges: {},
    vstats: {}, arcade: { best: 0, board: [] }, unlockAll: false,
    settings: Object.assign({}, DEFAULT_SETTINGS, settings || {}),
  };
}
const Save = {
  data: freshData(),
  load() {
    try {
      const d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (d) {
        Object.assign(this.data, d);
        this.data.settings = Object.assign({}, DEFAULT_SETTINGS, d.settings || {});
        this.data.arcade = Object.assign({ best: 0, board: [] }, d.arcade || {});
      }
    } catch (e) { /* ignore broken saves */ }
  },
  save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ } },
};

/* ---------- sound (procedural WebAudio, no files) ---------- */
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const Sound = {
  ctx: null, master: null, music: null, beat: null,
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try { this.ctx = new AC(); } catch (e) { this.ctx = null; return; }
    this.master = this.ctx.createGain(); this.master.gain.value = 0.55;
    const comp = this.ctx.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(this.ctx.destination);
    this.music = this.ctx.createGain(); this.music.gain.value = 0.13; this.music.connect(this.master);
    this.beat = this.ctx.createGain(); this.beat.gain.value = 0.5; this.beat.connect(this.master);
    const len = this.ctx.sampleRate;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  },
  get on() { return !!(this.ctx && Save.data.settings.sound); },
  tone(f, dur, { type = 'sine', vol = 0.3, when = 0, slide = 0, out = null, attack = 0.005 } = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + Math.max(0, when);
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out || this.master); o.start(t); o.stop(t + dur + 0.05);
  },
  hiss(dur, { vol = 0.2, when = 0, freq = 3000, q = 1, type = 'bandpass', out = null } = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + Math.max(0, when);
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out || this.master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  },
  /* drum kit for the rhythm game (scheduled ahead on the audio clock) */
  drum(kind, when = 0) {
    if (!this.on) return;
    const out = this.beat;
    if (kind === 'kick') { this.tone(150, 0.32, { vol: 0.9, slide: 0.28, when, out }); this.tone(60, 0.2, { vol: 0.5, when, out }); }
    if (kind === 'snare') { this.hiss(0.18, { vol: 0.45, freq: 1900, q: 0.7, when, out }); this.tone(220, 0.1, { type: 'triangle', vol: 0.25, slide: 0.6, when, out }); }
    if (kind === 'clap') { [0, 0.012, 0.026].forEach((d) => this.hiss(0.09, { vol: 0.3, freq: 1500, q: 1.2, when: when + d, out })); }
    if (kind === 'hat') this.hiss(0.045, { vol: 0.16, freq: 9000, type: 'highpass', when, out });
    if (kind === 'ohat') this.hiss(0.16, { vol: 0.12, freq: 8000, type: 'highpass', when, out });
    if (kind === 'tick') this.tone(1760, 0.05, { type: 'square', vol: 0.08, when, out });
    if (kind === 'go') { this.tone(880, 0.12, { type: 'square', vol: 0.09, when, out }); this.tone(1320, 0.2, { type: 'square', vol: 0.07, when: when + 0.06, out }); }
  },
  bass(midi, dur, when = 0) { if (this.on) this.tone(mtof(midi), dur, { type: 'triangle', vol: 0.45, when, out: this.beat }); },
  pad(midis, dur, when = 0) { if (this.on) midis.forEach((m, i) => this.tone(mtof(m), dur, { type: 'sine', vol: 0.07, when: when + i * 0.02, out: this.beat, attack: 0.04 })); },
  play(name, arg) {
    if (!this.on) return;
    const T = this.tone.bind(this), H = this.hiss.bind(this);
    switch (name) {
      case 'click': T(1200, 0.04, { type: 'triangle', vol: 0.07 }); break;
      case 'pop': T(520, 0.08, { vol: 0.2, slide: 1.8 }); break;
      case 'key': H(0.03, { vol: 0.08, freq: 2600 + rand(1500), q: 3 }); break;
      case 'good': T(784, 0.1, { type: 'triangle', vol: 0.2 }); T(1175, 0.2, { type: 'triangle', vol: 0.18, when: 0.08 }); break;
      case 'ok': T(587, 0.14, { type: 'triangle', vol: 0.16 }); T(740, 0.18, { type: 'triangle', vol: 0.13, when: 0.08 }); break;
      case 'bad': T(240, 0.2, { type: 'sawtooth', vol: 0.08, slide: 0.7 }); T(170, 0.26, { type: 'square', vol: 0.05, when: 0.08 }); break;
      case 'like': T(988, 0.06, { vol: 0.16 }); T(1480, 0.12, { vol: 0.14, when: 0.05 }); break;
      case 'notif': T(1319, 0.09, { type: 'triangle', vol: 0.15 }); T(1760, 0.14, { type: 'triangle', vol: 0.12, when: 0.09 }); break;
      case 'shutter': H(0.05, { vol: 0.35, freq: 3500, q: 0.8 }); H(0.07, { vol: 0.25, freq: 2200, q: 0.8, when: 0.07 }); break;
      case 'swipe': H(0.22, { vol: 0.18, freq: 1600, q: 0.6 }); T(400, 0.2, { vol: 0.05, slide: 2.2 }); break;
      case 'glitch': for (let i = 0; i < 6; i++) T(200 + rand(1600), 0.035, { type: 'square', vol: 0.05, when: i * 0.035 }); H(0.2, { vol: 0.12, freq: 4000, q: 2 }); break;
      case 'fix': [72, 76, 79].forEach((m, i) => T(mtof(m), 0.16, { type: 'triangle', vol: 0.16, when: i * 0.05 })); break;
      case 'delete': T(600, 0.25, { type: 'sawtooth', vol: 0.06, slide: 0.3 }); H(0.25, { vol: 0.1, freq: 1200, q: 0.6 }); break;
      case 'tick': T(1800, 0.02, { type: 'square', vol: 0.035 }); break;
      case 'post': [[72, 0], [76, 0.08], [79, 0.16], [84, 0.26]].forEach(([m, w]) => T(mtof(m), 0.3, { type: 'triangle', vol: 0.17, when: w })); break;
      case 'level': [523, 659, 784, 1047, 1319].forEach((f, i) => T(f, 0.35, { type: 'triangle', vol: 0.17, when: i * 0.08 })); break;
      case 'fanfare': [[60, 0], [64, 0.12], [67, 0.24], [72, 0.36], [67, 0.6], [72, 0.72], [76, 0.84]].forEach(([m, w]) => { T(mtof(m + 5), 0.45, { type: 'triangle', vol: 0.18, when: w }); T(mtof(m - 7), 0.5, { type: 'sine', vol: 0.11, when: w }); }); break;
      case 'stage': [[67, 0], [72, 0.1], [79, 0.2]].forEach(([m, w]) => T(mtof(m), 0.3, { type: 'triangle', vol: 0.15, when: w })); H(0.35, { vol: 0.05, freq: 7000, type: 'highpass' }); break;
      case 'hit': T(mtof(arg || 72), 0.16, { type: 'triangle', vol: 0.2 }); T(mtof((arg || 72) + 12), 0.1, { type: 'sine', vol: 0.08 }); break;
      case 'miss': T(110, 0.22, { type: 'square', vol: 0.07, slide: 0.7 }); break;
      case 'sad': [[64, 0], [62, 0.25], [57, 0.5]].forEach(([m, w]) => T(mtof(m), 0.45, { type: 'triangle', vol: 0.15, when: w })); break;
      default: break;
    }
  },
};

/* ---------- music: lo-fi bedroom beat for the menus ---------- */
const Music = {
  timer: null, step: 0, next: 0,
  start() {
    if (!Sound.ctx || !Save.data.settings.music || !Save.data.settings.sound) return;
    if (this.timer) return;
    this.next = Sound.ctx.currentTime + 0.1; this.step = 0;
    this.timer = setInterval(() => this.tick(), 60);
  },
  stop() { clearInterval(this.timer); this.timer = null; },
  tick() {
    const ctx = Sound.ctx; if (!ctx) return;
    const spb = 60 / 78 / 2;
    while (this.next < ctx.currentTime + 0.25) { this.note(this.step, this.next - ctx.currentTime); this.step++; this.next += spb; }
  },
  note(s, when) {
    const out = Sound.music;
    const prog = [[50, [65, 69, 72, 76]], [55, [65, 67, 71, 74]], [48, [64, 67, 71, 74]], [45, [64, 67, 72, 76]]];
    const bar = Math.floor(s / 8) % prog.length, b = s % 8;
    const [root, ch] = prog[bar];
    if (b === 0 || b === 5) Sound.tone(mtof(root - 12), 0.5, { type: 'triangle', vol: 0.5, when, out });
    if (b === 0 || b === 5) Sound.tone(110, 0.22, { vol: 0.35, slide: 0.45, when, out });
    if (b === 4) Sound.hiss(0.12, { vol: 0.12, freq: 1700, q: 0.9, when, out });
    if (b % 2 === 1) Sound.hiss(0.04, { vol: 0.05, freq: 8500, type: 'highpass', when, out });
    if (b === 0) ch.forEach((n, i) => Sound.tone(mtof(n), 1.6, { type: 'sine', vol: 0.045, when: when + i * 0.04, out, attack: 0.08 }));
    if ((b === 3 || b === 6) && Math.random() < 0.5) Sound.tone(mtof(pick(ch) + 12), 0.35, { type: 'sine', vol: 0.04, when, out });
    if (Math.random() < 0.25) Sound.hiss(0.02, { vol: 0.03, freq: 5000, q: 6, when: when + Math.random() * 0.2, out });
  },
};

/* ---------- voice (text-to-speech with graceful fallback) ---------- */
const Voice = {
  voices: [],
  load() { if ('speechSynthesis' in window) this.voices = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)); },
  find(gender) {
    if (!this.voices.length) this.load();
    const vs = this.voices;
    const fem = /female|libby|sonia|hazel|zira|aria|jenny|samantha|susan|natasha|google uk english female|google us english/i;
    const mal = /male|ryan|george|david|guy|mark|daniel|thomas|google uk english male/i;
    const want = gender === 'm' ? mal : fem;
    return vs.find((v) => want.test(v.name) && !(gender === 'm' && /female/i.test(v.name)))
      || vs.find((v) => /en-GB/i.test(v.lang)) || vs[0] || null;
  },
  say(text, { rate = 0.95, gender = 'f', onend = null, onstart = null } = {}) {
    if (!this.ok) { if (onend) onend(); return false; }
    this.stop();
    // Kokoro clips first; the browser voice only for lines without clips (typed captions…).
    // Like a cancelled utterance, a stopped clip still calls onend (once) — see stop().
    if (window.KVoice) {
      let fired = false;
      const end = () => { if (fired) return; fired = true; if (this.clipEnd === end) this.clipEnd = null; if (onend) onend(); };
      if (KVoice.play(text, { gender, rate, onend: end })) { this.clipEnd = end; if (onstart) onstart(); return true; }
    }
    if (!('speechSynthesis' in window)) { if (onend) onend(); return false; }
    const u = new SpeechSynthesisUtterance(Rich.plain(text).replace(/<[^>]+>/g, ''));
    const v = this.find(gender);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
    u.rate = rate; u.pitch = gender === 'm' ? 0.9 : 1.08;
    if (onend) { u.onend = onend; u.onerror = onend; }
    if (onstart) u.onstart = onstart;
    speechSynthesis.speak(u);
    return true;
  },
  clipEnd: null,
  stop() {
    const end = this.clipEnd; this.clipEnd = null;
    if (window.KVoice) KVoice.stop();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (end) end();
  },
  get ok() { return ('speechSynthesis' in window || !!(window.KVoice && Object.keys(KVoice.index()).length)) && Save.data.settings.voice; },
};
if ('speechSynthesis' in window) { Voice.load(); speechSynthesis.onvoiceschanged = () => Voice.load(); }

/* ---------- avatars (emoji in a neon story ring) ---------- */
const AVATARS = ['🦊', '🐼', '🐯', '🐸', '🐱', '🐨', '🦄', '🐧', '🐻', '🐰', '👾', '🌚'];
function avatarHtml(em, cls = '') { return `<span class="av ${cls}"><span>${em}</span></span>`; }
const myAv = () => AVATARS[(Save.data.av || 0) % AVATARS.length];

/* ---------- rich text: [[word]] or [[shown|key]] vocabulary marks ---------- */
const Rich = {
  mem: null,
  vocabFor(key) {
    key = String(key).toLowerCase();
    if (this.mem && this.mem.vocab && this.mem.vocab[key]) return this.mem.vocab[key];
    if (typeof GLOSSARY !== 'undefined' && GLOSSARY[key]) return GLOSSARY[key];
    for (const m of MEMORIES) if (m.vocab && m.vocab[key]) return m.vocab[key];
    return null;
  },
  html(text) {
    return esc(text).replace(/\[\[([^\]]+)\]\]/g, (m, inner) => {
      const [shown, key0] = inner.includes('|') ? inner.split('|') : [inner, inner];
      const key = key0.trim().toLowerCase();
      const seen = Save.data.words[key] ? ' seen' : '';
      return `<span class="vw${seen}" data-vw="${esc(key)}">${shown}</span>`;
    }).replace(/\n/g, '<br>');
  },
  plain(text) { return String(text).replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, '$1'); },
};
