'use strict';
/* ============================================================
   STAGE · CAMERA ROLL — (imaginative twist: spot the fake photos)
   → put the photos in chronological order (tap or drag)
   → pick the missing time connectors
   ============================================================ */
STAGE.roll = {
  async run(root, next) {
    const m = G.m;
    root.innerHTML = `<div class="learn card"><h3>🎞️ Camera Roll <span class="glitch-txt" data-t="CORRUPTED">CORRUPTED</span></h3>
      <p>The glitch mixed up your photos. A recount tells events in <b>time order</b>, so use the <b>time connectors</b> in the captions (<i>First, Then, After that, The next day, Finally…</i>) as clues.</p>
      <div class="tr">Glitch mengacak foto-fotomu. Recount menceritakan peristiwa sesuai urutan waktu, jadi gunakan time connector di caption sebagai petunjuk.</div></div>`;
    if (m.decoys && m.decoys.length) await spotFakes(root, m);
    await orderPhotos(root, m);
    await connectorQuiz(root, m);
    await UI.next(root, 'Next stage ›');
    next();
  },
};

/* imaginative twist: find the photos that cannot happen in this story world */
function spotFakes(root, m) {
  return new Promise((resolve) => {
    const cards = shuffle([...m.events.map((e) => ({ e, fake: false })), ...m.decoys.map((e) => ({ e, fake: true }))]);
    const box = document.createElement('div'); box.className = 'card pop-in fakes';
    box.innerHTML = `<div class="ask-k">🌀 Twist · Spot the fakes</div>
      <div class="ask-q">This is an imaginative recount, but it must still make sense in its own world. <b>${m.decoys.length} photos</b> are AI fakes that do not fit the story. Tap them!</div>
      <div class="tr">Ini recount imajinatif, tetapi tetap harus masuk akal di dunianya sendiri. Ketuk ${m.decoys.length} foto palsu yang tidak cocok dengan cerita.</div>
      <div class="pol-grid">${cards.map((c, i) => `<button class="pol-btn" data-i="${i}">${polaroid(c.e, m, i, { stamp: false })}</button>`).join('')}</div><div class="ask-fb"></div>`;
    root.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    let found = 0, wrong = 0;
    $$('.pol-btn', box).forEach((b) => b.onclick = () => {
      const c = cards[+b.dataset.i];
      if (b.disabled) return;
      const fb = $('.ask-fb', box);
      if (c.fake) {
        b.disabled = true; b.classList.add('fake'); found++;
        Sound.play('delete'); G.combo(true);
        fb.innerHTML = UI.fb(2, 'Fake found! ' + c.e.why);
        if (found === m.decoys.length) {
          const got = Math.max(0, m.decoys.length - wrong * 0.5);
          G.add('reading', got, m.decoys.length);
          $$('.pol-btn', box).forEach((x) => { x.disabled = true; });
          fb.innerHTML += `<div class="row-btns"><button class="btn primary nx">Clean the roll ›</button></div>`;
          $('.nx', fb).onclick = () => { box.classList.add('answered'); resolve(); };
        }
      } else {
        wrong++; Sound.play('bad'); UI.shake(b); G.combo(false);
        fb.innerHTML = UI.fb(0, 'This photo fits the story: a cat could really do that. Look for something a cat could NOT do.');
        G.miss('Camera Roll · fakes', 'Spot the photo that does not fit the imaginative recount', m.decoys.map((d) => Rich.plain(d.t)).join(' / '), 'Imaginative recount tetap harus logis di dunia ceritanya.');
      }
    });
  });
}

