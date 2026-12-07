// Validates every memory file in js/memories/ — run:  node tools/check-memories.js
//
// Memory schema (see js/memories/mpls.js for a full example):
//   id, tier (1-3), kind ('personal'|'factual'|'imaginative'), icon, color, color2,
//   title, titleId, hashtag, date, intro, introId,
//   flow[]: stage ids from STAGES (roll, tag, beat, voice, glitch, post) — at least 3 different
//   twist: null | 'timed' (needs timer: seconds) | 'imaginative' (needs decoys[])
//   ori: { t, tr, who[] (phrases in t), where (phrase in t), when (phrase in t) }
//   events[4-6]: { c (time connector that starts t), t, tr, pic (emoji), time (stamp) }
//   reo: { t, tr }
//   decoys[]: { t, pic, why }                — implausible photos for the imaginative twist
//   irr: { t, at (insert after event index), why }   — the irrelevant sentence (Glitch Fix)
//   swap: { from, to, why }                  — the event shown in the wrong place (Glitch Fix)
//   glitch[]: { t, bad (phrase in t), fix, opts[3] (contains fix), why }
//   verbs[]: base verbs that exist in VERBS (Past Tense Beat)
//   voice: { from, av, g ('m'|'f'), t, tr, qs[]: { q, tr, a, opts[] (contains a), why, diff? } }  (needed if flow has 'voice')
//   post: { kind ('reo'|'ori'), q, tr, starters[], keys[] } — the model text (reo.t or ori.t) must pass checkCaption
//   vocab: { word: { d, id, ex } }  — every [[word]] / [[shown|word]] mark must have an entry
//   comments[]: [handle, emoji, text]
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console, window: {}, document: { addEventListener() {} }, localStorage: { getItem: () => null, setItem() {} } };
vm.createContext(ctx);
const expose = ';this.MEMORIES=MEMORIES;this.STAGES=typeof STAGES!=="undefined"?STAGES:this.STAGES;this.VERBS=typeof VERBS!=="undefined"?VERBS:this.VERBS;'
  + 'this.KINDS=typeof KINDS!=="undefined"?KINDS:this.KINDS;this.GLOSSARY=typeof GLOSSARY!=="undefined"?GLOSSARY:this.GLOSSARY;'
  + 'this.checkCaption=typeof checkCaption!=="undefined"?checkCaption:this.checkCaption;this.beatOptions=typeof beatOptions!=="undefined"?beatOptions:this.beatOptions;'
  + 'this.findSpan=findSpan;this.Rich=Rich;this.words=words;this.CONNECTORS=typeof CONNECTORS!=="undefined"?CONNECTORS:this.CONNECTORS;';
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8') + '\n' + expose, ctx, { filename: f });
load('js/core.js'); load('js/data.js');
const files = fs.readdirSync(path.join(root, 'js/memories')).filter((f) => f.endsWith('.js'));
files.forEach((f) => load('js/memories/' + f));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let errors = 0, warns = 0;
const err = (id, msg) => { errors++; console.log(`✗ ${id}: ${msg}`); };
const warn = (id, msg) => { warns++; console.log(`! ${id}: ${msg}`); };
const need = (id, o, keys, where) => keys.forEach((k) => { if (o == null || o[k] == null || o[k] === '') err(id, `missing ${where}.${k}`); });
const plain = (t) => ctx.Rich.plain(t);
const toks = (t) => ctx.words(plain(t));
const ids = new Set();
const M = ctx.MEMORIES;

// every script/style referenced by index.html must exist and carry ?v=
(html.match(/(?:src|href)="([^"]+\.(?:js|css)[^"]*)"/g) || []).forEach((m) => {
  const ref = m.replace(/^(src|href)="/, '').replace(/"$/, '');
  if (/^https?:/.test(ref)) return;
  const file = ref.split('?')[0];
  if (!fs.existsSync(path.join(root, file))) err('index.html', `references missing file ${file}`);
  if (!/\?v=\d+/.test(ref)) err('index.html', `${file} has no ?v= cache-buster`);
});

