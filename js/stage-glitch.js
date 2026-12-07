'use strict';
/* ============================================================
   STAGE · GLITCH FIX — the auto-caption AI glitched:
   tap & fix tense / connector errors, delete the irrelevant
   sentence, find the event in the wrong place
   ============================================================ */
STAGE.glitch = {
  async run(root, next) {
    const m = G.m;
    root.innerHTML = `<div class="learn card glitchy"><h3>🛠️ Glitch Fix <span class="glitch-txt" data-t="AUTO-CAPTION v0.9">AUTO-CAPTION v0.9</span></h3>
      <p>The auto-caption AI broke your recount: <b>tense slips</b> (present or future in a past story), <b>wrong connectors</b>, an <b>event in the wrong place</b>, and an <b>irrelevant sentence</b>. Debug it!</p>
      <div class="tr">AI auto-caption merusak recount-mu: tense yang salah, connector yang salah, peristiwa di posisi yang salah, dan kalimat yang tidak relevan. Perbaiki!</div></div>`;
    const g = m.glitch;
    const items = [{ k: 'word', g: g[0] }, { k: 'irr' }, { k: 'word', g: g[1] }, { k: 'swap' }, ...g.slice(2).map((x) => ({ k: 'word', g: x }))];
    let clean = true;
    for (let i = 0; i < items.length; i++) {
      const it = items[i], head = `🛠️ Glitch ${i + 1}/${items.length}`;
      const ok = it.k === 'word' ? await fixWord(root, m, it.g, head) : it.k === 'irr' ? await findIrrelevant(root, m, head) : await findSwap(root, m, head);
      if (!ok) clean = false;
    }
    if (clean) award('glitch');
    await UI.next(root, 'Next stage ›');
    next();
  },
};