/* the ordering puzzle: tap a photo to drop it in the next slot, or drag it onto a slot */
function orderPhotos(root, m) {
  return new Promise((resolve) => {
    const n = m.events.length;
    const order = shuffleNew(m.events.map((_, i) => i));
    const slots = new Array(n).fill(null);
    const box = document.createElement('div'); box.className = 'card pop-in roll';
    box.innerHTML = `<div class="ask-k">🎞️ Rebuild the photo dump</div>
      <div class="ask-q">Tap the photos in the order they happened (or drag them onto the timeline).</div>
      <div class="tr">Ketuk foto sesuai urutan kejadian (atau seret ke timeline). Ketuk slot untuk mengembalikan foto.</div>
      <div class="tl">${slots.map((_, i) => `<button class="tl-slot" data-s="${i}"><span class="tl-n">${i + 1}</span></button>`).join('')}</div>
      <div class="pol-grid">${order.map((ei, k) => `<button class="pol-btn" data-e="${ei}">${polaroid(m.events[ei], m, k, { stamp: false })}<span class="pol-badge"></span></button>`).join('')}</div>
      <div class="row-btns"><button class="btn primary" id="rl-chk" disabled>✔ Check the order</button></div><div class="ask-fb"></div>`;
    root.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    let locked = false;
    const render = () => {
      $$('.tl-slot', box).forEach((s, i) => {
        const ei = slots[i];
        s.classList.toggle('full', ei != null);
        s.innerHTML = `<span class="tl-n">${i + 1}</span>` + (ei != null ? `<span class="tl-em">${emojis(m.events[ei].pic)[0]}</span><span class="tl-c">${esc(m.events[ei].c.replace(/,$/, ''))}</span>` : '');
      });
      $$('.pol-btn', box).forEach((b) => {
        const k = slots.indexOf(+b.dataset.e);
        b.classList.toggle('used', k >= 0);
        $('.pol-badge', b).textContent = k >= 0 ? k + 1 : '';
      });
      $('#rl-chk', box).disabled = slots.some((x) => x == null);
    };
    const place = (ei, at) => {
      if (locked) return;
      const cur = slots.indexOf(ei);
      if (cur >= 0) slots[cur] = null;
      if (at == null || slots[at] != null) at = slots.indexOf(null);
      if (at < 0) return;
      slots[at] = ei; Sound.play('shutter'); render();
    };
    $$('.tl-slot', box).forEach((s) => s.onclick = () => { if (locked) return; const i = +s.dataset.s; if (slots[i] != null) { slots[i] = null; Sound.play('swipe'); render(); } });
    $$('.pol-btn', box).forEach((b) => {
      const ei = +b.dataset.e;
      let sx = 0, sy = 0, ghost = null, dragging = false, pid = null;
      b.addEventListener('pointerdown', (e) => { if (locked) return; sx = e.clientX; sy = e.clientY; dragging = false; pid = e.pointerId; });
      b.addEventListener('pointermove', (e) => {
        if (pid !== e.pointerId || locked) return;
        if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 12 && e.pointerType === 'mouse') {
          dragging = true; ghost = document.createElement('div'); ghost.className = 'drag-ghost'; ghost.textContent = emojis(m.events[ei].pic)[0];
          document.body.appendChild(ghost); try { b.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
        }
        if (dragging && ghost) { ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; }
      });
      b.addEventListener('pointerup', (e) => {
        if (pid !== e.pointerId) return; pid = null;
        if (dragging) {
          if (ghost) ghost.remove(); ghost = null; dragging = false;
          const el = document.elementFromPoint(e.clientX, e.clientY);
          const slot = el && el.closest('.tl-slot');
          if (slot && box.contains(slot)) place(ei, +slot.dataset.s);
          b._skipClick = true; setTimeout(() => { b._skipClick = false; }, 50);
        }
      });
      b.addEventListener('pointercancel', () => { pid = null; if (ghost) ghost.remove(); ghost = null; dragging = false; });
      b.onclick = () => {
        if (b._skipClick || locked) return;
        const cur = slots.indexOf(ei);
        if (cur >= 0) { slots[cur] = null; Sound.play('swipe'); render(); } else place(ei, null);
      };
    });
    $('#rl-chk', box).onclick = () => {
      locked = true;
      let right = 0;
      $$('.tl-slot', box).forEach((s, i) => { const ok = slots[i] === i; if (ok) right++; s.classList.add(ok ? 'ok' : 'no'); });
      const got = Math.round(right / n * 4 * 10) / 10;
      G.add('reading', got, 4);
      const all = right === n;
      Sound.play(all ? 'good' : right >= n / 2 ? 'ok' : 'bad');
      G.combo(all);
      if (all) { UI.floatXP(got, null, null); UI.hearts(window.innerWidth / 2, window.innerHeight / 2); } else UI.shake($('.tl', box));
      const chain = m.events.map((e) => e.c.replace(/,$/, '')).join(' → ');
      if (!all) G.miss('Camera Roll · order', 'Put the photos in chronological order', chain, `You placed ${right}/${n} photos correctly. Ikuti time connector dan jamnya.`);
      $('#rl-chk', box).remove();
      $('.ask-fb', box).innerHTML = UI.fb(all ? 2 : right ? 1 : 0, all ? `Perfect order! ${n}/${n}. The time connectors show the sequence.` : `${right}/${n} in the right place. Here is the real order — look at the time connectors:`)
        + `<ol class="story-list">${m.events.map((e) => `<li><span class="pol-stamp in">${esc(e.time)}</span> ${hiText(e.t)}<div class="tr">${esc(e.tr)}</div></li>`).join('')}</ol>`
        + `<div class="lx-legend">${hlLegend(['conn', 'past'])}</div>`
        + `<div class="row-btns"><button class="btn primary nx">Next ›</button></div>`;
      $('.nx', box).onclick = () => { box.classList.add('answered'); $('.nx', box).remove(); resolve(); };
    };
    render();
  });
}

