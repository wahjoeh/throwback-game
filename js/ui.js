'use strict';
/* ============================================================
   UI: screens, modal, toasts, banners, confetti, polaroids,
       vocabulary pop-ups, XP / ranks / badges, the reusable
       multiple-choice card
   ============================================================ */
let G = null; // the current memory run

const UI = {
  show(id) {
    $$('.screen').forEach((s) => s.classList.toggle('active', s.id === 'screen-' + id));
    const s = $('#screen-' + id); if (s) s.scrollTop = 0;
  },
  modal(html, { cls = '', close = true, onClose = null } = {}) {
    const m = $('#modal'), card = $('.modal-card', m);
    card.className = 'modal-card ' + cls;
    card.innerHTML = (close ? '<button class="m-x" title="Close">✕</button>' : '') + html;
    m.classList.remove('hidden');
    m._onClose = onClose; m._closable = close;
    const x = $('.m-x', card); if (x) x.onclick = () => UI.close();
    card.scrollTop = 0;
    return card;
  },
  close() {
    const m = $('#modal'); if (m.classList.contains('hidden')) return;
    m.classList.add('hidden'); Voice.stop();
    const f = m._onClose; m._onClose = null; if (f) f();
  },
  toast(html, type = '') {
    const t = document.createElement('div'); t.className = 'toast ' + type;
    t.innerHTML = `<span class="tt-app">📸 throwback · now</span><div>${html}</div>`;
    $('#toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 2700); setTimeout(() => t.remove(), 3200);
  },
  en(text, tr, cls = '') {
    return `<div class="en ${cls}">${Rich.html(text)}</div>` + (tr ? `<div class="tr">${esc(tr)}</div>` : '');
  },
  say(text, g = 'f') { return `<button class="say" data-say="${esc(Rich.plain(text))}" data-g="${g}" title="Listen">🔊</button>`; },
  floatXP(n, x, y, label = 'pts') {
    const f = document.createElement('div'); f.className = 'float-xp'; f.textContent = (n > 0 ? '+' : '') + n + ' ' + label;
    if (n <= 0) f.classList.add('neg');
    f.style.left = (x == null ? window.innerWidth / 2 : x) + 'px'; f.style.top = (y == null ? window.innerHeight / 2 : y) + 'px';
    document.body.appendChild(f); setTimeout(() => f.remove(), 1300);
  },
  setTr(on) {
    Save.data.settings.tr = on; Save.save();
    document.body.classList.toggle('show-tr', on);
    $$('.tr-btn').forEach((b) => b.classList.toggle('on', on));
  },
  banner(kicker, title, sub = '') {
    const old = $('.fx-banner'); if (old) old.remove();
    const b = document.createElement('div'); b.className = 'fx-banner';
    b.innerHTML = `<div class="fxb-card"><small>${esc(kicker)}</small><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</div>`;
    $('#phone').appendChild(b);
    Sound.play('stage');
    setTimeout(() => b.remove(), 1900);
  },
  confetti(n = 90) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti';
    const cols = ['#ff3d8b', '#8b5cf6', '#22d3ee', '#a3e635', '#fbbf24', '#ffffff'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%'; p.style.background = pick(cols);
      p.style.animationDelay = Math.random() * 0.6 + 's'; p.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
      p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); p.style.setProperty('--x', (Math.random() * 160 - 80) + 'px');
      box.appendChild(p);
    }
    $('#phone').appendChild(box); setTimeout(() => box.remove(), 4200);
  },
  hearts(x, y, n = 6) {
    for (let i = 0; i < n; i++) {
      const h = document.createElement('div'); h.className = 'heart-fly'; h.textContent = pick(['❤️', '💖', '💜', '🩵']);
      h.style.left = (x + rand(40) - 20) + 'px'; h.style.top = y + 'px';
      h.style.setProperty('--x', (rand(120) - 60) + 'px'); h.style.animationDelay = i * 0.06 + 's';
      document.body.appendChild(h); setTimeout(() => h.remove(), 1600);
    }
  },
  shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 500); },
  fb(s, text) {
    const cls = s === 2 ? 'fb good' : s === 1 ? 'fb part' : 'fb bad';
    const icon = s === 2 ? '✅' : s === 1 ? '🟡' : '❌';
    return `<div class="${cls}"><span>${icon}</span><div>${esc(Rich.plain(text))}</div></div>`;
  },
  next(root, label = 'Next ›') {
    return new Promise((resolve) => {
      const b = document.createElement('div'); b.className = 'row-btns center stage-end';
      b.innerHTML = `<button class="btn primary big">${label}</button>`;
      root.appendChild(b); b.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      $('button', b).onclick = () => { b.remove(); resolve(); };
    });
  },
};

