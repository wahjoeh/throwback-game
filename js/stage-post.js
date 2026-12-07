'use strict';
/* ============================================================
   STAGE · POST IT — the player TYPES the orientation or the
   reorientation; a rule-based checker highlights the language
   features; then the post goes live and the comments react
   ============================================================ */
STAGE.post = {
  async run(root, next) {
    const m = G.m, P = m.post, isReo = P.kind === 'reo';
    const model = isReo ? m.reo.t : m.ori.t;
    const slot = `<div class="slot-here">${isReo ? '💬 Your REORIENTATION goes here' : '📍 Your ORIENTATION goes here'}</div>`;
    root.innerHTML = `<div class="learn card"><h3>📤 Post it</h3>
      <p>Your photo dump is ready. It only needs one more caption: the <b>${isReo ? 'reorientation' : 'orientation'}</b>. ${isReo ? 'Close the story with a comment, a feeling or a lesson.' : 'Open the story with WHO, WHERE and WHEN.'}</p>
      <div class="tr">${isReo ? 'Tutup cerita dengan komentar, perasaan, atau pelajaran.' : 'Buka cerita dengan SIAPA, DI MANA, dan KAPAN.'} Tulis dalam bahasa Inggris dengan simple past tense.</div></div>
      <div class="dump card">
        <div class="dump-strip">${m.events.map((e, i) => polaroid(e, m, i, { cap: false })).join('')}</div>
        <div class="dump-text">${isReo ? `<p>${hiText(m.ori.t)}</p>` : slot}${m.events.map((e) => `<p>${hiText(e.t)}</p>`).join('')}${isReo ? slot : `<p>${hiText(m.reo.t)}</p>`}</div>
      </div>
      <div class="card compose pop-in">
        <div class="ask-k">✍️ ${isReo ? 'Reorientation' : 'Orientation'} · your caption</div>
        <div class="ask-q">${esc(P.q)}</div><div class="tr">${esc(P.tr)}</div>
        <div class="starters"><small>Starters:</small> ${P.starters.map((s) => `<button class="chip st">${esc(s)}</button>`).join('')}</div>
        <div class="cmp-row">${avatarHtml(myAv(), 'sm')}<textarea rows="3" maxlength="400" spellcheck="true" placeholder="Write a caption in English…"></textarea></div>
        <div class="cmp-live"></div>
        <div class="wb-tools"><span class="wc">0 words</span><button class="chip ex">💡 Show a model <small>(−25%)</small></button></div>
        <div class="model hidden"><b>Model:</b> ${hiText(model)}</div>
        <ul class="checks"></ul>
        <div class="row-btns"><button class="btn primary chk">✔ Check my caption</button><button class="btn good use hidden">📤 Post</button><button class="btn ghost skip">Skip (0 pts)</button></div>
      </div>
      <div class="feed-post"></div>`;
    const box = $('.compose', root), ta = $('textarea', box);
    let last = null, sawModel = false, t0 = 0;
    const live = () => {
      const t = ta.value.trim();
      $('.wc', box).textContent = words(t).length + ' words';
      $('.cmp-live', box).innerHTML = t ? `<div class="live-hl">${hiText(t)}</div><div class="lx-legend">${hlLegend()}</div>` : '';
    };
    ta.addEventListener('input', () => { clearTimeout(t0); t0 = setTimeout(live, 150); $('.use', box).classList.add('hidden'); if (Math.random() < 0.5) Sound.play('key'); });
    $$('.st', box).forEach((b) => b.onclick = () => { const v = ta.value.trim(); ta.value = (v ? v + ' ' : '') + b.textContent + ' '; ta.focus(); live(); });
    $('.ex', box).onclick = () => { $('.model', box).classList.toggle('hidden'); sawModel = true; };
    $('.chk', box).onclick = () => {
      const t = ta.value.trim();
      if (words(t).length < 3) { UI.shake(ta); return; }
      last = checkCaption(t, m);
      $('.checks', box).innerHTML = last.checks.map((c) => `<li class="${c.ok ? 'ok' : 'no'}">${c.ok ? '✅' : '⚠️'} ${esc(c.label)}${c.ok ? '' : `<small>${esc(c.tip)}</small>`}</li>`).join('');
      const good = last.passed === last.total;
      Sound.play(good ? 'good' : 'ok');
      const use = $('.use', box);
      use.classList.remove('hidden');
      use.textContent = good ? '📤 Post' : `📤 Post anyway (${last.passed}/${last.total})`;
    };
    const finish = async (text) => {
      $$('button, textarea', box).forEach((b) => { b.disabled = true; });
      box.classList.add('answered');
      const caption = text || model;
      await postAnimation($('.feed-post', root), m, caption, isReo);
      await UI.next(root, 'See my recap ›');
      next();
    };
    $('.use', box).onclick = () => {
      const pts = Math.round((last.passed / last.total) * 5 * (sawModel ? 0.75 : 1) * 10) / 10;
      G.add('writing', pts, 5);
      G.own = { text: ta.value.trim(), passed: last.passed, total: last.total, kind: P.kind };
      if (last.passed === last.total && !sawModel) award('writer');
      if (last.passed < last.total) G.miss('Post it', P.q, model, 'Your caption missed: ' + last.checks.filter((c) => !c.ok).map((c) => c.label).join('; '));
      UI.floatXP(pts, null, null);
      finish(ta.value.trim());
    };
    $('.skip', box).onclick = () => { G.add('writing', 0, 5); G.miss('Post it', P.q, model, 'You skipped the writing task.'); finish(null); };
  },
};

