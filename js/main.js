'use strict';
/* ============================================================
   MAIN: lock screen, account, feed (stories + albums), memory
         run flow & HUD, handbook, word bank, badges, settings,
         Endless Beat arcade, boot
   ============================================================ */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const hhmm = (d = new Date()) => d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0');
const tierOpen = (t) => t === 1 || Save.data.unlockAll || MEMORIES.filter((m) => m.tier === t - 1 && Save.data.stars[m.id]).length >= 2;
const restored = () => MEMORIES.filter((m) => Save.data.stars[m.id]).length;

/* ---------- lock screen (title) ---------- */
function showLock() {
  Music.stop();
  const d = new Date(), first = Save.data.name ? Save.data.name.split(' ')[0] : '';
  $('#screen-lock').innerHTML = `<div class="lock">
    <div class="lk-bg"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
    <div class="lk-date">${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}</div>
    <div class="lk-time">${hhmm(d)}</div>
    <div class="lk-notifs">
      <div class="nt n1"><b>⚠️ Gallery</b><span>2,481 photos corrupted. Your memories could not be loaded.</span><small>now</small></div>
      <div class="nt n2"><b>💬 Nayla</b><span>ur feed is all glitchy?? 😭 where are the MPLS pics</span><small>1m</small></div>
      <div class="nt n3"><b>📸 throwback</b><span>Rebuild your memories and post them as recount stories ✨</span><small>2m</small></div>
    </div>
    <h1 class="logo" data-t="throwback">throwback</h1>
    <p class="lk-sub">Rebuild the past. Post the story.<br><small>Recount text · Simple past · Time connectors · SMA English</small></p>
    <button class="btn primary big" id="t-go">${first ? 'Continue as ' + esc(first) : 'Unlock & create account'} ›</button>
    ${first ? '<button class="btn ghost" id="t-new">New account</button>' : ''}
    <div class="lk-foot">🎧 Sound on for the beat · 📱 best on a phone</div>
  </div>`;
  UI.show('lock');
  $('#t-go').onclick = () => { Sound.init(); Sound.play('swipe'); Music.start(); if (Save.data.name) showFeed(); else profile(); };
  const n = $('#t-new'); if (n) n.onclick = () => { Sound.init(); profile(true); };
}