/* the AI erased some connectors: pick the right one */
async function connectorQuiz(root, m) {
  const elig = m.events.map((e, i) => ({ e, i, role: CONNECTORS[e.c] })).filter((x) => x.role);
  const picks = shuffle(elig).slice(0, 2).sort((a, b) => a.i - b.i);
  for (const p of picks) {
    const rest = Rich.plain(p.e.t).slice(p.e.c.length).trim();
    // "Then," could still close a recount, so the last event is tested against opening connectors only
    const wrongRoles = { start: ['middle', 'end'], middle: ['start', 'end'], end: ['start', 'start'] }[p.role];
    const pool = (role) => Object.keys(CONNECTORS).filter((c) => CONNECTORS[c] === role);
    const d1 = pick(pool(wrongRoles[0])), d2 = pick(pool(wrongRoles[1]).filter((c) => c !== d1));
    const pos = p.i === 0 ? 'the FIRST event' : p.i === m.events.length - 1 ? 'the LAST event' : `event ${p.i + 1} of ${m.events.length}`;
    const posId = p.i === 0 ? 'peristiwa pertama' : p.i === m.events.length - 1 ? 'peristiwa terakhir' : `peristiwa ke-${p.i + 1} dari ${m.events.length}`;
    await ask(root, {
      kicker: '⏱️ Connector glitch', skill: 'vocab', where: 'Camera Roll · connectors',
      q: `The AI erased a connector in ${pos}: “____ ${rest}” Which one fits?`,
      tr: 'Pilih time connector yang tepat untuk posisi peristiwa ini.',
      opts: [
        { t: p.e.c, s: 2, why: `“${p.e.c}” ${ROLE_ID[p.role]}.` },
        { t: d1, s: 0, why: `“${d1}” ${ROLE_ID[CONNECTORS[d1]]}, padahal ini ${posId}.` },
        { t: d2, s: 0, why: `“${d2}” ${ROLE_ID[CONNECTORS[d2]]}, padahal ini ${posId}.` },
      ],
    });
  }
  if (picks.length < 2) {
    // memories with specific time expressions: which one comes last / first?
    const n = m.events.length;
    const idx = [0, Math.floor(n / 2), n - 1];
    const askLast = picks.length === 1 || Math.random() < 0.5;
    const ans = askLast ? n - 1 : 0;
    await ask(root, {
      kicker: '⏱️ Time expressions', skill: 'vocab', where: 'Camera Roll · time expressions',
      q: askLast ? 'Which time expression opens the LAST event of this recount?' : 'Which time expression opens the FIRST event of this recount?',
      tr: askLast ? 'Ungkapan waktu mana yang membuka peristiwa TERAKHIR?' : 'Ungkapan waktu mana yang membuka peristiwa PERTAMA?',
      opts: idx.map((i) => ({ t: m.events[i].c.replace(/,$/, ''), s: i === ans ? 2 : 0, why: i === ans ? `Benar: “${m.events[i].c.replace(/,$/, '')}” membuka peristiwa ${askLast ? 'terakhir' : 'pertama'}.` : `“${m.events[i].c.replace(/,$/, '')}” membuka peristiwa ke-${i + 1}, bukan yang ${askLast ? 'terakhir' : 'pertama'}.` })),
    });
  }
}
