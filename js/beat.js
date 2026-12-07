'use strict';
/* ============================================================
   PAST TENSE BEAT — a 3-lane rhythm game. Base verbs fall to a
   procedural beat; hit the lane with the correct V2 on the line.
   Used by the memory stage (STAGE.beat) and the Endless arcade.
   ============================================================ */
const LANE_KEYS = { a: 0, s: 1, d: 2, j: 0, k: 1, l: 2, arrowleft: 0, arrowdown: 1, arrowup: 1, arrowright: 2, 1: 0, 2: 1, 3: 2 };
const BEAT_PROG = [[45, [69, 72, 76]], [41, [69, 72, 77]], [48, [67, 72, 76]], [43, [67, 71, 74]]]; // Am F C G
const GRADES = [[0.95, 'S'], [0.85, 'A'], [0.7, 'B'], [0.5, 'C'], [0, 'D']];
const gradeOf = (acc) => GRADES.find(([a]) => acc >= a)[1];

function runBeat(root, o) {
  return new Promise((resolve) => {
    const endless = !!o.endless, relaxed = !!o.relaxed;
    let bpm = o.bpm || (relaxed ? 76 : 92);
    const baseFall = relaxed ? 3.1 : 2.25;
    const fallNow = () => (endless ? Math.max(1.15, (relaxed ? 2.8 : 2.3) - (bpm - (o.bpm || 88)) / 90) : baseFall);
    const PERF = relaxed ? 0.11 : 0.08, GOOD = relaxed ? 0.25 : 0.17;
    const total = endless ? Infinity : o.count;
    const COUNT_IN = 4, EVERY = 2;
    let deck = [], lastVerb = '';
    const nextVerb = () => {
      if (!deck.length) deck = shuffle(o.verbs);
      let v = deck.pop();
      if (v === lastVerb && deck.length) { deck.unshift(v); v = deck.pop(); }
      lastVerb = v; return v;
    };
    root.innerHTML = `<div class="bt ${endless ? 'endless' : ''}">
      <div class="bt-top">
        <div class="bt-score"><small>SCORE</small><b id="bt-sc">0</b></div>
        <div class="bt-combo"><b id="bt-cb">0</b><small>COMBO</small><span id="bt-mult">×1</span></div>
        <div class="bt-hp"><small>${relaxed && !endless ? 'RELAXED · NO FAIL' : '🔋 BATTERY'}</small><div class="bt-bar"><i id="bt-hp"></i></div></div>
      </div>
      <div class="bt-field" id="bt-field">
        <div class="bt-lane l0"></div><div class="bt-lane l1"></div><div class="bt-lane l2"></div>
        <div class="bt-line"></div>
        <div class="bt-judge" id="bt-judge"></div>
        <div class="bt-count" id="bt-count"></div>
        <div class="bt-why" id="bt-why"></div>
        <div class="bt-paused hidden" id="bt-paused"><b>⏸ Paused</b><button class="btn primary" id="bt-resume">Resume ▶</button><button class="btn ghost sm" id="bt-quit">Quit round</button></div>
      </div>
      <div class="bt-pads">${[0, 1, 2].map((i) => `<button class="bt-pad p${i}" data-l="${i}"><span class="pad-w">·</span><kbd>${'ASD'[i]}</kbd></button>`).join('')}</div>
      <div class="bt-foot"><span>${endless ? '♩ <b id="bt-bpm">' + bpm + '</b> BPM' : 'Notes left <b id="bt-left">' + total + '</b>'}</span><button class="btn sm ghost" id="bt-pause">⏸ Pause</button></div>
    </div>`;
    const field = $('#bt-field', root), padsEl = $('.bt-pads', root);
    const S = { score: 0, combo: 0, maxCombo: 0, hp: 100, perfect: 0, good: 0, miss: 0, made: 0, judged: 0, missed: [], maxBpm: bpm };
    const beats = [], notes = [];
    const now = () => performance.now() / 1000;
    let nextBeatT = now() + 0.5, beatIdx = 0, running = true, done = false, raf = 0, pausedAt = 0, target = null, endAt = 0;

    function makeNote(t) {
      const verb = nextVerb();
      const opts = beatOptions(verb);
      notes.push({ t, verb, opts, lane: opts.findIndex((x) => x.ok), fall: fallNow(), el: null, judged: false });
      S.made++;
      if (endless && S.made % 8 === 0) { bpm = Math.min(176, bpm + 6); S.maxBpm = bpm; }
    }
    function genBeats() {
      const t = now();
      while (nextBeatT < t + fallNow() + 0.3) {
        const b = { t: nextBeatT, i: beatIdx, played: false, shown: false };
        beats.push(b);
        if (beatIdx >= COUNT_IN && (beatIdx - COUNT_IN) % EVERY === 0 && S.made < total) makeNote(b.t);
        beatIdx++;
        nextBeatT += 60 / bpm;
      }
    }
    function playBeat(b, when) {
      if (b.i < COUNT_IN) { Sound.drum(b.i === COUNT_IN - 1 ? 'go' : 'tick', when); return; }
      const k = b.i - COUNT_IN, inBar = k % 4, bar = Math.floor(k / 4) % 4;
      const spb = 60 / bpm;
      if (inBar === 0 || inBar === 2) Sound.drum('kick', when);
      if (inBar === 1 || inBar === 3) { Sound.drum('snare', when); if (bpm > 120) Sound.drum('clap', when); }
      Sound.drum('hat', when); Sound.drum(k % 8 === 7 ? 'ohat' : 'hat', when + spb / 2);
      if (inBar === 3 && k % 8 === 7) Sound.drum('kick', when + spb / 2);
      const [root0, ch] = BEAT_PROG[bar];
      if (inBar === 0) { Sound.bass(root0 - 12, spb * 1.6, when); Sound.pad(ch, spb * 3.8, when); }
      if (inBar === 2) Sound.bass(root0 - 5, spb * 0.9, when);
      if (inBar === 3) Sound.bass(root0 - 12, spb * 0.45, when + spb / 2);
    }
    function chordNote(lane) {
      const k = Math.max(0, beats.length - COUNT_IN), bar = Math.floor(k / 4) % 4;
      return BEAT_PROG[bar][1][lane] + 12;
    }
    function hud() {
      $('#bt-sc', root).textContent = S.score.toLocaleString('en-US');
      $('#bt-cb', root).textContent = S.combo;
      const mult = Math.min(4, 1 + Math.floor(S.combo / 10));
      const mEl = $('#bt-mult', root); mEl.textContent = '×' + mult; mEl.className = 'm' + mult;
      $('#bt-hp', root).style.width = S.hp + '%';
      $('#bt-hp', root).classList.toggle('low', S.hp < 30);
      const left = $('#bt-left', root); if (left) left.textContent = Math.max(0, total - S.judged);
      const bp = $('#bt-bpm', root); if (bp) bp.textContent = bpm;
    }
    function judgeText(txt, cls) {
      const j = $('#bt-judge', root);
      j.className = 'bt-judge ' + cls; j.textContent = txt; void j.offsetWidth; j.classList.add('show');
    }
    function showWhy(n, chosen) {
      const w = $('#bt-why', root);
      const opt = chosen != null ? n.opts[chosen] : null;
      w.innerHTML = `<b>${esc(n.verb)} → ${esc(VERBS[n.verb].p)}</b>${opt && !opt.ok ? `<small>${esc(opt.why)}</small>` : '<small>Too late! Tekan tepat saat kata menyentuh garis.</small>'}`;
      w.classList.remove('show'); void w.offsetWidth; w.classList.add('show');
    }
    function stat(verb, ok) {
      const v = Save.data.vstats[verb] || [0, 0];
      v[ok ? 0 : 1]++; Save.data.vstats[verb] = v;
    }
    function judge(n, lane, dt) {
      n.judged = true; S.judged++;
      const ok = lane === n.lane;
      if (ok) {
        const perfect = Math.abs(dt) <= PERF;
        S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
        const mult = Math.min(4, 1 + Math.floor((S.combo - 1) / 10));
        S.score += (perfect ? 300 : 120) * mult;
        if (perfect) S.perfect++; else S.good++;
        if (!relaxed || endless) S.hp = Math.min(100, S.hp + (perfect ? 3 : 1));
        judgeText(perfect ? 'PERFECT' : 'GOOD', perfect ? 'perf' : 'good');
        Sound.play('hit', chordNote(lane));
        if (n.el) { n.el.classList.add('hit'); $$('.bt-segs span', n.el)[lane].classList.add('ok'); }
        if (S.combo > 0 && S.combo % 10 === 0) { field.classList.remove('fever'); void field.offsetWidth; field.classList.add('fever'); }
        stat(n.verb, true);
      } else {
        S.miss++; S.combo = 0;
        if (!relaxed || endless) S.hp = Math.max(0, S.hp - (lane == null ? 10 : 14));
        judgeText('MISS', 'miss');
        Sound.play('miss');
        field.classList.remove('shake'); void field.offsetWidth; field.classList.add('shake');
        if (n.el) { n.el.classList.add('missed'); if (lane != null) $$('.bt-segs span', n.el)[lane].classList.add('no'); $$('.bt-segs span', n.el)[n.lane].classList.add('ok'); }
        showWhy(n, lane);
        if (!S.missed.some((x) => x.verb === n.verb)) S.missed.push({ verb: n.verb, chosen: lane != null ? n.opts[lane].w : null, why: lane != null ? n.opts[lane].why : '' });
        stat(n.verb, false);
      }
      hud();
      if (n.el) setTimeout(() => { if (n.el) n.el.remove(); }, 380);
      if (S.hp <= 0 && (!relaxed || endless)) finish(true);
    }
    function currentTarget() { return notes.find((n) => !n.judged) || null; }
    function updatePads() {
      const t = currentTarget();
      if (t === target) return;
      target = t;
      $$('.bt-pad', padsEl).forEach((p, i) => { $('.pad-w', p).textContent = t ? t.opts[i].w : '·'; });
    }
    function hit(lane) {
      if (!running || done) return;
      const pad = $$('.bt-pad', padsEl)[lane];
      pad.classList.remove('press'); void pad.offsetWidth; pad.classList.add('press');
      const t = now();
      let best = null;
      notes.forEach((n) => { if (!n.judged && Math.abs(n.t - t) <= GOOD && (!best || Math.abs(n.t - t) < Math.abs(best.t - t))) best = n; });
      if (best) judge(best, lane, t - best.t);
      else Sound.drum('hat');
    }
    function loop() {
      if (!running || done) return;
      const t = now();
      genBeats();
      const H = field.clientHeight, lineY = H - 34;
      beats.forEach((b) => {
        if (!b.played && b.t - t < 0.12) { b.played = true; playBeat(b, b.t - t); }
        if (!b.shown && t >= b.t) {
          b.shown = true;
          field.classList.remove('pulse'); void field.offsetWidth; field.classList.add('pulse');
          if (b.i < COUNT_IN) { const c = $('#bt-count', root); c.textContent = b.i === COUNT_IN - 1 ? 'GO!' : String(COUNT_IN - 1 - b.i); c.classList.remove('show'); void c.offsetWidth; c.classList.add('show'); }
        }
      });
      while (beats.length && beats[0].shown && beats[0].played && beats.length > 64) beats.shift();
      notes.forEach((n) => {
        if (n.judged) return;
        const start = n.t - n.fall;
        if (t < start) return;
        if (!n.el) {
          n.el = document.createElement('div'); n.el.className = 'bt-note';
          n.el.innerHTML = `<span class="bt-base">${esc(n.verb)}</span><div class="bt-segs">${n.opts.map((x) => `<span>${esc(x.w)}</span>`).join('')}</div>`;
          field.appendChild(n.el);
        }
        const y = (t - start) / n.fall * lineY;
        n.el.style.transform = `translateY(${y - 26}px)`;
        if (t > n.t + GOOD) judge(n, null, t - n.t);
      });
      for (let i = notes.length - 1; i >= 0; i--) if (notes[i].judged && notes[i].t < t - 2) notes.splice(i, 1);
      updatePads();
      if (!endless && S.judged >= total) {
        if (!endAt) endAt = t + 0.9;
        if (t >= endAt) { finish(false); return; }
      }
      raf = requestAnimationFrame(loop);
    }
    function pause() {
      if (!running || done) return;
      running = false; pausedAt = now(); cancelAnimationFrame(raf);
      $('#bt-paused', root).classList.remove('hidden');
    }
    function resume() {
      if (running || done) return;
      const dt = now() - pausedAt;
      beats.forEach((b) => { b.t += dt; }); notes.forEach((n) => { n.t += dt; });
      nextBeatT += dt; if (endAt) endAt += dt;
      $('#bt-paused', root).classList.add('hidden');
      running = true; raf = requestAnimationFrame(loop);
    }
    function onKey(e) {
      if (e.repeat) return;
      const k = String(e.key).toLowerCase();
      if (k === ' ' || k === 'p' || k === 'escape') { e.preventDefault(); if (running) pause(); else resume(); return; }
      if (k in LANE_KEYS) { e.preventDefault(); hit(LANE_KEYS[k]); }
    }
    function onVis() { if (document.hidden) pause(); }
    function cleanup() {
      done = true; running = false; cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVis);
    }
    function finish(failed, quit = false) {
      if (done) return;
      cleanup();
      Save.save();
      const n = endless ? Math.max(1, S.judged) : total;
      const acc = clamp((S.perfect + 0.8 * S.good) / n, 0, 1);
      resolve(Object.assign({}, S, { failed, quit, acc, grade: gradeOf(acc), total: n }));
    }
    $$('.bt-pad', padsEl).forEach((p) => p.addEventListener('pointerdown', (e) => { e.preventDefault(); Sound.init(); hit(+p.dataset.l); }));
    $$('.bt-lane', field).forEach((l, i) => l.addEventListener('pointerdown', (e) => { e.preventDefault(); hit(i); }));
    $('#bt-pause', root).onclick = () => (running ? pause() : resume());
    $('#bt-resume', root).onclick = resume;
    $('#bt-quit', root).onclick = () => finish(true, true);
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVis);
    if (o.onCleanup) o.onCleanup(cleanup);
    hud();
    raf = requestAnimationFrame(loop);
  });
}

