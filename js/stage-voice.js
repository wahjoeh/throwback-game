'use strict';
/* ============================================================
   STAGE · VOICE NOTE — a friend's voice note (text-to-speech)
   about the same day: listening questions + spot the detail
   they remembered differently
   ============================================================ */
STAGE.voice = {
  async run(root, next) {
    const m = G.m, v = m.voice;
    const canTalk = Voice.ok;
    const secs = Math.round(words(v.t).length / 2.6);
    let transcript = !canTalk, plays = 0, playing = false;
    const bars = Array.from({ length: 34 }, () => 20 + rand(80));
    root.innerHTML = `<div class="learn card"><h3>🎙️ Voice Note</h3>
      <p><b>${esc(v.from)}</b> sent you a voice note about the same day. Listen, answer the questions, and find what ${esc(v.from)} remembered <b>differently</b> from your post.</p>
      <div class="tr">${esc(v.from)} mengirim voice note tentang hari yang sama. Dengarkan, jawab pertanyaan, dan temukan detail yang diingat berbeda dari postinganmu.</div></div>
      <div class="chat card pop-in">
        <div class="chat-h">${avatarHtml(v.av, 'sm')}<div><b>${esc(v.from)}</b><small>online</small></div></div>
        <div class="vn ${canTalk ? '' : 'off'}">
          <button class="vn-play" title="Play">▶</button>
          <div class="vn-wave">${bars.map((h) => `<i style="--h:${h}%"></i>`).join('')}</div>
          <span class="vn-t">0:${String(secs).padStart(2, '0')}</span>
        </div>
        <div class="vn-tools"><button class="chip vn-speed">1×</button><button class="chip vn-tx">📝 Transcript ${canTalk ? '<small>(−25% pts)</small>' : ''}</button><span class="vn-plays"></span></div>
        ${canTalk ? '' : '<div class="fb part"><span>🔇</span><div>Voice is off or not supported on this device, so the transcript is shown instead. Nyalakan Voices di Settings untuk latihan menyimak.</div></div>'}
        <div class="vn-text ${transcript ? '' : 'hidden'}">${UI.en(v.t, v.tr)}</div>
      </div>
      <div class="vn-qs"></div>`;
    let rate = 0.95;
    const waveEl = $('.vn-wave', root), playBtn = $('.vn-play', root);
    const stopAnim = () => { playing = false; waveEl.classList.remove('on'); playBtn.textContent = '▶'; };
    const start = () => { if (!startQs.done) startQs(); };
    playBtn.onclick = () => {
      Sound.init();
      if (!canTalk) { Sound.play('bad'); start(); return; }
      if (playing) { Voice.stop(); stopAnim(); return; }
      playing = true; plays++; waveEl.classList.add('on'); playBtn.textContent = '❚❚';
      $('.vn-plays', root).textContent = `played ${plays}×`;
      Music.stop();
      Voice.say(v.t, { gender: v.g, rate, onend: () => { stopAnim(); Music.start(); } });
      start();
    };
    $('.vn-speed', root).onclick = (e) => { rate = rate > 0.9 ? 0.75 : 0.95; e.target.textContent = rate > 0.9 ? '1×' : '0.8×'; };
    $('.vn-tx', root).onclick = () => { transcript = true; $('.vn-text', root).classList.remove('hidden'); $('.vn-tx', root).disabled = true; start(); };
    G.cleanup.push(() => Voice.stop());
    const qs = $('.vn-qs', root);
    let right = 0;
    const startQs = async () => {
      startQs.done = true;
      for (const q of v.qs) {
        const r = await ask(qs, {
          kicker: q.diff ? '🔍 Spot the difference' : '🎧 Listening', skill: 'listening', max: 2, mult: transcript && canTalk ? 0.75 : 1,
          where: 'Voice Note', q: q.q, tr: q.tr,
          opts: q.opts.map((o) => ({ t: o, s: o === q.a ? 2 : 0, why: o === q.a ? q.why : `Bukan. ${q.why}` })),
        });
        if (r.s === 2) right++;
      }
      if (right === v.qs.length) award('ears');
      if (!transcript) { $('.vn-text', root).classList.remove('hidden'); $('.vn-tx', root).disabled = true; }
      Voice.stop();
      await UI.next(qs, 'Next stage ›');
      next();
    };
    startQs.done = false;
    if (!canTalk) startQs();
  },
};
