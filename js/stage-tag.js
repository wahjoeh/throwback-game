'use strict';
/* ============================================================
   STAGE · TAG IT — label caption cards Orientation / Event /
   Reorientation, tap WHO / WHERE / WHEN in the orientation,
   and a quick vocabulary check
   ============================================================ */
const TAGS = {
  ori: { name: 'Orientation', icon: '📍', why: 'Ini ORIENTATION: memperkenalkan siapa (who), di mana (where), dan kapan (when).' },
  ev: { name: 'Event', icon: '🎬', why: 'Ini EVENT: satu kejadian dalam urutan cerita (biasanya diawali time connector dan berisi aksi).' },
  reo: { name: 'Reorientation', icon: '💬', why: 'Ini REORIENTATION: komentar, perasaan, atau pelajaran di akhir — bukan kejadian baru.' },
};
STAGE.tag = {
  async run(root, next) {
    const m = G.m;
    root.innerHTML = `<div class="learn card"><h3>🏷️ Tag it</h3>
      <p>Every recount has three parts: <span class="tag tag-o">Orientation</span> (who, where, when) → <span class="tag tag-e">Events</span> (in time order) → <span class="tag tag-r">Reorientation</span> (a closing comment or feeling).</p>
      <div class="tr">Setiap recount punya tiga bagian: Orientation (siapa, di mana, kapan) → Events (urut waktu) → Reorientation (komentar/perasaan penutup).</div></div>`;
    await tagDeck(root, m);
    await wwwTap(root, m);
    await vocabCheck(root, m);
    await UI.next(root, 'Next stage ›');
    next();
  },
};

function tagDeck(root, m) {
  return new Promise((resolve) => {
    const evs = shuffle(m.events).slice(0, 2);
    const deck = shuffle([{ t: m.ori.t, tr: m.ori.tr, k: 'ori' }, ...evs.map((e) => ({ t: e.t, tr: e.tr, k: 'ev' })), { t: m.reo.t, tr: m.reo.tr, k: 'reo' }]);
    const box = document.createElement('div'); box.className = 'card pop-in deck';
    box.innerHTML = `<div class="ask-k">🏷️ Tag the captions <span class="deck-n">1/${deck.length}</span></div>
      <div class="deck-stage"></div>
      <div class="deck-btns">${Object.entries(TAGS).map(([k, t]) => `<button class="btn tagbtn tag-${k}" data-k="${k}">${t.icon} ${t.name}</button>`).join('')}</div>
      <div class="ask-fb"></div>`;
    root.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    let i = 0, busy = false, right = 0;
    const show = () => {
      $('.deck-n', box).textContent = `${i + 1}/${deck.length}`;
      $('.deck-stage', box).innerHTML = `<div class="tag-card pop-in"><div class="tc-u">${avatarHtml(myAv(), 'sm')}<b>@${esc(Save.data.handle)}</b><small>${esc(m.hashtag)}</small></div><div class="tc-t">${Rich.html(deck[i].t)}</div><div class="tr">${esc(deck[i].tr)}</div>${deck.length - i > 1 ? '<div class="tc-stack"></div>' : ''}</div>`;
      $('.ask-fb', box).innerHTML = '';
    };
    const advance = () => {
      i++; busy = false;
      if (i >= deck.length) {
        G.add('reading', right, deck.length);
        $('.deck-stage', box).innerHTML = `<div class="deck-done">🏷️ ${right}/${deck.length} tagged correctly</div>`;
        $('.deck-btns', box).remove(); $('.ask-fb', box).innerHTML = '';
        box.classList.add('answered'); resolve();
      } else show();
    };
    $$('.tagbtn', box).forEach((b) => b.onclick = () => {
      if (busy) return; busy = true;
      const c = deck[i], ok = b.dataset.k === c.k;
      const card = $('.tag-card', box);
      card.classList.add(ok ? 'fly-' + b.dataset.k : 'nope');
      G.combo(ok);
      if (ok) {
        right++; Sound.play('swipe'); setTimeout(() => Sound.play('good'), 80);
        $('.ask-fb', box).innerHTML = UI.fb(2, TAGS[c.k].name + ' ✓');
        setTimeout(advance, 700);
      } else {
        Sound.play('bad'); UI.shake(card);
        G.miss('Tag it', Rich.plain(c.t), TAGS[c.k].name, `You tagged it as ${TAGS[b.dataset.k].name}. ${TAGS[c.k].why}`);
        $('.ask-fb', box).innerHTML = UI.fb(0, `It is the ${TAGS[c.k].name.toUpperCase()}. ${TAGS[c.k].why}`) + '<div class="row-btns"><button class="btn primary nx">Next card ›</button></div>';
        $('.nx', box).onclick = advance;
      }
    });
    show();
  });
}

