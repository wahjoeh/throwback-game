'use strict';
/* ============================================================
   DATA: stages, skills, tiers, ranks, badges, verb table,
         time connectors, language lexicon + highlighter,
         caption checker, glossary, handbook
   ============================================================ */
const PASS = 60;

const STAGES = {
  roll: { icon: '🎞️', name: 'Camera Roll', title: 'Put the photos back in order', skills: 'Reading · Time connectors', hb: 'connectors' },
  tag: { icon: '🏷️', name: 'Tag it', title: 'Tag the captions', skills: 'Text structure · Vocabulary', hb: 'structure' },
  beat: { icon: '🥁', name: 'Past Tense Beat', title: 'Hit the past tense on the beat', skills: 'Grammar · Irregular verbs', hb: 'verbs' },
  voice: { icon: '🎙️', name: 'Voice Note', title: 'A friend sent a voice note', skills: 'Listening', hb: 'lang' },
  glitch: { icon: '🛠️', name: 'Glitch Fix', title: 'The auto-caption AI glitched', skills: 'Grammar · Reading', hb: 'tips' },
  post: { icon: '📤', name: 'Post it', title: 'Write your caption & post', skills: 'Writing', hb: 'tips' },
};
const SKILLS = {
  reading: { icon: '📖', name: 'Reading & structure', id: 'Membaca, urutan & struktur teks' },
  grammar: { icon: '⏪', name: 'Grammar', id: 'Simple past & past continuous' },
  listening: { icon: '🎧', name: 'Listening', id: 'Menyimak voice note' },
  writing: { icon: '✍️', name: 'Writing', id: 'Menulis caption (orientation/reorientation)' },
  vocab: { icon: '🔤', name: 'Vocabulary', id: 'Kosakata & time connectors' },
};
const KINDS = {
  personal: { name: 'Personal recount', id: 'Pengalaman pribadi', icon: '🙋' },
  factual: { name: 'Factual recount', id: 'Peristiwa nyata/sejarah', icon: '📰' },
  imaginative: { name: 'Imaginative recount', id: 'Pengalaman khayalan', icon: '🌀' },
};
const TIERS = {
  1: { name: 'Personal Memories', sub: 'Your own experiences', lock: '' },
  2: { name: 'School Events', sub: 'Big days with your class', lock: 'Restore 2 memories in Tier 1 to unlock' },
  3: { name: 'Facts & Imagination', sub: 'History posts and a wild story', lock: 'Restore 2 memories in Tier 2 to unlock' },
};

const RANKS = [
  [0, 'Newbie Poster', '🌱'], [150, 'Casual Creator', '📸'], [400, 'Rising Star', '⭐'], [800, 'Trending', '🔥'],
  [1300, 'Verified Vibes', '💠'], [1900, 'Viral Storyteller', '🚀'], [2600, 'Throwback Icon', '💎'], [3500, 'Recount Legend', '👑'],
];

const BADGES = {
  first: { icon: '📤', name: 'First Post', d: 'Restore and post your first memory.' },
  triple: { icon: '🌟', name: 'Three Stars', d: 'Get 3 stars on a memory.' },
  combo: { icon: '🔥', name: 'On Beat', d: 'Reach a 20-note combo in Past Tense Beat.' },
  fc: { icon: '💯', name: 'Full Combo', d: 'Finish a Past Tense Beat round with no misses.' },
  glitch: { icon: '🛠️', name: 'Bug Hunter', d: 'Fix every glitch in a memory with no mistakes.' },
  writer: { icon: '✍️', name: 'Caption King', d: 'Your own caption passes every check.' },
  ears: { icon: '🎧', name: 'Good Listener', d: 'Answer every voice-note question correctly.' },
  history: { icon: '📜', name: 'History Buff', d: 'Restore both factual recounts.' },
  cat: { icon: '🐱', name: 'Meow Mode', d: 'Restore the imaginative recount.' },
  speed: { icon: '⏳', name: 'Story Time', d: 'Finish the timed memory before the story expires.' },
  arcade: { icon: '🕹️', name: 'Arcade Hero', d: 'Score 15,000+ in Endless Beat.' },
  words: { icon: '📚', name: 'Word Collector', d: 'Collect 25 words in your Word Bank.' },
  legend: { icon: '👑', name: 'Memory Keeper', d: 'Restore all nine memories.' },
};