/* ---------- polaroids ---------- */
function emojis(s) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) return Array.from(new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(s), (x) => x.segment).filter((x) => x.trim());
  return [s];
}
function polaroid(e, m, i = 0, { cap = true, stamp = true, cls = '' } = {}) {
  const em = emojis(e.pic || '📷');
  const hue = (i * 37) % 360;
  return `<div class="pol ${cls}" style="--c1:${m.color};--c2:${m.color2};--h:${hue}deg">
    <div class="pol-img"><span class="pol-bg"></span>${em.map((x, k) => `<span class="pe pe${k}">${x}</span>`).join('')}${stamp ? `<span class="pol-stamp">${esc(e.time || '')}</span>` : ''}</div>
    ${cap ? `<div class="pol-cap">${Rich.html(e.t)}</div>` : ''}</div>`;
}

/* ---------- reusable multiple-choice card ----------
   opts: [{ t (plain text) | html, s: 0|1|2, why }] — resolves { s, opt } after Next */
function ask(root, { kicker = '', q, tr = '', opts, skill, max = 2, where = '', shuffleOpts = true, cls = '', after = null, nextLabel = 'Next ›', mult = 1 }) {
  return new Promise((resolve) => {
    const list = shuffleOpts ? shuffle(opts) : opts.slice();
    const box = document.createElement('div');
    box.className = 'ask card pop-in ' + cls;
    box.innerHTML = `${kicker ? `<div class="ask-k">${kicker}</div>` : ''}<div class="ask-q">${Rich.html(q)}</div>${tr ? `<div class="tr">${esc(tr)}</div>` : ''}
      <div class="ask-opts">${list.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-l">${'ABCDE'[i]}</span><span class="opt-t">${o.html || Rich.html(o.t)}</span></button>`).join('')}</div>
      <div class="ask-fb"></div>`;
    root.appendChild(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    $$('.opt', box).forEach((b) => b.onclick = () => {
      if (box.dataset.done) return; box.dataset.done = 1;
      const o = list[+b.dataset.i];
      const best = list.find((x) => x.s === 2);
      $$('.opt', box).forEach((x) => { x.disabled = true; if (list[+x.dataset.i].s === 2) x.classList.add('right'); });
      b.classList.add(o.s === 2 ? 'right' : o.s === 1 ? 'part' : 'wrong', 'picked');
      const got = Math.round((o.s / 2) * max * mult * 10) / 10;
      if (skill && G) G.add(skill, got, max);
      Sound.play(o.s === 2 ? 'good' : o.s === 1 ? 'ok' : 'bad');
      if (o.s === 2) { const r = b.getBoundingClientRect(); UI.floatXP(got, r.right - 40, r.top); G && G.combo(true); } else { UI.shake(box); G && G.combo(false); }
      if (o.s < 2 && where && G) G.miss(where, q, best ? (best.t || '') : '', (o.why || ''));
      let html = UI.fb(o.s, o.why || (o.s === 2 ? 'Correct!' : ''));
      if (o.s < 2 && best && best.why) html += `<div class="fb-best"><b>Best answer:</b> ${best.html || Rich.html(best.t)}<br><small>${esc(best.why)}</small></div>`;
      const fbBox = $('.ask-fb', box);
      fbBox.innerHTML = html + (after ? `<div class="ask-after">${after(o)}</div>` : '') + `<div class="row-btns"><button class="btn primary nx">${nextLabel}</button></div>`;
      $('.nx', fbBox).onclick = () => { $('.nx', fbBox).remove(); box.classList.add('answered'); resolve({ s: o.s, opt: o }); };
      fbBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}

/* ---------- XP, ranks, badges ---------- */
function rankOf(xp) { let r = RANKS[0], i = 0; RANKS.forEach((x, k) => { if (xp >= x[0]) { r = x; i = k; } }); return { name: r[1], icon: r[2], idx: i, next: RANKS[i + 1] ? RANKS[i + 1][0] : null, from: r[0] }; }
function addXP(n) {
  const before = rankOf(Save.data.xp).idx;
  Save.data.xp += n; Save.save();
  const now = rankOf(Save.data.xp);
  if (now.idx > before) setTimeout(() => { UI.toast(`${now.icon} Level up! You are now a <b>${now.name}</b>.`, 'gold'); Sound.play('level'); }, 900);
}
function award(id) {
  if (Save.data.badges[id] || !BADGES[id]) return false;
  Save.data.badges[id] = Date.now(); Save.save();
  const b = BADGES[id];
  setTimeout(() => { UI.toast(`<span class="tb-ic">${b.icon}</span> Badge unlocked: <b>${b.name}</b>`, 'gold'); Sound.play('fanfare'); }, 600);
  return true;
}
const followers = () => 120 + Save.data.xp * 3 + Object.keys(Save.data.stars).length * 57;

/* ---------- global click handlers ---------- */
document.addEventListener('click', (e) => {
  Sound.init();
  const say = e.target.closest('[data-say]');
  if (say) { e.stopPropagation(); Voice.say(say.dataset.say, { gender: say.dataset.g || 'f' }); return; }
  const vw = e.target.closest('[data-vw]');
  if (vw && !vw.closest('.no-vw')) { e.stopPropagation(); showWord(vw.dataset.vw, vw); return; }
  if (!e.target.closest('#vw-pop')) $('#vw-pop').classList.add('hidden');
  if (e.target.id === 'modal' && $('#modal')._closable) UI.close();
  if (e.target.closest('button') && !e.target.closest('.bt-pad')) Sound.play('click');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (!$('#modal').classList.contains('hidden') && $('#modal')._closable) UI.close(); $('#vw-pop').classList.add('hidden'); }
});

function showWord(key, el) {
  const v = Rich.vocabFor(key); if (!v) return;
  const pop = $('#vw-pop');
  const isNew = !Save.data.words[key];
  if (isNew) {
    Save.data.words[key] = 1; Save.save();
    $$(`[data-vw="${CSS.escape(key)}"]`).forEach((x) => x.classList.add('seen'));
    if (Object.keys(Save.data.words).length >= 25) award('words');
  }
  pop.innerHTML = `<div class="vw-h"><b>${esc(key)}</b> ${UI.say(key)} ${isNew ? '<span class="vw-new">+ Word Bank</span>' : ''}</div>
    <div class="vw-d">${esc(v.d)}</div><div class="vw-id">🇮🇩 ${esc(v.id)}</div><div class="vw-ex">“${esc(v.ex)}”</div>`;
  pop.classList.remove('hidden');
  const ph = $('#phone').getBoundingClientRect();
  const r = el.getBoundingClientRect(), pw = Math.min(280, ph.width - 20);
  pop.style.width = pw + 'px';
  pop.style.left = clamp(r.left - ph.left + r.width / 2 - pw / 2, 10, ph.width - pw - 10) + 'px';
  const below = r.bottom - ph.top + 8, h = pop.offsetHeight;
  pop.style.top = (below + h > ph.height - 10 ? Math.max(10, r.top - ph.top - h - 8) : below) + 'px';
  if (isNew) Sound.play('pop');
}