/* how-to card shared by the stage and the arcade */
function beatHowTo() {
  return `<div class="bt-how"><div class="bt-demo"><span class="bt-base">go</span><div class="bt-segs"><span>goed</span><span class="ok">went</span><span>gone</span></div></div>
    <p>Verbs fall to the beat. When a verb touches the line, hit the lane with its <b>simple past (V2)</b> form.</p>
    <p class="keys">⌨️ <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> (or <kbd>←</kbd> <kbd>↓</kbd> <kbd>→</kbd>) · 📱 tap the lanes or pads · <kbd>Space</kbd> = pause</p>
    <div class="tr">Kata kerja jatuh mengikuti ketukan. Saat menyentuh garis, tekan jalur yang berisi bentuk lampau (V2) yang benar — bukan V1, V3, atau bentuk yang salah eja.</div></div>`;
}

STAGE.beat = {
  async run(root, next) {
    const m = G.m, relaxed = Save.data.settings.relaxed;
    const count = relaxed ? 12 : 14, bpm = m.twist === 'timed' ? 100 : relaxed ? 76 : 90;
    root.innerHTML = `<div class="card pop-in bt-intro"><div class="ask-k">🥁 Past Tense Beat · ${count} notes · ${bpm} BPM ${relaxed ? '· 🐢 relaxed' : ''}</div>
      <h3>Drop the past tense!</h3>${beatHowTo()}
      <div class="bt-verbs">${m.verbs.map((v) => `<span>${v}</span>`).join('')}</div>
      <div class="row-btns center"><button class="btn primary big" id="bt-go">▶ Start the beat</button></div></div>`;
    await new Promise((r) => { $('#bt-go', root).onclick = r; });
    Sound.init(); Music.stop();
    const box = document.createElement('div'); root.innerHTML = ''; root.appendChild(box);
    const res = await runBeat(box, { verbs: m.verbs, count, bpm, relaxed, onCleanup: (f) => G.cleanup.push(f) });
    if (!G || G.m !== m) return;
    Music.start();
    G.add('grammar', Math.round(res.acc * 6 * 10) / 10, 6);
    G.beat = res;
    res.missed.forEach((x) => G.miss('Past Tense Beat', `Past tense of “${x.verb}”`, `${x.verb} → ${VERBS[x.verb].p}`, x.chosen ? x.why : 'You did not hit it in time.'));
    if (res.maxCombo >= 20) award('combo');
    if (!res.failed && res.miss === 0) award('fc');
    Sound.play(res.acc >= 0.7 ? 'level' : 'sad');
    if (res.acc >= 0.85) UI.confetti(50);
    root.innerHTML = `<div class="card pop-in bt-res">
      <div class="bt-grade g${res.grade}">${res.grade}</div>
      <h3>${res.failed ? '🪫 Battery died!' : res.miss === 0 ? '💯 FULL COMBO!' : 'Round clear!'}</h3>
      <div class="bt-stats"><span><b>${res.score.toLocaleString('en-US')}</b>score</span><span><b>×${res.maxCombo}</b>max combo</span><span><b>${Math.round(res.acc * 100)}%</b>accuracy</span></div>
      <div class="bt-jd"><span class="perf">PERFECT ${res.perfect}</span><span class="good">GOOD ${res.good}</span><span class="miss">MISS ${res.miss + (res.failed ? Math.max(0, res.total - res.judged) : 0)}</span></div>
      ${res.missed.length ? `<h4>Verbs to review</h4><ul class="bt-rev">${res.missed.map((x) => `<li><b>${x.verb} → ${VERBS[x.verb].p}</b> <small>(${esc(VERBS[x.verb].id)})</small>${x.chosen ? `<br><small>You hit “${esc(x.chosen)}”: ${esc(x.why)}</small>` : ''}</li>`).join('')}</ul>` : '<p class="center">Every verb on point. 🔥</p>'}
      ${res.failed ? '<p class="tr" style="display:block">Baterai habis karena terlalu banyak miss. Nilai grammar dihitung dari not yang benar. Coba Relaxed mode di Settings kalau terlalu cepat.</p>' : ''}</div>`;
    await UI.next(root, 'Continue ›');
    next();
  },
};