M.forEach((m) => {
  const id = m.id || '(no id)';
  if (ids.has(id)) err(id, 'duplicate id'); ids.add(id);
  if (!files.includes(id + '.js')) warn(id, `file name should be js/memories/${id}.js`);
  if (!html.includes(`js/memories/${id}.js`)) err(id, `index.html has no <script src="js/memories/${id}.js">`);
  need(id, m, ['tier', 'kind', 'icon', 'color', 'color2', 'title', 'titleId', 'hashtag', 'date', 'intro', 'introId', 'flow', 'ori', 'events', 'reo', 'irr', 'swap', 'glitch', 'verbs', 'post', 'vocab', 'comments'], 'memory');
  if (![1, 2, 3].includes(m.tier)) err(id, 'tier must be 1, 2 or 3');
  if (!ctx.KINDS[m.kind]) err(id, `unknown kind "${m.kind}"`);
  // flow
  (m.flow || []).forEach((s) => { if (!ctx.STAGES[s]) err(id, `unknown stage "${s}" in flow`); });
  if (new Set(m.flow).size < 3) err(id, 'flow needs at least 3 different stages');
  if (new Set(m.flow).size !== m.flow.length) err(id, 'flow repeats a stage');
  if (!m.flow.includes('post')) warn(id, 'flow has no "post" (writing) stage');
  if (m.flow.includes('voice') && !m.voice) err(id, 'flow has "voice" but there is no voice{}');
  if (m.twist === 'timed' && !(m.timer > 0)) err(id, 'timed twist needs timer (seconds)');
  if (m.twist === 'imaginative' && !(m.decoys && m.decoys.length >= 1)) err(id, 'imaginative twist needs decoys[]');
  (m.decoys || []).forEach((d, i) => need(id, d, ['t', 'pic', 'why'], `decoys[${i}]`));
  // orientation spans
  need(id, m.ori, ['t', 'tr', 'who', 'where', 'when'], 'ori');
  const ot = toks(m.ori.t);
  [...(m.ori.who || []), m.ori.where, m.ori.when].forEach((p) => { if (p && !ctx.findSpan(ot, p)) err(id, `ori phrase "${p}" not found in ori.t`); });
  // events
  if (m.events.length < 4 || m.events.length > 6) err(id, 'events must have 4–6 items');
  m.events.forEach((e, i) => {
    need(id, e, ['c', 't', 'tr', 'pic', 'time'], `events[${i}]`);
    if (e.c && !plain(e.t).startsWith(e.c)) err(id, `events[${i}].t must start with its connector "${e.c}"`);
  });
  need(id, m.reo, ['t', 'tr'], 'reo');
  // glitch material
  need(id, m.irr, ['t', 'why'], 'irr');
  if (!(m.irr.at >= 0 && m.irr.at < m.events.length)) err(id, 'irr.at must be an event index');
  need(id, m.swap, ['why'], 'swap');
  if (!(m.swap.from >= 0 && m.swap.from < m.events.length && m.swap.to >= 0 && m.swap.to < m.events.length && m.swap.from !== m.swap.to)) err(id, 'swap.from / swap.to must be different event indexes');
  if (m.glitch.length < 2) err(id, 'needs at least 2 glitch sentences');
  m.glitch.forEach((g, i) => {
    need(id, g, ['t', 'bad', 'fix', 'opts', 'why'], `glitch[${i}]`);
    if (!ctx.findSpan(toks(g.t), g.bad)) err(id, `glitch[${i}].bad "${g.bad}" not found in its sentence`);
    if (!g.opts.includes(g.fix)) err(id, `glitch[${i}].opts must contain the fix "${g.fix}"`);
    if (new Set(g.opts).size !== g.opts.length) err(id, `glitch[${i}].opts has duplicates`);
    if (g.opts.length !== 3) warn(id, `glitch[${i}] should have 3 options`);
    if (g.bad === g.fix) err(id, `glitch[${i}] bad and fix are the same`);
  });
  // verbs
  if (m.verbs.length < 8) warn(id, 'Past Tense Beat works best with 8+ verbs');
  m.verbs.forEach((v) => {
    if (!ctx.VERBS[v]) { err(id, `verb "${v}" is not in VERBS`); return; }
    const o = ctx.beatOptions(v);
    if (o.length !== 3 || o.filter((x) => x.ok).length !== 1 || new Set(o.map((x) => x.w)).size !== 3) err(id, `beatOptions("${v}") is broken`);
  });
  // voice
  if (m.voice) {
    need(id, m.voice, ['from', 'av', 'g', 't', 'tr', 'qs'], 'voice');
    if (m.voice.qs.length < 2) err(id, 'voice needs at least 2 questions');
    m.voice.qs.forEach((q, i) => {
      need(id, q, ['q', 'tr', 'a', 'opts', 'why'], `voice.qs[${i}]`);
      if (!q.opts.includes(q.a)) err(id, `voice.qs[${i}] options do not contain the answer`);
      if (new Set(q.opts).size !== q.opts.length) err(id, `voice.qs[${i}] has duplicate options`);
    });
    if (m.voice.qs.filter((q) => q.diff).length > 1) warn(id, 'more than one "diff" question');
  }
  // post + model caption must pass the student checker
  need(id, m.post, ['kind', 'q', 'tr', 'starters', 'keys'], 'post');
  if (!['reo', 'ori'].includes(m.post.kind)) err(id, 'post.kind must be "reo" or "ori"');
  const model = m.post.kind === 'reo' ? m.reo.t : m.ori.t;
  const res = ctx.checkCaption(model, m);
  res.checks.filter((c) => !c.ok).forEach((c) => err(id, `model ${m.post.kind} fails the caption check: ${c.label}`));
  // vocabulary marks
  const texts = [m.ori.t, m.reo.t, ...m.events.map((e) => e.t)];
  texts.forEach((t) => (t.match(/\[\[([^\]]+)\]\]/g) || []).forEach((mk) => {
    const inner = mk.slice(2, -2), key = (inner.includes('|') ? inner.split('|')[1] : inner).trim().toLowerCase();
    if (!m.vocab[key] && !ctx.GLOSSARY[key]) err(id, `vocab mark [[${inner}]] has no entry "${key}"`);
  }));
  Object.entries(m.vocab).forEach(([k, v]) => need(id, v, ['d', 'id', 'ex'], `vocab.${k}`));
  if (Object.keys(m.vocab).length < 3) warn(id, 'add at least 3 vocabulary words (Tag it asks a meaning question)');
  if (!Array.isArray(m.comments) || m.comments.length < 2) warn(id, 'add 2+ comments');
});
[1, 2, 3].forEach((t) => { if (!M.some((m) => m.tier === t)) err('tiers', `no memory in tier ${t}`); });
console.log(`\n${M.length} memories checked (${files.length} files): ${errors} error(s), ${warns} warning(s).`);
process.exit(errors ? 1 : 0);
