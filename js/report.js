'use strict';
/* ============================================================
   REPORT — "memory restored": stars, XP, skill bars, the full
   recount with labelled structure, and the mistakes list
   ============================================================ */
function recountParts() {
  const m = G.m, own = G.own;
  return {
    ori: own && own.kind === 'ori' ? own.text : Rich.plain(m.ori.t), oriOwn: !!(own && own.kind === 'ori'),
    events: m.events.map((e) => Rich.plain(e.t)),
    reo: own && own.kind === 'reo' ? own.text : Rich.plain(m.reo.t), reoOwn: !!(own && own.kind === 'reo'),
  };
}
function recountPlain() {
  const p = recountParts();
  return [G.m.title.toUpperCase(), '', p.ori, '', ...p.events, '', p.reo, '', `— @${Save.data.handle} ${G.m.hashtag}`].join('\n');
}

function showReport(root) {
  const m = G.m;
  const pct = (k) => (G.sk[k][1] ? clamp(Math.round((G.sk[k][0] / G.sk[k][1]) * 100), 0, 100) : null);
  const total = runPct();
  const stars = total >= 90 ? 3 : total >= 75 ? 2 : total >= PASS ? 1 : 0;
  const firstClear = stars > 0 && !Save.data.stars[m.id];
  let timeBonus = 0;
  if (G.timer) {
    clearInterval(G.timer.iv);
    if (G.timer.left > 0) { timeBonus = Math.round(G.timer.left / 2); award('speed'); }
  }
  Save.data.plays = (Save.data.plays || 0) + 1;
  Save.data.stars[m.id] = Math.max(Save.data.stars[m.id] || 0, stars);
  Save.data.best[m.id] = Math.max(Save.data.best[m.id] || 0, total);
  Save.save();
  const xp = Math.round(total * 1.5) + (firstClear ? 30 : 0) + timeBonus;
  addXP(xp);
  award('first');
  if (stars === 3) award('triple');
  if (Save.data.stars.krakatoa && Save.data.stars.sumpah) award('history');
  if (m.id === 'cat' && stars) award('cat');
  if (MEMORIES.every((x) => Save.data.stars[x.id])) award('legend');
  const p = recountParts();
  const tips = {
    reading: 'Baca ulang time connector dan bagian teks: Orientation (who/where/when) → Events → Reorientation.',
    grammar: 'Latih V2 di Endless Beat dan cek tabel irregular verbs di Handbook. Ingat: was/were + V-ing untuk past continuous.',
    listening: 'Putar voice note sekali lagi dengan kecepatan 0.8× dan catat angka, nama, dan waktu.',
    writing: 'Pakai checklist: simple past, I/we, perasaan/komentar (reorientation) atau who-where-when (orientation), kapital & titik.',
    vocab: 'Ketuk kata bergaris untuk mengumpulkan kosakata di Word Bank, dan hafalkan fungsi tiap connector.',
  };
  const weakest = Object.keys(SKILLS).filter((k) => G.sk[k][1]).sort((a, b) => pct(a) - pct(b))[0];
  root.className = 'stage-report';
  root.innerHTML = `<div class="rep">
    <div class="rep-head card pop-in ${stars ? 'won' : 'lost'}">
      <div class="rep-stack">${m.events.slice(0, 3).map((e, i) => polaroid(e, m, i, { cap: false, cls: 'r' + i })).join('')}</div>
      <h2>${stars ? '✅ Memory restored!' : '⚠️ Still a bit glitchy…'}</h2>
      <div class="rep-t">${m.icon} ${esc(m.title)} <span class="kind">${KINDS[m.kind].icon} ${KINDS[m.kind].name}</span></div>
      <div class="rep-score"><div class="ring" style="--p:${total}"><b>${total}%</b></div>
        <div><div class="rep-stars">${[1, 2, 3].map((k) => `<i class="${k <= stars ? 'on' : ''}">★</i>`).join('')}</div>
          <div>+${xp} XP${timeBonus ? ` · ⏳ speed bonus +${timeBonus}` : ''}${firstClear ? ' · first clear +30' : ''}</div>
          <div class="small">❤️ ${fmtNum(G.likes || 0)} likes · 🔥 best streak ×${G.bestStreak}${G.beat ? ` · 🥁 beat ${G.beat.grade}` : ''}</div></div></div>
      ${stars ? '' : `<p class="small">Score ${PASS}% or more to restore this memory and earn stars.</p>`}
    </div>
    <div class="card rep-skills">${Object.entries(SKILLS).map(([k, s]) => { const v = pct(k); return v == null ? '' : `<div class="sk"><span>${s.icon} ${s.name}<small class="tr">${s.id}</small></span><div class="bar"><i style="width:${v}%"></i></div><b>${v}%</b></div>`; }).join('')}
      ${weakest ? `<div class="tip">💡 <b>Tip (${SKILLS[weakest].name}):</b> ${esc(tips[weakest])}</div>` : ''}</div>
    <div class="card rep-text"><h3>📄 Your recount</h3>
      <h4>${esc(m.title)}</h4>
      <p><span class="tag tag-o">Orientation</span>${p.oriOwn ? ' <small class="own">your caption</small>' : ''} ${hiText(p.ori)}</p>
      ${p.events.map((t, i) => `<p><span class="tag tag-e">Event ${i + 1}</span> ${hiText(t)}</p>`).join('')}
      <p><span class="tag tag-r">Reorientation</span>${p.reoOwn ? ' <small class="own">your caption</small>' : ''} ${hiText(p.reo)}</p>
      <div class="lx-legend">${hlLegend()}</div>
      <div class="row-btns"><button class="btn ghost sm" id="rp-copy">📋 Copy text</button><button class="btn ghost sm" id="rp-say">🔊 Listen</button></div></div>
    ${G.review.length ? `<div class="card rep-miss"><h3>🔁 Review your mistakes (${G.review.length})</h3>${G.review.map((r) => `<div class="mi"><small>${esc(r.where)}</small><div>${esc(r.q)}</div><div class="mi-a">✅ ${esc(r.a)}</div>${r.why ? `<div class="mi-w">${esc(r.why)}</div>` : ''}</div>`).join('')}</div>` : '<div class="card center">🎯 No mistakes. Flawless restore!</div>'}
    <div class="row-btns center"><button class="btn ghost" id="rp-again">↻ Replay</button><button class="btn primary big" id="rp-feed">Back to my feed ›</button></div>
  </div>`;
  if (stars) { Sound.play('fanfare'); UI.confetti(); } else Sound.play('sad');
  $('#rp-copy', root).onclick = () => {
    const txt = recountPlain();
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => UI.toast('Copied to clipboard 📋'), () => UI.toast('Could not copy'));
  };
  $('#rp-say', root).onclick = () => { const q = recountParts(); Voice.say([q.ori, ...q.events, q.reo].join(' '), { gender: 'f', rate: 0.92 }) || UI.toast('Voice is off in Settings'); };
  const mm = m;
  $('#rp-again', root).onclick = () => { Voice.stop(); startMemory(mm); };
  $('#rp-feed', root).onclick = () => { Voice.stop(); showFeed(); };
}