/* ---------- account ---------- */
function makeHandle(name) { return (name.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/\s+/g, '.') || 'me') + '.tb'; }
function profile(fresh = false) {
  let av = fresh ? 0 : Save.data.av || 0;
  const card = UI.modal(`<div class="prof"><h2>📸 Create your account</h2>
    <p class="tr" style="display:block">Ketik namamu, pilih username, dan avatar untuk akun Throwback-mu.</p>
    <label>Name <input id="pf-name" maxlength="24" value="${fresh ? '' : esc(Save.data.name)}" placeholder="e.g. Dewi Anggraini"></label>
    <label>Username <span class="at">@<input id="pf-handle" maxlength="22" value="${fresh ? '' : esc(Save.data.handle)}" placeholder="dewi.tb"></span></label>
    <div class="avs">${AVATARS.map((a, i) => `<button class="avb${i === av ? ' on' : ''}" data-i="${i}">${avatarHtml(a)}</button>`).join('')}</div>
    ${fresh && Save.data.name ? '<p class="warn">⚠️ A new account resets your progress.</p>' : ''}
    <button class="btn primary big" id="pf-go">Let’s go ›</button></div>`, { close: !!Save.data.name });
  $$('.avb', card).forEach((b) => b.onclick = () => { av = +b.dataset.i; $$('.avb', card).forEach((x) => x.classList.toggle('on', x === b)); Sound.play('pop'); });
  const inp = $('#pf-name', card), hd = $('#pf-handle', card);
  let touched = !!hd.value;
  inp.addEventListener('input', () => { if (!touched) hd.value = makeHandle(inp.value); });
  hd.addEventListener('input', () => { touched = true; hd.value = hd.value.toLowerCase().replace(/[^a-z0-9._]/g, ''); });
  inp.focus();
  const go = () => {
    const nm = inp.value.trim().replace(/\s+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    if (nm.length < 2) { UI.shake(inp); return; }
    if (fresh) Save.data = freshData(Save.data.settings);
    Save.data.name = nm; Save.data.av = av; Save.data.handle = hd.value.trim() || makeHandle(nm); Save.save();
    UI.close(); Music.start(); showFeed();
  };
  $('#pf-go', card).onclick = go;
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
}

/* ---------- feed ---------- */
function showFeed() {
  G = null; Rich.mem = null;
  Music.start();
  const rk = rankOf(Save.data.xp);
  const prog = rk.next ? Math.round((Save.data.xp - rk.from) / (rk.next - rk.from) * 100) : 100;
  const story = (m) => {
    const open = tierOpen(m.tier), done = Save.data.stars[m.id];
    return `<button class="st-c ${open ? '' : 'locked'} ${done ? 'seen' : ''}" data-id="${m.id}" ${open ? '' : 'disabled'}><span class="st-ring"><span>${open ? m.icon : '🔒'}</span></span><small>${esc(m.title.split(' ').slice(0, 2).join(' '))}</small></button>`;
  };
  $('#screen-feed').innerHTML = `<header class="app-bar"><h1 class="logo sm" data-t="throwback">throwback</h1>
      <div class="ab-ic"><button class="hbtn" id="f-bd" title="Badges">🏅</button><button class="hbtn" id="f-hb" title="Handbook">📖</button><button class="hbtn" id="f-wb" title="Word Bank">📚</button><button class="hbtn tr-btn" id="f-tr" title="Indonesian translations">ID</button><button class="hbtn" id="f-set" title="Settings">⚙️</button></div></header>
    <section class="me">
      <div class="me-av">${avatarHtml(myAv(), 'lg')}</div>
      <div class="me-st"><span><b>${restored()}</b>posts</span><span><b>${fmtNum(followers())}</b>followers</span><span><b>${Save.data.xp}</b>XP</span></div>
    </section>
    <div class="me-n"><b>${esc(Save.data.name)}</b> <span class="handle">@${esc(Save.data.handle)}</span><div class="me-rk">${rk.icon} ${rk.name}${rk.next ? ` · ${rk.next - Save.data.xp} XP to next level` : ''}</div><div class="bar"><i style="width:${prog}%"></i></div>
      <p class="bio">📸 rebuilding my glitched camera roll, one recount at a time ✨</p></div>
    <div class="stories"><button class="st-c arc" id="f-arc2"><span class="st-ring"><span>🥁</span></span><small>Endless</small></button>${MEMORIES.map(story).join('')}</div>
    <p class="tr" style="display:block;margin:0 16px 8px">Ketuk sebuah memori untuk memulihkannya. Pulihkan 2 memori di satu tier untuk membuka tier berikutnya.</p>
    ${[1, 2, 3].map((t) => {
      const open = tierOpen(t);
      return `<section class="album ${open ? '' : 'locked'}"><h3><span>Tier ${t}</span> ${esc(TIERS[t].name)} <small>${open ? esc(TIERS[t].sub) : '🔒 ' + esc(TIERS[t].lock)}</small></h3>
        <div class="tiles">${MEMORIES.filter((m) => m.tier === t).map((m) => {
          const st = Save.data.stars[m.id] || 0;
          return `<button class="tile ${st ? 'ok' : 'glitched'}" data-id="${m.id}" style="--c1:${m.color};--c2:${m.color2}" ${open ? '' : 'disabled'}>
            <div class="tile-img">${st ? `<span class="t-em">${emojis(m.events[0].pic).join('')}</span>` : `<span class="noise"></span><span class="t-em g">${m.icon}</span><span class="t-err">ERR_CORRUPT</span>`}${open ? '' : '<span class="t-lock">🔒</span>'}</div>
            <div class="tile-b"><b>${esc(m.title)}</b><small>${KINDS[m.kind].icon} ${KINDS[m.kind].name}${m.twist === 'timed' ? ' · ⏳ timed' : m.twist === 'imaginative' ? ' · 🌀 twist' : ''}</small>
            <div class="tile-st">${[1, 2, 3].map((i) => `<i class="${i <= st ? 'on' : ''}">★</i>`).join('')}${Save.data.best[m.id] != null ? `<span>${Save.data.best[m.id]}%</span>` : ''}</div></div></button>`;
        }).join('')}</div></section>`;
    }).join('')}
    <section class="extras">
      <button class="extra" id="f-arc"><span>🥁</span><div><b>Endless Beat</b><small>Past tense rhythm arcade · rising BPM · best ${Save.data.arcade.best.toLocaleString('en-US')}</small></div></button>
      <button class="extra" id="f-hb2"><span>📖</span><div><b>Recount Handbook</b><small>Struktur, language features, irregular verbs (Bahasa Indonesia)</small></div></button>
    </section>
    <label class="teacher"><input type="checkbox" id="f-unlock" ${Save.data.unlockAll ? 'checked' : ''}> 👩‍🏫 Teacher mode: unlock all memories</label>
    <p class="small center fic">ℹ️ All people, schools, accounts and brands in this game are fictional. The factual recounts (Krakatoa 1883, Youth Pledge 1928) are based on real history.</p>`;
  UI.show('feed');
  $$('#screen-feed [data-id]').forEach((b) => b.onclick = () => memoryIntro(MEMORIES.find((m) => m.id === b.dataset.id)));
  $('#f-hb').onclick = $('#f-hb2').onclick = () => handbook();
  $('#f-wb').onclick = wordBank;
  $('#f-bd').onclick = badges;
  $('#f-set').onclick = settings;
  $('#f-tr').onclick = () => UI.setTr(!Save.data.settings.tr);
  $('#f-arc').onclick = $('#f-arc2').onclick = showArcade;
  $('#f-unlock').onchange = (e) => { Save.data.unlockAll = e.target.checked; Save.save(); showFeed(); };
  UI.setTr(Save.data.settings.tr);
}

/* ---------- memory intro ---------- */
function memoryIntro(m) {
  Rich.mem = m;
  const st = Save.data.stars[m.id] || 0;
  const card = UI.modal(`<div class="intro" style="--c1:${m.color};--c2:${m.color2}">
    <div class="in-img"><span class="noise"></span><span class="in-em">${m.icon}</span><span class="glitch-txt" data-t="${esc(m.hashtag)}">${esc(m.hashtag)}</span></div>
    <small class="in-k">Tier ${m.tier} · ${KINDS[m.kind].icon} ${KINDS[m.kind].name} · 📅 ${esc(m.date)}</small>
    <h2>${esc(m.title)}</h2><div class="tr" style="display:block">${esc(m.titleId)} — ${esc(KINDS[m.kind].id)}</div>
    <p>${esc(m.intro)}</p><div class="tr">${esc(m.introId)}</div>
    <div class="in-flow">${m.flow.map((s, i) => `<span>${STAGES[s].icon}<small>${i + 1}. ${STAGES[s].name}</small></span>`).join('')}</div>
    ${m.twist === 'timed' ? `<div class="fb part"><span>⏳</span><div>Story time: ${Math.round(m.timer / 60)} minutes for the whole memory${Save.data.settings.relaxed ? ' (relaxed mode: no timer)' : ''}.</div></div>` : ''}
    <div class="in-best">${[1, 2, 3].map((i) => `<i class="${i <= st ? 'on' : ''}">★</i>`).join('')} ${Save.data.best[m.id] != null ? `best ${Save.data.best[m.id]}%` : 'not restored yet'}</div>
    <button class="btn primary big" id="in-go">${st ? '↻ Restore again' : '▶ Restore this memory'}</button></div>`, { cls: 'wide' });
  $('#in-go', card).onclick = () => { UI.close(); startMemory(m); };
}

/* ---------- a memory run ---------- */
function startMemory(m) {
  if (G) endRun();
  Rich.mem = m;
  G = {
    m, i: 0, review: [], cleanup: [], own: null, beat: null, likes: 0, streak: 0, bestStreak: 0, timer: null,
    sk: { reading: [0, 0], grammar: [0, 0], listening: [0, 0], writing: [0, 0], vocab: [0, 0] },
    add(skill, got, max) { this.sk[skill][0] += got; this.sk[skill][1] += max; updateHud(); },
    miss(where, q, a, why) { const qq = Rich.plain(q); if (!this.review.some((r) => r.where === where && r.q === qq)) this.review.push({ where, q: qq, a: Rich.plain(a || ''), why: Rich.plain(why || '') }); },
    combo(ok) {
      if (ok) { this.streak++; this.bestStreak = Math.max(this.bestStreak, this.streak); if (this.streak >= 3 && this.streak % 3 === 0) { UI.toast(`🔥 ${this.streak} in a row! Your followers love it.`); Sound.play('like'); } }
      else this.streak = 0;
      updateHud();
    },
  };
  $('#screen-play').style.setProperty('--c1', m.color);
  $('#screen-play').style.setProperty('--c2', m.color2);
  $('#hud-mem').innerHTML = `${avatarHtml(myAv(), 'xs')}<div><b>${esc(m.title)}</b><small>${esc(m.hashtag)}</small></div>`;
  const timer = $('#hud-timer');
  timer.classList.add('hidden');
  if (m.twist === 'timed' && !Save.data.settings.relaxed) {
    G.timer = { left: m.timer, iv: 0 };
    const tick = () => {
      if (!G || !G.timer) return;
      const L = G.timer.left;
      timer.textContent = `⏳ ${Math.floor(L / 60)}:${String(L % 60).padStart(2, '0')}`;
      timer.classList.toggle('low', L <= 30);
      if (L <= 10 && L > 0) Sound.play('tick');
      if (L <= 0) { clearInterval(G.timer.iv); UI.toast('⌛ Story expired! No speed bonus — but finish your memory.'); Sound.play('sad'); return; }
      G.timer.left--;
    };
    timer.classList.remove('hidden');
    tick(); G.timer.iv = setInterval(tick, 1000);
    const myT = G.timer; G.cleanup.push(() => clearInterval(myT.iv));
  }
  UI.show('play');
  runStage();
}
function runPct() {
  if (!G) return 0;
  let got = 0, max = 0;
  Object.values(G.sk).forEach(([g, mx]) => { got += g; max += mx; });
  return max ? clamp(Math.round((got / max) * 100), 0, 100) : 0;
}
function updateHud() {
  if (!G) return;
  const n = G.m.flow.length;
  $('#hud-bars').innerHTML = G.m.flow.map((s, i) => `<i class="${i < G.i ? 'done' : i === G.i ? 'now' : ''}" title="${STAGES[s].name}"><b></b></i>`).join('');
  $('#hud-bars').style.setProperty('--n', n);
  $('#hud-likes').innerHTML = `♥ ${runPct()}%${G.streak >= 2 ? ` <span class="streak">🔥${G.streak}</span>` : ''}`;
}
function runStage() {
  const id = G.m.flow[G.i], S = STAGES[id];
  updateHud();
  UI.banner(`Stage ${G.i + 1} of ${G.m.flow.length}`, `${S.icon} ${S.name}`, S.skills);
  const root = $('#stage');
  root.innerHTML = ''; root.className = 'stage-' + id;
  $('#screen-play').scrollTop = 0;
  const myG = G;
  STAGE[id].run(root, () => {
    if (!G || G !== myG) return;
    Voice.stop();
    G.i++;
    if (G.i < G.m.flow.length) runStage();
    else { updateHud(); $('#hud-bars').classList.add('all'); showReport($('#stage')); G.cleanup.forEach((f) => f()); }
  });
}
function endRun() {
  if (!G) return;
  G.cleanup.forEach((f) => { try { f(); } catch (e) { /* ignore */ } });
  Voice.stop(); G = null;
}
function leaveRun() {
  if (G && G.i >= G.m.flow.length) { endRun(); showFeed(); return; }
  UI.modal(`<div class="center"><h3>Leave this memory?</h3><p>Your progress in this memory will be lost.</p>
    <div class="row-btns center"><button class="btn ghost" id="lv-no">Stay</button><button class="btn primary" id="lv-yes">Leave</button></div></div>`);
  $('#lv-no').onclick = () => UI.close();
  $('#lv-yes').onclick = () => { UI.close(); endRun(); showFeed(); };
}

/* ---------- handbook, word bank, badges, settings ---------- */
function handbook(open) {
  const card = UI.modal(`<div class="hb"><h2>📖 Recount Handbook</h2>
    <div class="hb-tabs">${HANDBOOK.map((h, i) => `<button class="chip" data-i="${i}">${h.icon} ${esc(h.title)}</button>`).join('')}</div>
    <div class="hb-body" id="hb-body"></div></div>`, { cls: 'wide' });
  const show = (i) => { $('#hb-body', card).innerHTML = `<h3>${HANDBOOK[i].icon} ${esc(HANDBOOK[i].title)}</h3>${HANDBOOK[i].html}`; $$('.hb-tabs .chip', card).forEach((c) => c.classList.toggle('on', +c.dataset.i === i)); };
  $$('.hb-tabs .chip', card).forEach((c) => c.onclick = () => show(+c.dataset.i));
  show(Math.max(0, HANDBOOK.findIndex((h) => h.id === open)));
}
function wordBank() {
  const keys = Object.keys(Save.data.words).sort();
  const vs = Object.entries(Save.data.vstats).map(([b, [h, mi]]) => ({ b, h, mi })).filter((x) => VERBS[x.b]);
  const weak = vs.filter((x) => x.mi > 0).sort((a, b) => b.mi - a.mi || a.h - b.h).slice(0, 8);
  UI.modal(`<div class="wb"><h2>📚 Word Bank <small>${keys.length} collected</small></h2>
    <p class="tr" style="display:block">Ketuk kata bergaris di dalam game untuk mengumpulkannya.</p>
    ${keys.length ? `<div class="wb-list">${keys.map((k) => { const v = Rich.vocabFor(k); return v ? `<div class="wb-it"><b>${esc(k)}</b> ${UI.say(k)}<span>${esc(v.d)}</span><em>🇮🇩 ${esc(v.id)}</em></div>` : ''; }).join('')}</div>` : '<p class="center">No words yet. Tap the <span class="vw">underlined words</span> while you play!</p>'}
    ${weak.length ? `<h3>🥁 Verbs to practise</h3><div class="wb-verbs">${weak.map((x) => `<span><b>${x.b} → ${VERBS[x.b].p}</b><small>✓${x.h} ✗${x.mi}</small></span>`).join('')}</div>` : ''}
    <h3>Key terms</h3><div class="wb-list">${Object.keys(GLOSSARY).map((k) => `<div class="wb-it"><b>${Rich.html('[[' + k + ']]')}</b><span>${esc(GLOSSARY[k].d)}</span><em>🇮🇩 ${esc(GLOSSARY[k].id)}</em></div>`).join('')}</div></div>`, { cls: 'wide' });
}
function badges() {
  UI.modal(`<div class="bd"><h2>🏅 Badges</h2><div class="bd-grid">${Object.entries(BADGES).map(([id, b]) => `<div class="bd-it ${Save.data.badges[id] ? 'on' : ''}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.d)}</small></div>`).join('')}</div>
    <h3>Creator levels</h3><div class="ladder">${RANKS.map((r) => `<span class="${Save.data.xp >= r[0] ? 'on' : ''}">${r[2]} ${r[1]}<small>${r[0]} XP</small></span>`).join('')}</div></div>`, { cls: 'wide' });
}
function settings() {
  const s = Save.data.settings;
  const card = UI.modal(`<div class="set"><h2>⚙️ Settings</h2>
    ${[['sound', '🔊 Sound effects (and the beat)'], ['music', '🎵 Background music'], ['voice', '🗣️ Voices (text-to-speech)'], ['tr', '🇮🇩 Indonesian translations'], ['relaxed', '🐢 Relaxed mode: no timers, slower beat, no fail']].map(([k, l]) => `<label class="sw"><input type="checkbox" data-k="${k}" ${s[k] ? 'checked' : ''}><i></i> ${l}</label>`).join('')}
    <div class="row-btns"><button class="btn ghost" id="set-prof">✏️ Edit profile</button><button class="btn ghost danger" id="set-reset">Reset all progress</button></div></div>`);
  $$('[data-k]', card).forEach((c) => c.onchange = () => {
    s[c.dataset.k] = c.checked; Save.save();
    if (c.dataset.k === 'music' || c.dataset.k === 'sound') { if (s.music && s.sound) Music.start(); else Music.stop(); }
    if (c.dataset.k === 'tr') UI.setTr(c.checked);
    if (c.dataset.k === 'voice' && !c.checked) Voice.stop();
    syncSound();
  });
  $('#set-prof', card).onclick = () => { UI.close(); profile(false); };
  $('#set-reset', card).onclick = () => { if (confirm('Reset all progress? This cannot be undone.')) { UI.close(); profile(true); } };
}
function syncSound() { const b = $('#hud-sound'); if (b) b.textContent = Save.data.settings.sound ? '🔊' : '🔇'; }

/* ---------- Endless Beat arcade ---------- */
function arcadeVerbs() {
  const all = Object.values(VERBS);
  return [...all.filter((v) => v.irr).map((v) => v.b), ...all.filter((v) => v.irr).map((v) => v.b), ...all.filter((v) => !v.irr).map((v) => v.b)];
}
function showArcade() {
  if (G) endRun();
  Music.start();
  const A = Save.data.arcade;
  const vs = Object.entries(Save.data.vstats).map(([b, [h, mi]]) => ({ b, h, mi })).filter((x) => VERBS[x.b]);
  const top = vs.filter((x) => x.h >= 3).sort((a, b) => (b.h - b.mi * 2) - (a.h - a.mi * 2)).slice(0, 6);
  const weak = vs.filter((x) => x.mi > 0).sort((a, b) => b.mi - a.mi).slice(0, 6);
  $('#screen-arcade').innerHTML = `<header class="app-bar"><button class="hbtn" id="ar-back">‹</button><h2>🥁 Endless Beat</h2><span></span></header>
    <div class="ar-wrap">
      <div class="card ar-hero"><div class="ar-best"><small>YOUR BEST</small><b>${A.best.toLocaleString('en-US')}</b></div>
        <p>Endless past-tense rhythm. Every 8 notes the BPM rises. Miss too much and your battery dies.</p>
        <div class="tr">Ritme tanpa akhir: setiap 8 not, BPM naik. Terlalu banyak miss → baterai habis.</div>
        ${beatHowTo()}
        <div class="ar-modes">${[['chill', '🌙 Chill', 80], ['normal', '🎧 Normal', 92], ['hype', '⚡ Hype', 108]].map(([k, l, b]) => `<button class="btn ${k === 'normal' ? 'primary' : 'ghost'} ar-go" data-b="${b}">${l}<small>${b} BPM</small></button>`).join('')}</div></div>
      <div class="card"><h3>🏆 Leaderboard <small>(this device)</small></h3>
        ${A.board.length ? `<ol class="board">${A.board.map((r, i) => `<li class="${i === 0 ? 'gold' : ''}"><span>${['🥇', '🥈', '🥉'][i] || i + 1}</span><b>${esc(r.n)}</b><em>${r.s.toLocaleString('en-US')}</em><small>${r.bpm} BPM · ×${r.c} · ${esc(r.d)}</small></li>`).join('')}</ol>` : '<p class="center small">No scores yet. Be the first!</p>'}</div>
      <div class="card"><h3>📊 Verb leaderboard</h3>
        <div class="vb-cols"><div><h4>💪 Mastered</h4>${top.length ? top.map((x) => `<div class="vb ok"><b>${x.b} → ${VERBS[x.b].p}</b><small>✓${x.h} ✗${x.mi}</small></div>`).join('') : '<small>Hit a verb 3 times to see it here.</small>'}</div>
        <div><h4>🎯 Practise</h4>${weak.length ? weak.map((x) => `<div class="vb no"><b>${x.b} → ${VERBS[x.b].p}</b><small>✓${x.h} ✗${x.mi}</small></div>`).join('') : '<small>No misses yet. 🔥</small>'}</div></div></div>
    </div>`;
  UI.show('arcade');
  $('#ar-back').onclick = showFeed;
  $$('.ar-go').forEach((b) => b.onclick = () => playArcade(+b.dataset.b));
}
async function playArcade(bpm) {
  Sound.init(); Music.stop();
  const scr = $('#screen-arcade');
  scr.innerHTML = `<header class="app-bar"><button class="hbtn" id="ar-x">‹</button><h2>🥁 Endless Beat</h2><span></span></header><div class="ar-play"></div>`;
  let stop = null;
  $('#ar-x').onclick = () => { if (stop) stop(); showArcade(); };
  const res = await runBeat($('.ar-play', scr), { verbs: arcadeVerbs(), endless: true, bpm, relaxed: Save.data.settings.relaxed, onCleanup: (f) => { stop = f; } });
  if (!$('.ar-play', scr)) return;
  const A = Save.data.arcade;
  const best = res.score > A.best;
  if (best) A.best = res.score;
  if (res.score > 0) {
    const d = new Date();
    A.board.push({ n: Save.data.name || 'You', s: res.score, c: res.maxCombo, bpm: res.maxBpm, d: `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}` });
    A.board.sort((a, b) => b.s - a.s); A.board = A.board.slice(0, 5);
  }
  Save.save();
  const xp = Math.min(120, Math.floor(res.score / 400));
  if (xp) addXP(xp);
  if (res.score >= 15000) award('arcade');
  if (res.maxCombo >= 20) award('combo');
  Music.start();
  Sound.play(best ? 'fanfare' : 'level');
  if (best) UI.confetti(60);
  $('.ar-play', scr).innerHTML = `<div class="card pop-in bt-res">
    <div class="bt-grade g${res.grade}">${res.grade}</div>
    <h3>${res.quit ? 'Round ended' : '🪫 Battery died!'} ${best ? '<br>🏆 NEW BEST!' : ''}</h3>
    <div class="bt-stats"><span><b>${res.score.toLocaleString('en-US')}</b>score</span><span><b>×${res.maxCombo}</b>max combo</span><span><b>${res.maxBpm}</b>top BPM</span></div>
    <div class="bt-jd"><span class="perf">PERFECT ${res.perfect}</span><span class="good">GOOD ${res.good}</span><span class="miss">MISS ${res.miss}</span></div>
    ${res.missed.length ? `<h4>Verbs to review</h4><ul class="bt-rev">${res.missed.slice(0, 8).map((x) => `<li><b>${x.verb} → ${VERBS[x.verb].p}</b> <small>(${esc(VERBS[x.verb].id)})</small></li>`).join('')}</ul>` : ''}
    <p class="center">+${xp} XP</p>
    <div class="row-btns center"><button class="btn ghost" id="ar-menu">Leaderboard</button><button class="btn primary" id="ar-again">↻ Play again</button></div></div>`;
  $('#ar-menu').onclick = showArcade;
  $('#ar-again').onclick = () => playArcade(bpm);
}

/* ---------- boot ---------- */
window.addEventListener('DOMContentLoaded', () => {
  Save.load();
  UI.setTr(Save.data.settings.tr);
  $('#hud-exit').onclick = leaveRun;
  $('#hud-book').onclick = () => handbook(G ? STAGES[G.m.flow[Math.min(G.i, G.m.flow.length - 1)]].hb : null);
  $('#hud-tr').onclick = () => UI.setTr(!Save.data.settings.tr);
  $('#hud-sound').onclick = () => {
    Save.data.settings.sound = !Save.data.settings.sound; Save.save(); syncSound();
    if (!Save.data.settings.sound) { Music.stop(); Voice.stop(); } else Music.start();
  };
  syncSound();
  const clock = () => { $('#sb-time').textContent = hhmm(); };
  clock(); setInterval(clock, 20000);
  showLock();
});