/* ---------- verb table: [base, past (V2), past participle (V3), common wrong form | null, meaning] ---------- */
const VERB_ROWS = [
  // irregular
  ['become', 'became', 'become', 'becomed', 'menjadi'], ['begin', 'began', 'begun', 'beginned', 'mulai'],
  ['bring', 'brought', 'brought', 'bringed', 'membawa'], ['buy', 'bought', 'bought', 'buyed', 'membeli'],
  ['catch', 'caught', 'caught', 'catched', 'menangkap'], ['choose', 'chose', 'chosen', 'choosed', 'memilih'],
  ['come', 'came', 'come', 'comed', 'datang'], ['cut', 'cut', 'cut', 'cutted', 'memotong'],
  ['dig', 'dug', 'dug', 'digged', 'menggali'], ['do', 'did', 'done', 'doed', 'melakukan'],
  ['draw', 'drew', 'drawn', 'drawed', 'menggambar'], ['drink', 'drank', 'drunk', 'drinked', 'minum'],
  ['drive', 'drove', 'driven', 'drived', 'menyetir'], ['eat', 'ate', 'eaten', 'eated', 'makan'],
  ['fall', 'fell', 'fallen', 'falled', 'jatuh'], ['feel', 'felt', 'felt', 'feeled', 'merasa'],
  ['fight', 'fought', 'fought', 'fighted', 'berkelahi; berjuang'], ['find', 'found', 'found', 'finded', 'menemukan'],
  ['fly', 'flew', 'flown', 'flied', 'terbang'], ['forget', 'forgot', 'forgotten', 'forgetted', 'lupa'],
  ['get', 'got', 'got', 'getted', 'mendapat'], ['give', 'gave', 'given', 'gived', 'memberi'],
  ['go', 'went', 'gone', 'goed', 'pergi'], ['grow', 'grew', 'grown', 'growed', 'tumbuh'],
  ['hang', 'hung', 'hung', 'hunged', 'menggantung; menjemur'], ['have', 'had', 'had', 'haved', 'punya; mengalami'],
  ['hear', 'heard', 'heard', 'heared', 'mendengar'], ['hide', 'hid', 'hidden', 'hided', 'bersembunyi'],
  ['hit', 'hit', 'hit', 'hitted', 'memukul; menghantam'], ['hold', 'held', 'held', 'holded', 'memegang; mengadakan'],
  ['keep', 'kept', 'kept', 'keeped', 'menyimpan; menjaga'], ['know', 'knew', 'known', 'knowed', 'tahu'],
  ['lead', 'led', 'led', 'leaded', 'memimpin'], ['leave', 'left', 'left', 'leaved', 'meninggalkan; berangkat'],
  ['lose', 'lost', 'lost', 'losed', 'kehilangan; kalah'], ['make', 'made', 'made', 'maked', 'membuat'],
  ['meet', 'met', 'met', 'meeted', 'bertemu'], ['pay', 'paid', 'paid', 'payed', 'membayar'],
  ['put', 'put', 'put', 'putted', 'meletakkan; memasang'], ['read', 'read', 'read', 'readed', 'membaca'],
  ['ride', 'rode', 'ridden', 'rided', 'mengendarai'], ['ring', 'rang', 'rung', 'ringed', 'berdering'],
  ['rise', 'rose', 'risen', 'rised', 'naik; muncul'], ['run', 'ran', 'run', 'runned', 'berlari'],
  ['say', 'said', 'said', 'sayed', 'berkata'], ['see', 'saw', 'seen', 'seed', 'melihat'],
  ['sell', 'sold', 'sold', 'selled', 'menjual'], ['send', 'sent', 'sent', 'sended', 'mengirim'],
  ['set', 'set', 'set', 'setted', 'memasang; menata'], ['shake', 'shook', 'shaken', 'shaked', 'menggoyang'],
  ['sing', 'sang', 'sung', null, 'bernyanyi'], ['sit', 'sat', 'sat', 'sitted', 'duduk'],
  ['sleep', 'slept', 'slept', 'sleeped', 'tidur'], ['speak', 'spoke', 'spoken', 'speaked', 'berbicara'],
  ['spend', 'spent', 'spent', 'spended', 'menghabiskan'], ['spread', 'spread', 'spread', 'spreaded', 'menyebar'],
  ['stand', 'stood', 'stood', 'standed', 'berdiri'], ['steal', 'stole', 'stolen', 'stealed', 'mencuri'],
  ['swim', 'swam', 'swum', 'swimmed', 'berenang'], ['take', 'took', 'taken', 'taked', 'mengambil; membawa'],
  ['teach', 'taught', 'taught', 'teached', 'mengajar'], ['tell', 'told', 'told', 'telled', 'menceritakan'],
  ['think', 'thought', 'thought', 'thinked', 'berpikir'], ['throw', 'threw', 'thrown', 'throwed', 'melempar'],
  ['understand', 'understood', 'understood', 'understanded', 'memahami'], ['wake', 'woke', 'woken', null, 'bangun'],
  ['wear', 'wore', 'worn', 'weared', 'memakai'], ['win', 'won', 'won', 'winned', 'menang'],
  ['write', 'wrote', 'written', 'writed', 'menulis'],
  // regular
  ['announce', 'announced', 'announced', null, 'mengumumkan'], ['arrive', 'arrived', 'arrived', null, 'tiba'],
  ['attend', 'attended', 'attended', null, 'menghadiri'], ['call', 'called', 'called', null, 'memanggil; menelepon'],
  ['carry', 'carried', 'carried', 'carryed', 'membawa'], ['chant', 'chanted', 'chanted', null, 'meneriakkan yel-yel'],
  ['chase', 'chased', 'chased', null, 'mengejar'], ['chat', 'chatted', 'chatted', 'chated', 'mengobrol'],
  ['check', 'checked', 'checked', null, 'memeriksa'], ['cheer', 'cheered', 'cheered', null, 'menyoraki; mendukung'],
  ['clap', 'clapped', 'clapped', 'claped', 'bertepuk tangan'], ['climb', 'climbed', 'climbed', null, 'memanjat; mendaki'],
  ['close', 'closed', 'closed', null, 'menutup'], ['collect', 'collected', 'collected', null, 'mengumpulkan'],
  ['compete', 'competed', 'competed', null, 'bertanding'], ['cook', 'cooked', 'cooked', null, 'memasak'],
  ['count', 'counted', 'counted', null, 'menghitung'], ['cry', 'cried', 'cried', 'cryed', 'menangis'],
  ['dance', 'danced', 'danced', null, 'menari'], ['decide', 'decided', 'decided', null, 'memutuskan'],
  ['decorate', 'decorated', 'decorated', null, 'menghias'], ['destroy', 'destroyed', 'destroyed', null, 'menghancurkan'],
  ['discuss', 'discussed', 'discussed', null, 'membahas'], ['donate', 'donated', 'donated', null, 'menyumbang'],
  ['drop', 'dropped', 'dropped', 'droped', 'menjatuhkan'], ['enjoy', 'enjoyed', 'enjoyed', 'enjoied', 'menikmati'],
  ['erupt', 'erupted', 'erupted', null, 'meletus'], ['explain', 'explained', 'explained', null, 'menjelaskan'],
  ['fill', 'filled', 'filled', null, 'mengisi; memenuhi'], ['flood', 'flooded', 'flooded', null, 'membanjiri'],
  ['gather', 'gathered', 'gathered', null, 'berkumpul'], ['happen', 'happened', 'happened', null, 'terjadi'],
  ['help', 'helped', 'helped', null, 'membantu'], ['hurry', 'hurried', 'hurried', 'hurryed', 'bergegas'],
  ['join', 'joined', 'joined', null, 'bergabung; ikut'], ['jump', 'jumped', 'jumped', null, 'melompat'],
  ['laugh', 'laughed', 'laughed', null, 'tertawa'], ['learn', 'learned', 'learned', null, 'belajar'],
  ['listen', 'listened', 'listened', null, 'mendengarkan'], ['move', 'moved', 'moved', null, 'pindah; bergerak'],
  ['open', 'opened', 'opened', null, 'membuka'], ['pass', 'passed', 'passed', null, 'mengoper; melewati'],
  ['perform', 'performed', 'performed', null, 'tampil'], ['pick', 'picked', 'picked', null, 'memetik; menjemput'],
  ['plan', 'planned', 'planned', 'planed', 'merencanakan'], ['play', 'played', 'played', null, 'bermain; memainkan'],
  ['prepare', 'prepared', 'prepared', null, 'menyiapkan'], ['score', 'scored', 'scored', null, 'mencetak gol'],
  ['shout', 'shouted', 'shouted', null, 'berteriak'], ['smile', 'smiled', 'smiled', null, 'tersenyum'],
  ['start', 'started', 'started', null, 'memulai'], ['stay', 'stayed', 'stayed', null, 'tinggal; menginap'],
  ['stop', 'stopped', 'stopped', 'stoped', 'berhenti'], ['study', 'studied', 'studied', 'studyed', 'belajar'],
  ['talk', 'talked', 'talked', null, 'berbicara'], ['try', 'tried', 'tried', 'tryed', 'mencoba'],
  ['turn', 'turned', 'turned', null, 'berubah; berbelok'], ['visit', 'visited', 'visited', null, 'mengunjungi'],
  ['wait', 'waited', 'waited', null, 'menunggu'], ['walk', 'walked', 'walked', null, 'berjalan'],
  ['watch', 'watched', 'watched', null, 'menonton'],
];
const VERBS = {};
VERB_ROWS.forEach(([b, p, pp, x, id]) => {
  VERBS[b] = { b, p, pp, x, id, irr: p !== b + 'ed' && p !== b + 'd' && !/ied$/.test(p) && !(p.length === b.length + 3 && p.endsWith(b.slice(-1) + 'ed')) };
});
const DOUBLE = new Set(['stop', 'run', 'swim', 'sit', 'get', 'put', 'cut', 'plan', 'shop', 'hit', 'begin', 'win', 'chat', 'drop', 'clap', 'set', 'dig', 'forget']);
function ingForm(b) {
  if (b === 'lie' || b === 'die') return b[0] + 'ying';
  if (/ie$/.test(b)) return b.slice(0, -2) + 'ying';
  if (/(ee|ye|oe)$/.test(b)) return b + 'ing';
  if (/e$/.test(b) && b !== 'be') return b.slice(0, -1) + 'ing';
  if (DOUBLE.has(b)) return b + b.slice(-1) + 'ing';
  return b + 'ing';
}
function sForm(b) {
  if (b === 'have') return 'has';
  if (b === 'do' || b === 'go') return b + 'es';
  if (/(s|sh|ch|x|z)$/.test(b)) return b + 'es';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ies';
  return b + 's';
}
function spellRule(v) {
  if (/ied$/.test(v.p)) return `Konsonan + y → ganti y dengan -ied (${v.b} → ${v.p}).`;
  if (v.p.length === v.b.length + 3) return `Kata pendek berpola konsonan-vokal-konsonan: gandakan huruf terakhir (${v.b} → ${v.p}).`;
  if (/[aeiou]y$/.test(v.b)) return `Vokal + y → cukup tambah -ed (${v.b} → ${v.p}).`;
  return `Ejaan yang benar: ${v.b} → ${v.p}.`;
}
/* three lane options for the rhythm game: the V2 and two traps, each with an Indonesian "why" */
function beatOptions(b) {
  const v = VERBS[b];
  const cands = [];
  if (v.x) cands.push({ w: v.x, why: v.irr ? `“${v.x}” tidak ada. ${v.b} adalah irregular verb: ${v.b} → ${v.p}.` : `“${v.x}” salah eja. ${spellRule(v)}` });
  if (v.pp !== v.p) cands.push({ w: v.pp, why: `“${v.pp}” adalah V3 (past participle), dipakai setelah have/has/had. V2-nya: ${v.p}.` });
  const extra = shuffle([
    { w: ingForm(v.b), why: `“${ingForm(v.b)}” adalah bentuk -ing. Untuk past continuous perlu was/were (was ${ingForm(v.b)}).` },
    { w: sForm(v.b), why: `“${sForm(v.b)}” adalah simple present (he/she/it), bukan bentuk lampau.` },
    { w: v.b, why: `“${v.b}” adalah bentuk dasar (V1), bukan bentuk lampau (V2).` },
  ]);
  const seen = new Set([v.p]);
  const out = [{ w: v.p, ok: true, why: '' }];
  [...cands, ...extra].forEach((c) => { if (out.length < 3 && !seen.has(c.w)) { seen.add(c.w); out.push(Object.assign({ ok: false }, c)); } });
  return shuffle(out);
}