/* tap a word in the orientation that answers WHO / WHERE / WHEN */
function wwwTap(root, m) {
  return new Promise((resolve) => {
    const tokens = words(Rich.plain(m.ori.t));
    const spans = {
      who: m.ori.who.map((p) => findSpan(tokens, p)).filter(Boolean),
      where: [findSpan(tokens, m.ori.where)].filter(Boolean),
      when: [findSpan(tokens, m.ori.when)].filter(Boolean),
    };
    const inSpan = (k, i) => spans[k].some(([a, b]) => i >= a && i < b);
    const LABEL = {
      who: { q: m.kind === 'factual' ? 'WHO or WHAT is the story about?' : 'WHO took part?', id: 'SIAPA/APA pelakunya', why: 'WHO = partisipan/pelaku dalam cerita' },
      where: { q: 'WHERE did it happen?', id: 'DI MANA terjadinya', why: 'WHERE = tempat kejadian, biasanya at/in/to + tempat' },
      when: { q: 'WHEN did it happen?', id: 'KAPAN terjadinya', why: 'WHEN = waktu kejadian: hari, tanggal, tahun, last week…' },
    };
    const box = document.createElement('div'); box.className = 'card pop-in www';
    box.innerHTML = `<div class="ask-k">📍 Orientation scan</div>
      <div class="ask-q www-q"></div><div class="tr www-tr"></div>
      <div class="www-sent no-vw">${tokens.map((t, i) => `<button class="tok" data-i="${i}">${esc(t)}</button>`).join(' ')}</div>
      <div class="www-legend"><span class="w-who">WHO</span><span class="w-where">WHERE</span><span class="w-when">WHEN</span></div>
      <div class="ask-fb"></div>`;
    root.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const order = ['who', 'where', 'when'];
    let step = 0, busy = false;
    const paint = (k) => spans[k].forEach(([a, b]) => { for (let i = a; i < b; i++) $(`.tok[data-i="${i}"]`, box).classList.add('w-' + k); });
    const ask1 = () => {
      const k = order[step];
      $('.www-q', box).innerHTML = `Tap a word that tells <b class="w-${k}">${k.toUpperCase()}</b>: ${esc(LABEL[k].q)}`;
      $('.www-tr', box).textContent = `Ketuk satu kata yang menunjukkan ${LABEL[k].id}.`;
      busy = false;
    };
    $$('.tok', box).forEach((b) => b.onclick = () => {
      if (busy || step >= order.length) return;
      busy = true;
      const k = order[step], i = +b.dataset.i, ok = inSpan(k, i);
      G.add('reading', ok ? 1 : 0, 1); G.combo(ok);
      paint(k);
      const shown = [m.ori.who.join(' / '), m.ori.where, m.ori.when][step];
      if (ok) { Sound.play('good'); b.classList.add('pop'); $('.ask-fb', box).innerHTML = UI.fb(2, `${k.toUpperCase()}: “${shown}”`); }
      else {
        Sound.play('bad'); UI.shake(b);
        G.miss('Tag it · orientation', `Tap the ${k.toUpperCase()} in the orientation`, shown, `${LABEL[k].why}. Kamu mengetuk “${tokens[i]}”.`);
        $('.ask-fb', box).innerHTML = UI.fb(0, `Not quite. ${LABEL[k].why}: “${shown}”.`);
      }
      step++;
      setTimeout(() => {
        if (step < order.length) ask1();
        else {
          $('.www-q', box).innerHTML = 'Orientation complete: <b class="w-who">who</b> + <b class="w-where">where</b> + <b class="w-when">when</b> ✔';
          $('.www-tr', box).textContent = 'Orientation lengkap menjawab siapa, di mana, dan kapan.';
          box.classList.add('answered'); resolve();
        }
      }, ok ? 800 : 1700);
    });
    ask1();
  });
}

async function vocabCheck(root, m) {
  const keys = Object.keys(m.vocab);
  if (!keys.length) return;
  const k = pick(keys), v = m.vocab[k];
  const others = shuffle(MEMORIES.filter((x) => x !== m).flatMap((x) => Object.values(x.vocab).map((y) => y.id))).filter((id) => id !== v.id);
  const wrong = [...new Set(others)].slice(0, 2);
  await ask(root, {
    kicker: '🔤 Word check', skill: 'vocab', where: 'Tag it · vocabulary',
    q: `In this memory, what does “${k}” mean?\n“${v.ex}”`, tr: `Apa arti kata “${k}” dalam memori ini?`,
    opts: [{ t: v.id, s: 2, why: `“${k}” = ${v.id}. ${v.d}` }, ...wrong.map((w) => ({ t: w, s: 0, why: `Bukan. “${k}” artinya ${v.id} (${v.d})` }))],
  });
  if (!Save.data.words[k]) { Save.data.words[k] = 1; Save.save(); }
}
