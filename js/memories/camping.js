'use strict';
/* Tier 1 · Personal recount · Pramuka camping in the rain */
MEMORIES.push({
  id: 'camping', tier: 1, kind: 'personal', icon: '⛺', color: '#22c55e', color2: '#0ea5e9',
  title: 'Pramuka Camp in the Rain', titleId: 'Kemah Pramuka saat hujan', hashtag: '#RainyCamp', date: '9 Mar 2024',
  intro: 'A two-day scout camp that turned into a water park. Dimas sent a voice note, but he remembers one thing differently…',
  introId: 'Kemah pramuka dua hari yang berubah jadi kolam renang. Dimas mengirim voice note, tetapi ia mengingat satu hal secara berbeda…',
  flow: ['tag', 'roll', 'glitch', 'beat', 'voice', 'post'],
  ori: {
    t: 'Last weekend, I joined a two-day Pramuka camp at the Sukamaju campground with my scout troop.',
    tr: 'Akhir pekan lalu, aku mengikuti kemah Pramuka dua hari di bumi perkemahan Sukamaju bersama reguku.',
    who: ['I', 'my scout troop'], where: 'at the Sukamaju campground', when: 'Last weekend',
  },
  events: [
    { c: 'First,', t: 'First, we put up our tents next to the river, and Kak Bayu, our scout leader, checked every rope.', tr: 'Pertama, kami mendirikan tenda di dekat sungai, dan Kak Bayu, pembina pramuka kami, memeriksa setiap tali.', pic: '🏕️🪢', time: '08:00' },
    { c: 'In the afternoon,', t: 'In the afternoon, it suddenly started to rain heavily, and water [[flooded|flood]] our tent.', tr: 'Sore harinya, tiba-tiba turun hujan deras, dan air membanjiri tenda kami.', pic: '🌧️⛺', time: '15:00' },
    { c: 'Then,', t: 'Then, we quickly dug a small [[ditch]] around the tent while the rain was still falling.', tr: 'Lalu, kami cepat-cepat menggali parit kecil di sekeliling tenda sementara hujan masih turun.', pic: '⛏️💦', time: '15:20' },
    { c: 'That night,', t: 'That night, the [[campfire]] was cancelled, so we sang songs and told ghost stories in the hall.', tr: 'Malam itu, api unggun dibatalkan, jadi kami bernyanyi dan bercerita hantu di aula.', pic: '🎸👻', time: '20:00' },
    { c: 'The next morning,', t: 'The next morning, the sun came out, and we hung our wet clothes on the [[fence]].', tr: 'Keesokan paginya, matahari muncul, dan kami menjemur pakaian basah di pagar.', pic: '☀️👕', time: '06:30' },
  ],
  reo: { t: 'Although we were wet and cold, it was the most memorable camp ever, and I learned to stay calm in difficult situations.', tr: 'Walaupun kami basah dan kedinginan, itu kemah paling berkesan, dan aku belajar untuk tetap tenang dalam situasi sulit.' },
  irr: { t: 'My favourite K-drama released a new season last month.', at: 2, why: 'Drama Korea favoritmu tidak berhubungan dengan kemah. Kalimat ini tidak menceritakan kejadian di perkemahan.' },
  swap: { from: 4, to: 1, why: '“The next morning” adalah keesokan hari. Peristiwa ini harus terjadi sesudah malam di aula.' },
  glitch: [
    { t: 'Then, we quickly digged a small ditch around the tent while the rain was still falling.', bad: 'digged', fix: 'dug', opts: ['dug', 'digging', 'digs'], why: 'dig adalah irregular verb: dig → dug. “digged” tidak ada.' },
    { t: 'In the afternoon, it suddenly starts to rain heavily, and water flooded our tent.', bad: 'starts', fix: 'started', opts: ['started', 'will start', 'starting'], why: 'Tense slip! Peristiwa masa lalu: start → started.' },
    { t: 'That night, the campfire was cancelled, so we sing songs and told ghost stories in the hall.', bad: 'sing', fix: 'sang', opts: ['sang', 'sung', 'sings'], why: 'sing → sang (V2). “sung” adalah V3 dan perlu have/had.' },
  ],
  verbs: ['join', 'put', 'check', 'start', 'flood', 'dig', 'sing', 'tell', 'come', 'hang', 'learn', 'hold'],
  voice: {
    from: 'Dimas', av: '🐸', g: 'm',
    t: 'Bro, that camp was crazy! Remember when the rain started at around three in the afternoon? Our tent was full of water in like five minutes. Kak Bayu helped us dig the ditch, and Salsa held the torch for us. At night, we still had a small campfire next to the hall and told ghost stories. And the next morning, I found a frog in my shoe!',
    tr: 'Bro, kemah itu gila! Ingat waktu hujan mulai sekitar jam tiga sore? Tenda kita penuh air cuma dalam lima menit. Kak Bayu membantu kita menggali parit, dan Salsa memegang senter untuk kita. Malamnya, kita tetap bikin api unggun kecil di samping aula dan cerita hantu. Dan besok paginya, aku menemukan katak di sepatuku!',
    qs: [
      { q: 'What time did the rain start?', tr: 'Jam berapa hujan mulai?', a: 'At around 3 p.m.', opts: ['At around 3 p.m.', 'At around 3 a.m.', 'At around 5 p.m.'], why: 'Dimas berkata: “the rain started at around three in the afternoon”.' },
      { q: 'Who held the torch?', tr: 'Siapa yang memegang senter?', a: 'Salsa', opts: ['Salsa', 'Kak Bayu', 'Dimas'], why: '“Salsa held the torch for us.” Kak Bayu membantu menggali parit.' },
      { q: 'Dimas remembered one thing differently from your post. What was it?', tr: 'Dimas mengingat satu hal berbeda dari postinganmu. Apa itu?', a: 'He said you had a campfire, but the campfire was cancelled.', opts: ['He said you had a campfire, but the campfire was cancelled.', 'He said the tents were next to a lake.', 'He said the rain started in the morning.'], why: 'Di postinganmu: “the campfire was cancelled”. Dimas bilang “we still had a small campfire”.', diff: true },
    ],
  },
  post: {
    kind: 'reo', q: 'Write the REORIENTATION for your camping post: how did you feel, or what did you learn?',
    tr: 'Tulis REORIENTATION untuk postingan kemahmu: bagaimana perasaanmu, atau apa yang kamu pelajari?',
    starters: ['Although it rained,', 'It was', 'I felt', 'I learned that', 'I will never forget'],
    keys: ['camp', 'rain', 'tent', 'pramuka', 'scout', 'weekend'],
  },
  vocab: {
    'flood': { d: 'To fill or cover a place with water.', id: 'membanjiri', ex: 'Water flooded our tent.' },
    'ditch': { d: 'A long narrow hole in the ground that carries water away.', id: 'parit', ex: 'We dug a ditch around the tent.' },
    'campfire': { d: 'A fire that people make outdoors when they camp.', id: 'api unggun', ex: 'We sang songs around the campfire.' },
    'fence': { d: 'A wall made of wood or wire around an area.', id: 'pagar', ex: 'We hung our clothes on the fence.' },
    'torch': { d: 'A small electric light that you hold in your hand (US: flashlight).', id: 'senter', ex: 'Salsa held the torch for us.' },
  },
  comments: [['dimas.gg', '🐸', 'the frog in my shoe is still my villain origin story 🐸'], ['kak.bayu', '🏕️', 'Proud of my troop. Strong in the rain! 💪'], ['salsa.xx', '🍰', 'torch girl reporting for duty 🔦']],
});