/* ---------- time connectors (role decides which ones are wrong in the connector quiz) ---------- */
const CONNECTORS = {
  'First,': 'start', 'At first,': 'start', 'First of all,': 'start', 'In the beginning,': 'start',
  'Then,': 'middle', 'After that,': 'middle', 'Next,': 'middle', 'Later,': 'middle', 'Afterwards,': 'middle',
  'Finally,': 'end', 'In the end,': 'end', 'At last,': 'end', 'At the end of the day,': 'end',
};
const ROLE_ID = {
  start: 'dipakai untuk peristiwa PERTAMA',
  middle: 'dipakai untuk peristiwa di TENGAH urutan (sesudah peristiwa sebelumnya)',
  end: 'dipakai untuk peristiwa TERAKHIR',
};
const CONN_WORDS = ['at the end of the day', 'the next morning', 'the next day', 'the following day', 'in the following months', 'first of all', 'after that', 'in the end', 'at last', 'at first', 'in the beginning',
  'soon after', 'just before', 'later that day', 'that evening', 'that night', 'in the morning', 'in the afternoon', 'in the evening', 'at noon', 'on the last day', 'on the first day',
  'first', 'then', 'next', 'later', 'afterwards', 'finally', 'meanwhile', 'suddenly', 'when', 'while', 'before', 'after', 'eventually', 'soon'];