/* tap the wrong word(s), then choose the fix */
function fixWord(root, m, g, head) {
  return new Promise((resolve) => {
    const tokens = words(g.t), span = findSpan(tokens, g.bad);
    const inBad = (i) => i >= span[0] && i < span[1];
    const box = document.createElement('div'); box.className = 'card pop-in gfix';
    box.innerHTML = `<div class="ask-k">${head} · Tense & connectors</div>
      <div class="ask-q">Tap the glitched word(s) in this caption.</div><div class="tr">Ketuk kata yang salah (glitch) di caption ini.</div>
      <div class="g-sent no-vw">${tokens.map((t, i) => `<button class="tok" data-i="${i}">${esc(t)}</button>`).join(' ')}</div>
      <div class="g-opts"></div><div class="ask-fb"></div>`;
    root.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    Sound.play('glitch');
    let stage = 0, score = 0;
    const markBad = (cls) => { for (let i = span[0]; i < span[1]; i++) $(`.tok[data-i="${i}"]`, box).classList.add(cls); };
    $$('.tok', box).forEach((b) => b.onclick = () => {
      if (stage) return; stage = 1;
      $$('.tok', box).forEach((x) => { x.disabled = true; });
      const ok = inBad(+b.dataset.i);
      if (ok) { score++; Sound.play('pop'); markBad('bug'); G.combo(true); }
      else { Sound.play('bad'); b.classList.add('no'); UI.shake(b); markBad('bug'); G.combo(false); }
      $('.g-opts', box).innerHTML = `<div class="g-lbl">${ok ? '🐞 Bug found! ' : `🐞 The bug was “${esc(g.bad)}”. `}Replace it with:</div>${shuffle(g.opts).map((o) => `<button class="chip g-o">${esc(o)}</button>`).join('')}`;
      $$('.g-o', box).forEach((c) => c.onclick = () => {
        if (stage > 1) return; stage = 2;
        const right = c.textContent === g.fix;
        if (right) { score++; Sound.play('fix'); c.classList.add('right'); G.combo(true); } else { Sound.play('bad'); c.classList.add('wrong'); UI.shake(c); G.combo(false); }
        $$('.g-o', box).forEach((x) => { x.disabled = true; if (x.textContent === g.fix) x.classList.add('right'); });
        // rewrite the sentence with the fix (keep trailing punctuation of the bad phrase)
        const last = tokens[span[1] - 1], punct = (last.match(/[^A-Za-z0-9’']+$/) || [''])[0];
        const before = tokens.slice(0, span[0]).join(' '), after = tokens.slice(span[1]).join(' ');
        $('.g-sent', box).innerHTML = (before ? hiText(before) + ' ' : '') + `<span class="fixed">${esc(g.fix + (g.fix.endsWith(punct) ? '' : punct))}</span>` + (after ? ' ' + hiText(after) : '');
        $('.g-sent', box).classList.add('clean');
        G.add('grammar', score, 2);
        if (score < 2) G.miss('Glitch Fix', g.t, `${g.bad} → ${g.fix}`, g.why);
        $('.ask-fb', box).innerHTML = UI.fb(score === 2 ? 2 : score ? 1 : 0, g.why) + '<div class="row-btns"><button class="btn primary nx">Next ›</button></div>';
        $('.nx', box).onclick = () => { $('.nx', box).remove(); box.classList.add('answered'); resolve(score === 2); };
        if (score === 2) { const r = box.getBoundingClientRect(); UI.floatXP(2, r.right - 60, r.top + 30); }
      });
    });
  });
}

/* story list helper */
function storyRows(m, evOrder, extra) {
  const rows = [{ k: 'ori', t: m.ori.t }];
  evOrder.forEach((ei) => { rows.push({ k: 'ev', t: m.events[ei].t, ei }); if (extra && extra.after === ei) rows.push({ k: 'irr', t: extra.t }); });
  rows.push({ k: 'reo', t: m.reo.t });
  return rows;
}

function findIrrelevant(root, m, head) {
  return new Promise((resolve) => {
    const rows = storyRows(m, m.events.map((_, i) => i), { after: m.irr.at, t: m.irr.t });
    const box = document.createElement('div'); box.className = 'card pop-in gpick';
    box.innerHTML = `<div class="ask-k">${head} · Irrelevant sentence</div>
      <div class="ask-q">The AI added a sentence that does <b>not</b> belong to this recount. Tap it to delete it.</div>
      <div class="tr">AI menambahkan satu kalimat yang tidak relevan dengan recount ini. Ketuk untuk menghapusnya.</div>
      <div class="g-list no-vw">${rows.map((r, i) => `<button class="g-row" data-i="${i}">${esc(Rich.plain(r.t))}</button>`).join('')}</div><div class="ask-fb"></div>`;
    root.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    let done = false;
    $$('.g-row', box).forEach((b) => b.onclick = () => {
      if (done) return; done = true;
      const r = rows[+b.dataset.i], ok = r.k === 'irr';
      const target = $$('.g-row', box).find((x) => rows[+x.dataset.i].k === 'irr');
      G.add('reading', ok ? 2 : 0, 2); G.combo(ok);
      if (ok) Sound.play('delete'); else { Sound.play('bad'); UI.shake(b); b.classList.add('no'); G.miss('Glitch Fix · irrelevant', 'Delete the sentence that does not belong', m.irr.t, m.irr.why); }
      target.classList.add('deleted');
      $$('.g-row', box).forEach((x) => { x.disabled = true; });
      $('.ask-fb', box).innerHTML = UI.fb(ok ? 2 : 0, (ok ? 'Deleted! ' : 'That sentence belongs to the story. ') + m.irr.why) + '<div class="row-btns"><button class="btn primary nx">Next ›</button></div>';
      $('.nx', box).onclick = () => { $('.nx', box).remove(); box.classList.add('answered'); resolve(ok); };
    });
  });
}

function findSwap(root, m, head) {
  return new Promise((resolve) => {
    const ord = m.events.map((_, i) => i).filter((i) => i !== m.swap.from);
    ord.splice(m.swap.to, 0, m.swap.from);
    const rows = storyRows(m, ord);
    const box = document.createElement('div'); box.className = 'card pop-in gpick';
    box.innerHTML = `<div class="ask-k">${head} · Wrong order</div>
      <div class="ask-q">One event is in the wrong place. Tap the event that breaks the time order.</div>
      <div class="tr">Satu peristiwa berada di posisi yang salah. Ketuk peristiwa yang merusak urutan waktu.</div>
      <div class="g-list no-vw">${rows.map((r, i) => `<button class="g-row ${r.k}" data-i="${i}">${hiText(r.t)}</button>`).join('')}</div><div class="ask-fb"></div>`;
    root.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    let done = false;
    $$('.g-row', box).forEach((b) => b.onclick = () => {
      if (done) return; done = true;
      const r = rows[+b.dataset.i], ok = r.ei === m.swap.from;
      G.add('reading', ok ? 2 : 0, 2); G.combo(ok);
      if (ok) Sound.play('fix'); else { Sound.play('bad'); UI.shake(b); b.classList.add('no'); G.miss('Glitch Fix · order', 'Find the event in the wrong place', Rich.plain(m.events[m.swap.from].t), m.swap.why); }
      $$('.g-row', box).forEach((x) => { x.disabled = true; if (rows[+x.dataset.i].ei === m.swap.from) x.classList.add('moving'); });
      setTimeout(() => {
        const list = $('.g-list', box);
        list.innerHTML = storyRows(m, m.events.map((_, i) => i)).map((x) => `<div class="g-row ${x.k} ${x.ei === m.swap.from ? 'landed' : ''}">${hiText(x.t)}</div>`).join('');
      }, 650);
      $('.ask-fb', box).innerHTML = UI.fb(ok ? 2 : 0, (ok ? 'Moved back into place! ' : 'Not that one. ') + m.swap.why) + '<div class="row-btns"><button class="btn primary nx">Next ›</button></div>';
      $('.nx', box).onclick = () => { $('.nx', box).remove(); box.classList.add('answered'); resolve(ok); };
    });
  });
}