/* the post goes live: likes count up, comments roll in */
async function postAnimation(el, m, caption, isReo) {
  Sound.play('post');
  const pct = runPct();
  const likes = Math.round(followers() * (0.25 + pct / 140)) + rand(30);
  const fans = shuffle(FANS);
  const gen = GENERIC_COMMENTS[pct >= 85 ? 'high' : pct >= 60 ? 'mid' : 'low'];
  const comments = [...m.comments.slice(0, 2), [fans[0][0], fans[0][1], pick(gen)], m.comments[2], [fans[1][0], fans[1][1], pick(gen)]].filter(Boolean);
  el.innerHTML = `<div class="ig card pop-in">
    <div class="ig-h">${avatarHtml(myAv(), 'sm')}<div><b>@${esc(Save.data.handle)}</b><small>${esc(m.title)} · just now</small></div><span class="ig-dots">•••</span></div>
    <div class="ig-car">${m.events.map((e, i) => polaroid(e, m, i, { cap: false })).join('')}</div>
    <div class="ig-acts"><span class="ig-like">🤍</span> 💬 ↗️ <span class="ig-dots-n">${m.events.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span></div>
    <div class="ig-likes"><b class="lk">0</b> likes</div>
    <div class="ig-cap"><b>@${esc(Save.data.handle)}</b> ${isReo ? '' : esc(caption) + ' '}<span class="more">${isReo ? esc(Rich.plain(m.ori.t)) + ' …' : '…'}</span> ${isReo ? '<br>' + esc(caption) : ''} <span class="hash">${esc(m.hashtag)} #throwback #recount</span></div>
    <div class="ig-cm"></div></div>`;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const heart = $('.ig-like', el), lk = $('.lk', el);
  await wait(500);
  heart.textContent = '❤️'; heart.classList.add('pop');
  const r = heart.getBoundingClientRect(); UI.hearts(r.left + 10, r.top);
  const steps = 24;
  for (let i = 1; i <= steps; i++) { lk.textContent = fmtNum(Math.round(likes * i / steps)); if (i % 4 === 0) Sound.play('like'); await wait(45); }
  const cm = $('.ig-cm', el);
  for (const [u, av, t] of comments) {
    await wait(550);
    cm.insertAdjacentHTML('beforeend', `<div class="cm pop-in">${avatarHtml(av, 'xs')}<div><b>${esc(u)}</b> ${esc(t)}</div><span>♡</span></div>`);
    Sound.play('notif');
  }
  G.likes = likes;
}