/* ---------- language lexicon for the highlighter & checker ---------- */
const PAST_IRREG = new Set(['was', 'were', 'had', 'did', 'could', 'would', 'got', 'went']);
Object.values(VERBS).forEach((v) => PAST_IRREG.add(v.p));
const NOT_PAST = new Set(['feed', 'speed', 'seed', 'red', 'bed', 'shed', 'hundred', 'sacred', 'naked', 'wicked', 'weed', 'bleed', 'breed', 'proceed', 'succeed', 'indeed', 'embed']);
const PRON = new Set(['i', 'we', 'my', 'our', 'me', 'us', 'mine', 'ours', 'myself', 'ourselves']);
const FEEL = new Set(['happy', 'happiest', 'proud', 'tired', 'tiring', 'exhausted', 'exhausting', 'exciting', 'excited', 'unforgettable', 'memorable', 'amazing', 'fun', 'great', 'best', 'worst',
  'glad', 'sad', 'grateful', 'thankful', 'relieved', 'nervous', 'scared', 'love', 'loved', 'enjoyed', 'wonderful', 'awesome', 'fantastic', 'incredible', 'strange', 'strangest', 'weird', 'funny',
  'lesson', 'learned', 'learnt', 'remember', 'forget', 'meaningful', 'special', 'beautiful', 'terrible', 'powerful', 'tragic', 'important', 'reminds', 'remind', 'reminded', 'inspiring', 'inspired',
  'satisfied', 'worth', 'touched', 'deadliest', 'proudly', 'honour', 'honor', 'unity', 'regret', 'miss', 'hope', 'shocked', 'surprised', 'embarrassed', 'brave', 'cool', 'crazy', 'epic', 'unbelievable', 'unique', 'perfect']);
const TIME_W = new Set(['yesterday', 'last', 'ago', 'morning', 'afternoon', 'evening', 'night', 'weekend', 'holiday', 'holidays', 'during', 'year', 'week', 'month', 'day', 'today', 'tonight',
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
  'a.m', 'p.m', 'am', 'pm', "o'clock", 'noon', 'midnight', 'semester', 'century']);
const PRES_SLIP = new Set(['is', 'am', 'are', 'has', 'does', 'goes', 'will']);
const SLANG = ['gonna', 'wanna', 'gotta', 'lol', 'lmao', 'btw', 'bgt', 'banget', 'gak', 'nggak', 'ga', 'dong', 'sih', 'wkwk', 'wkwkwk', 'idk', 'omg', 'tbh', 'u', 'ur', 'pls', 'bcs', 'coz', 'cuz'];
const PRES_SET = new Set();
Object.values(VERBS).forEach((v) => { if (v.b !== 'read' && v.b !== 'put') PRES_SET.add(sForm(v.b)); });

function isPast(w) {
  const lw = w.toLowerCase();
  if (PAST_IRREG.has(lw)) return true;
  return lw.length > 4 && /ed$/.test(lw) && !NOT_PAST.has(lw);
}
function classify(w) {
  const lw = w.toLowerCase();
  if (isPast(lw)) return 'past';
  if (PRON.has(lw)) return 'pron';
  if (FEEL.has(lw)) return 'feel';
  if (PRES_SLIP.has(lw) || PRES_SET.has(lw)) return 'pres';
  return '';
}
const HL = {
  conn: { icon: '⏱️', name: 'Time connector' },
  past: { icon: '⏪', name: 'Past tense verb' },
  pron: { icon: '🙋', name: 'First person' },
  feel: { icon: '💖', name: 'Feeling / comment' },
  pres: { icon: '⚠️', name: 'Present/future (check!)' },
};
const CONN_RE = new RegExp(`\\b(${CONN_WORDS.slice().sort((a, b) => b.length - a.length).map(escRe).join('|')})\\b|[A-Za-z][A-Za-z'’]*`, 'gi');
/* colour-highlight the language features of a recount sentence */
function hiText(t) {
  t = Rich.plain(t);
  let out = '', last = 0;
  t.replace(CONN_RE, (m, conn, idx) => {
    out += esc(t.slice(last, idx)); last = idx + m.length;
    const cls = conn ? 'conn' : classify(m);
    out += cls ? `<mark class="hl hl-${cls}">${esc(m)}</mark>` : esc(m);
    return m;
  });
  return out + esc(t.slice(last));
}
function hlLegend(keys = Object.keys(HL)) { return keys.map((k) => `<span class="hl hl-${k}">${HL[k].icon} ${HL[k].name}</span>`).join(''); }

/* ---------- the caption checker (rule-based) ----------
   kind 'reo' = reorientation, 'ori' = orientation; mem.kind 'factual' relaxes first person */
const MONTH_DAY = new Set(['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'morning', 'afternoon', 'evening', 'night', 'the', 'a', 'an', 'time', 'year', 'week', 'day', 'end', 'first', 'last']);
function hasPlace(t) {
  const re = /\b(at|in|to|near|inside|around|from|on)\s+(?:the\s+|my\s+|our\s+|a\s+|his\s+|her\s+)?([A-Za-z][A-Za-z-]+)/gi;
  let m;
  while ((m = re.exec(t))) { const w = m[2].toLowerCase(); if (!MONTH_DAY.has(w) && !TIME_W.has(w) && !/^\d/.test(w)) return true; }
  return false;
}
function hasTime(t) {
  const ws = words(t).map(norm);
  return ws.some((w) => TIME_W.has(w)) || /\b(1[0-9]{3}|20[0-9]{2})\b/.test(t) || /\b\d{1,2}(:\d\d)?\s?(a\.m\.|p\.m\.)/i.test(t) || /\b(on|in)\s+\d/i.test(t);
}
function checkCaption(text, mem) {
  const t = Rich.plain(text).trim();
  const ws = words(t), lw = ws.map(norm);
  const kind = mem.post.kind, factual = mem.kind === 'factual';
  const checks = [];
  const add = (ok, label, tip) => checks.push({ ok: !!ok, label, tip });
  add(ws.length >= 8 && ws.length <= 50, 'Length: 8–50 words', `Tulis 1–2 kalimat lengkap (sekarang ${ws.length} kata).`);
  add(/^["'“‘]?[A-Z0-9]/.test(t) && /[.!]["'”’]?$/.test(t), 'Capital letter at the start, full stop at the end', 'Awali dengan huruf kapital dan akhiri dengan titik (.) atau tanda seru (!).');
  add(lw.some((w) => isPast(w)), 'Simple past tense (went, felt, was, joined…)', 'Recount menceritakan masa lalu: pakai minimal satu kata kerja bentuk lampau (V2).');
  if (factual) add(/\s[A-Z][a-z]/.test(t.slice(1)) || /\d/.test(t), 'Specific participants or facts (names, places, dates, numbers)', 'Factual recount menyebut partisipan dan fakta yang spesifik: nama tokoh, tempat, tanggal, atau angka.');
  else add(lw.some((w) => PRON.has(w)), 'First person (I / we / my / our)', 'Personal recount ditulis dari sudut pandang orang pertama: I, we, my, our.');
  if (kind === 'reo') add(lw.some((w) => FEEL.has(w)) || /\b(will never|will always)\b/i.test(t), 'A closing comment or feeling (proud, unforgettable, I learned…)', 'Reorientation berisi komentar/perasaan/pelajaran: It was unforgettable… I felt proud… I learned that…');
  else {
    add(hasTime(t), 'WHEN: a time expression (Last Sunday, On 17 August…)', 'Orientation harus menjawab KAPAN: last week, on Monday, in 2024, yesterday morning…');
    add(hasPlace(t), 'WHERE: a place (at school, in Yogyakarta…)', 'Orientation harus menjawab DI MANA: at school, in Yogyakarta, to the beach…');
  }
  const lower = t.toLowerCase();
  add(mem.post.keys.some((k) => lower.includes(k.toLowerCase())), 'Stays on this memory', `Sebutkan topik memori ini (misalnya: ${mem.post.keys.slice(0, 3).join(', ')}).`);
  add(!lw.some((w) => SLANG.includes(w)), 'Standard English (no gonna, lol, bgt…)', 'Hindari slang/singkatan chat: gonna, wanna, lol, btw, bgt, gak.');
  const passed = checks.filter((c) => c.ok).length;
  return { checks, passed, total: checks.length };
}

/* ---------- generic comments for the comment section ---------- */
const FANS = [
  ['dita.wp', '🐰'], ['bagas_rx', '🦁'], ['cindy.lou', '🌷'], ['fajar.gk', '🧤'], ['kevin.jpeg', '🐢'], ['aul.ia', '🍓'], ['yoga.mp4', '🎧'], ['tari.ss', '🌙'],
];
const GENERIC_COMMENTS = {
  high: ['this caption is SO well written 😭👏', 'the storytelling >>> 🔥', 'felt like I was there fr', 'english teacher would be proud ngl 📚', 'perfect order, perfect vibes ✨'],
  mid: ['nice dump! 📸', 'aww this is cute 🥹', 'the 3rd pic 😂', 'love this memory 💜'],
  low: ['wait what happened first? 😅', 'the order is a bit confusing lol', 'cute pics tho 📸'],
};

/* ---------- glossary (Word Bank key terms) ---------- */
const GLOSSARY = {
  'recount': { d: 'A text that retells past events in the order they happened.', id: 'teks recount; menceritakan kembali kejadian masa lalu', ex: 'My recount is about our study tour.' },
  'orientation': { d: 'The opening of a recount: who, where and when.', id: 'pengenalan (siapa, di mana, kapan)', ex: 'The orientation tells the reader who was there.' },
  'event': { d: 'Something that happened; in a recount, events are told in time order.', id: 'peristiwa; kejadian', ex: 'The first event was the flag ceremony.' },
  'reorientation': { d: 'The closing of a recount: a personal comment, feeling or summary.', id: 'penutup (komentar/perasaan)', ex: 'In the reorientation, I said how proud I felt.' },
  'connector': { d: 'A word or phrase that links ideas, e.g. first, then, after that.', id: 'kata penghubung', ex: '“After that” is a time connector.' },
  'simple past': { d: 'The tense for finished actions in the past: went, played, saw.', id: 'kala lampau sederhana', ex: 'We visited Borobudur. (simple past)' },
  'past continuous': { d: 'was/were + verb-ing: an action in progress in the past.', id: 'kala lampau berlangsung', ex: 'While we were singing, the lights went out.' },
  'irregular verb': { d: 'A verb whose past form does not end in -ed.', id: 'kata kerja tidak beraturan', ex: 'go → went is an irregular verb.' },
  'participant': { d: 'A person or thing that takes part in the events.', id: 'partisipan; pelaku', ex: 'The participants were my class and our teacher.' },
  'caption': { d: 'A short text that goes with a photo or a post.', id: 'keterangan foto', ex: 'I wrote a long caption for my photo dump.' },
  'photo dump': { d: 'A post with many photos from one day or event.', id: 'unggahan banyak foto sekaligus', ex: 'She posted a photo dump from the trip.' },
};

/* ---------- handbook (Indonesian) ---------- */
function verbTable() {
  const irr = Object.values(VERBS).filter((v) => v.irr).sort((a, b) => a.b.localeCompare(b.b));
  return `<table class="hb-t vt"><tr><th>V1</th><th>V2 (past)</th><th>V3</th><th>Arti</th></tr>${irr.map((v) => `<tr><td>${v.b}</td><td><b>${v.p}</b></td><td>${v.pp}</td><td>${esc(v.id)}</td></tr>`).join('')}</table>`;
}
const HANDBOOK = [
  {
    id: 'what', icon: '📸', title: 'Apa itu Recount?',
    html: `<p><b>Recount text</b> adalah teks yang <b>menceritakan kembali peristiwa atau pengalaman di masa lalu</b> secara berurutan. Fungsi sosialnya: <b>memberi informasi</b> atau <b>menghibur</b> pembaca.</p>
      <div class="hb-box"><b>Tiga jenis recount</b><br>
      🙋 <b>Personal recount</b> – pengalaman pribadi penulis (hari pertama MPLS, study tour, kemah). Memakai <i>I / we</i> dan perasaan pribadi.<br>
      📰 <b>Factual recount</b> – peristiwa nyata/sejarah yang dilaporkan secara akurat (letusan Krakatau 1883, Sumpah Pemuda 1928, berita kecelakaan). Biasanya orang ketiga, dengan tanggal, tempat, dan angka yang tepat.<br>
      🌀 <b>Imaginative recount</b> – pengalaman khayalan yang ditulis seolah-olah benar terjadi (“the day I woke up as my cat”). Tetap urut waktu dan logis di dalam dunia ceritanya.</div>
      <div class="hb-box"><b>Recount vs Narrative</b><br>Recount hanya <b>urutan peristiwa</b> (tidak ada konflik utama). Narrative punya <b>complication</b> (masalah) dan <b>resolution</b> (penyelesaian).</div>
      <p>Di dunia nyata recount muncul sebagai caption <i>photo dump</i>, diary, laporan kegiatan, berita, biografi singkat, dan <i>story time</i> di media sosial.</p>`,
  },
  {
    id: 'structure', icon: '🧱', title: 'Generic Structure',
    html: `<table class="hb-t"><tr><th>Bagian</th><th>Isi</th><th>Contoh</th></tr>
      <tr><td><b class="tag tag-o">Orientation</b></td><td>Pengenalan: <b>who</b> (siapa), <b>where</b> (di mana), <b>when</b> (kapan), kadang <b>what</b> (kegiatan apa).</td><td><i>Last Sunday, my family and I went to Pangandaran Beach.</i></td></tr>
      <tr><td><b class="tag tag-e">Events</b></td><td>Rangkaian peristiwa <b>sesuai urutan waktu</b>, biasanya diawali time connector.</td><td><i>First, we… Then, we… After that,… </i></td></tr>
      <tr><td><b class="tag tag-r">Reorientation</b></td><td>Penutup: <b>komentar pribadi, perasaan, kesan, atau pelajaran</b>. (Opsional, tetapi membuat teks terasa selesai.)</td><td><i>It was a tiring but unforgettable day.</i></td></tr></table>
      <p>⚠️ Reorientation <b>bukan</b> peristiwa baru. Kalimat yang tidak berhubungan dengan cerita (misalnya fakta umum yang tidak terjadi hari itu) sebaiknya dihapus.</p>`,
  },
  {
    id: 'lang', icon: '🔤', title: 'Language Features',
    html: `<ul class="hb-l">
      <li>${hl1('past', 'Simple past tense')} – untuk peristiwa yang sudah selesai: <i>We <u>arrived</u> at 7 a.m. I <u>felt</u> nervous.</i> Kata kerja beraturan + <b>-ed</b>, tidak beraturan berubah bentuk (go → <b>went</b>).</li>
      <li><b>Past continuous</b> (<i>was/were + V-ing</i>) – kegiatan yang sedang berlangsung di masa lalu, sering dengan <b>when/while</b>: <i>While we <u>were eating</u>, it started to rain.</i> (I/he/she/it → <b>was</b>; we/you/they → <b>were</b>)</li>
      <li>${hl1('conn', 'Time connectors')} – mengurutkan peristiwa: <i>first, then, after that, next, later, the next day, finally, at 7 a.m., when, while</i>.</li>
      <li><b>Specific participants</b> – pelaku yang jelas: <i>my best friend Nayla, Pak Hendra, the OSIS team, Krakatoa</i>.</li>
      <li>${hl1('pron', 'First person pronouns')} (personal recount): <i>I, we, my, our, me, us</i>. Factual recount memakai orang ketiga: <i>he, she, they, the volcano</i>.</li>
      <li><b>Adverbs of time & place</b> – <i>yesterday, last week, at noon, in the hall, near the river</i>.</li>
      <li><b>Action verbs</b> – kata kerja tindakan: <i>climbed, scored, sold, dug</i>.</li>
      <li>${hl1('feel', 'Feeling / comment words')} di reorientation: <i>unforgettable, proud, exhausted, I learned that…</i></li></ul>
      <div class="hb-box"><b>Awas “tense slip”</b><br>❌ <i>Then we <u>go</u> to the canteen.</i> → ✅ <i>Then we <u>went</u> to the canteen.</i><br>❌ <i>While we <u>was</u> walking…</i> → ✅ <i>While we <u>were</u> walking…</i><br>Boleh: <i>I <u>will</u> never forget that day.</i> (komentar di reorientation tentang sekarang/nanti)</div>`,
  },
  {
    id: 'verbs', icon: '🥁', title: 'Irregular Verbs',
    html: `<p>Di <b>Past Tense Beat</b> kamu harus memilih <b>V2 (past)</b> — bukan V1, bukan V3, bukan bentuk -ing.</p>
      <div class="hb-box"><b>Aturan ejaan kata kerja beraturan (regular)</b><br>• Biasa: + <b>-ed</b> (walk → walked)<br>• Berakhiran -e: + <b>-d</b> (arrive → arrived)<br>• Konsonan + y: y → <b>-ied</b> (try → tried, carry → carried)<br>• Vokal + y: + <b>-ed</b> (play → played, enjoy → enjoyed)<br>• Konsonan-vokal-konsonan pendek: gandakan huruf akhir (stop → stopped, plan → planned)</div>
      <div class="hb-box"><b>Jebakan umum</b><br>❌ <i>goed, buyed, eated, falled</i> → ✅ <i>went, bought, ate, fell</i><br>❌ <i>I gone</i> (V3 tanpa have) → ✅ <i>I went</i> / <i>I have gone</i></div>
      ${verbTable()}`,
  },
  {
    id: 'connectors', icon: '⏱️', title: 'Time Connectors',
    html: `<table class="hb-t"><tr><th>Fungsi</th><th>Contoh</th></tr>
      <tr><td>Awal</td><td><i>First, / At first, / First of all, / In the beginning,</i></td></tr>
      <tr><td>Tengah</td><td><i>Then, / After that, / Next, / Later, / Afterwards, / After lunch, / Soon after,</i></td></tr>
      <tr><td>Akhir</td><td><i>Finally, / In the end, / At last, / At the end of the day,</i></td></tr>
      <tr><td>Waktu spesifik</td><td><i>At 6 a.m., / At noon, / That evening, / The next day, / On 27 August,</i></td></tr>
      <tr><td>Bersamaan</td><td><i>When</i> + simple past (aksi singkat), <i>While</i> + past continuous (aksi berlangsung):<br><i>While I was selling cireng, a vlogger stopped by.</i></td></tr></table>
      <p>💡 Di <b>Camera Roll</b>, connector adalah petunjuk urutan foto. <i>Finally</i> tidak mungkin di tengah; <i>The next day</i> pasti sesudah kejadian hari sebelumnya.</p>`,
  },
  {
    id: 'tips', icon: '✍️', title: 'Tips Menulis Caption',
    html: `<div class="hb-box"><b>Checklist ORIENTATION</b><br>✅ WHO: <i>I, my class, Nayla…</i><br>✅ WHERE: <i>at school, in Yogyakarta…</i><br>✅ WHEN: <i>last Saturday, on 17 August…</i><br>✅ Simple past: <i>went, joined, had…</i><br>Contoh: <i>Last Saturday, my class and I joined a charity bazaar at school.</i></div>
      <div class="hb-box"><b>Checklist REORIENTATION</b><br>✅ Komentar/perasaan: <i>unforgettable, proud, exhausted but happy</i><br>✅ Boleh pelajaran: <i>I learned that…</i><br>✅ Tidak menambah peristiwa baru<br>Contoh: <i>It was exhausting, but I felt proud of my class.</i></div>
      <div class="hb-box"><b>Glitch yang sering muncul</b><br>⏪ Tense slip (present/future di tengah cerita)<br>⏱️ Connector salah (<i>Finally</i> untuk peristiwa pertama)<br>🔀 Peristiwa di posisi yang salah<br>🗑️ Kalimat yang tidak relevan dengan cerita</div>
      <p>Hindari slang chat (<i>gonna, lol, bgt</i>) dan jangan lupa huruf kapital + titik.</p>`,
  },
  {
    id: 'example', icon: '📄', title: 'Contoh Teks',
    html: `<h4>Personal recount: A Day at Pangandaran Beach</h4>
      <p><span class="tag tag-o">Orientation</span> ${hiText('Last Sunday, my family and I went to Pangandaran Beach in West Java.')}</p>
      <p><span class="tag tag-e">Event 1</span> ${hiText('First, we left home at 5 a.m. and arrived at the beach before lunch.')}</p>
      <p><span class="tag tag-e">Event 2</span> ${hiText('Then, my brother and I swam in the sea while our parents were resting under a tree.')}</p>
      <p><span class="tag tag-e">Event 3</span> ${hiText('After that, we took a glass-bottom boat and saw colourful fish.')}</p>
      <p><span class="tag tag-e">Event 4</span> ${hiText('Finally, we watched the sunset and ate grilled fish at a small warung.')}</p>
      <p><span class="tag tag-r">Reorientation</span> ${hiText('It was a tiring trip, but I felt really happy and relaxed.')}</p>
      <div class="lx-legend">${hlLegend(['conn', 'past', 'pron', 'feel'])}</div>
      <h4>Factual recount (orang ketiga)</h4>
      <p><span class="tag tag-o">Orientation</span> <i>On 26 December 2004, a powerful earthquake struck off the coast of Aceh.</i><br><span class="tag tag-e">Events</span> <i>Soon after, huge tsunami waves hit the coast… In the following weeks, volunteers from many countries arrived…</i><br><span class="tag tag-r">Reorientation</span> <i>Today, the disaster reminds us how important early warning systems are.</i></p>`,
  },
];
function hl1(k, label) { return `<span class="hl hl-${k}">${label}</span>`; }
