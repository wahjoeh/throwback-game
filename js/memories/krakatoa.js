'use strict';
/* Tier 3 · Factual recount · The 1883 eruption of Krakatoa (historically accurate) */
MEMORIES.push({
  id: 'krakatoa', tier: 3, kind: 'factual', icon: '🌋', color: '#f97316', color2: '#7f1d1d',
  title: 'Krakatoa, 1883', titleId: 'Letusan Krakatau 1883', hashtag: '#HistoryThrowback', date: '27 Aug 1883',
  intro: 'Your history class asked for an edu-post about the 1883 eruption of Krakatoa. A FACTUAL recount must be accurate, in the third person, with exact dates and places.',
  introId: 'Kelas sejarahmu meminta edu-post tentang letusan Krakatau tahun 1883. Recount FAKTUAL harus akurat, memakai orang ketiga, dengan tanggal dan tempat yang tepat.',
  flow: ['tag', 'roll', 'voice', 'glitch', 'beat', 'post'],
  ori: {
    t: 'In 1883, Krakatoa, a volcanic island in the Sunda Strait between Java and Sumatra, erupted in one of the deadliest volcanic disasters in recorded history.',
    tr: 'Pada tahun 1883, Krakatau, sebuah pulau gunung api di Selat Sunda antara Jawa dan Sumatra, meletus dalam salah satu bencana gunung api paling mematikan dalam sejarah yang tercatat.',
    who: ['Krakatoa, a volcanic island'], where: 'in the Sunda Strait between Java and Sumatra', when: 'In 1883',
  },
  events: [
    { c: 'In May 1883,', t: 'In May 1883, the volcano woke up after about 200 years of rest, and small [[eruptions|eruption]] sent [[ash]] and steam into the sky.', tr: 'Pada Mei 1883, gunung itu “bangun” setelah sekitar 200 tahun beristirahat, dan letusan-letusan kecil mengirimkan abu dan uap ke langit.', pic: '🌋💨', time: 'MAY' },
    { c: 'On the afternoon of 26 August,', t: 'On the afternoon of 26 August, a series of violent eruptions began, and a huge column of ash rose high above the island.', tr: 'Pada sore hari 26 Agustus, serangkaian letusan dahsyat dimulai, dan kolom abu yang sangat besar membubung tinggi di atas pulau.', pic: '🌋🌫️', time: '26 AUG' },
    { c: 'At about 10 a.m. on 27 August,', t: 'At about 10 a.m. on 27 August, the biggest explosion happened, and people heard it nearly 4,800 kilometres away on Rodrigues Island.', tr: 'Sekitar pukul 10.00 tanggal 27 Agustus, ledakan terbesar terjadi, dan orang-orang mendengarnya hampir 4.800 kilometer jauhnya di Pulau Rodrigues.', pic: '💥👂', time: '27 AUG' },
    { c: 'Soon after the explosions,', t: 'Soon after the explosions, giant [[tsunami]] waves more than 30 metres high hit the coasts of Java and Sumatra and destroyed towns such as Anyer and Merak.', tr: 'Tak lama setelah ledakan-ledakan itu, gelombang tsunami raksasa setinggi lebih dari 30 meter menghantam pesisir Jawa dan Sumatra serta menghancurkan kota-kota seperti Anyer dan Merak.', pic: '🌊🏚️', time: '27 AUG' },
    { c: 'In the following months,', t: 'In the following months, ash in the [[atmosphere]] spread around the world, and people in many countries saw unusually red sunsets.', tr: 'Pada bulan-bulan berikutnya, abu di atmosfer menyebar ke seluruh dunia, dan orang-orang di banyak negara melihat matahari terbenam yang luar biasa merah.', pic: '🌅🌍', time: 'LATE 1883' },
  ],
  reo: { t: 'More than 36,000 people lost their lives, and today Krakatoa still reminds us how powerful nature is.', tr: 'Lebih dari 36.000 orang meninggal dunia, dan hingga kini Krakatau masih mengingatkan kita betapa dahsyatnya kekuatan alam.' },
  irr: { t: 'Mount Bromo in East Java is a popular place to watch the sunrise.', at: 2, why: 'Bromo memang gunung api, tetapi tidak ada hubungannya dengan letusan Krakatau 1883. Ini fakta umum (present tense), bukan bagian dari urutan peristiwa.' },
  swap: { from: 2, to: 0, why: 'Ledakan terbesar terjadi pada 27 Agustus, jadi tidak mungkin sebelum aktivitas bulan Mei dan letusan 26 Agustus. Perhatikan tanggalnya!' },
  glitch: [
    { t: 'In May 1883, the volcano wakes up after about 200 years of rest, and small eruptions sent ash and steam into the sky.', bad: 'wakes', fix: 'woke', opts: ['woke', 'waked', 'woken'], why: 'Tense slip! wake → woke (V2). “woken” adalah V3.' },
    { t: 'At about 10 a.m. on 27 August, the biggest explosion happened, and people hear it nearly 4,800 kilometres away.', bad: 'hear', fix: 'heard', opts: ['heard', 'heared', 'hears'], why: 'hear → heard (irregular). “heared” tidak ada.' },
    { t: 'Soon after the explosions, giant tsunami waves hit the coasts of Java and Sumatra and destroy towns such as Anyer.', bad: 'destroy', fix: 'destroyed', opts: ['destroyed', 'destroies', 'destroying'], why: 'destroy (vokal + y) → cukup tambah -ed: destroyed.' },
  ],
  verbs: ['wake', 'send', 'begin', 'rise', 'happen', 'hear', 'hit', 'destroy', 'spread', 'see', 'lose', 'erupt'],
  voice: {
    from: 'Nayla', av: '🐻', g: 'f',
    t: 'Hi! I checked some facts for our history project. The biggest explosion happened on the twenty-seventh of August, eighteen eighty-three, at about ten in the morning. People heard it almost four thousand eight hundred kilometres away! The tsunami waves were more than thirty metres high. Oh, and I read that the strange red sunsets lasted for only one week.',
    tr: 'Hai! Aku sudah mengecek beberapa fakta untuk proyek sejarah kita. Ledakan terbesar terjadi pada 27 Agustus 1883, sekitar pukul sepuluh pagi. Orang-orang mendengarnya hampir 4.800 kilometer jauhnya! Gelombang tsunaminya lebih dari tiga puluh meter. Oh, dan aku baca matahari terbenam merah yang aneh itu hanya berlangsung satu minggu.',
    qs: [
      { q: 'At what time did the biggest explosion happen?', tr: 'Pukul berapa ledakan terbesar terjadi?', a: 'At about 10 a.m.', opts: ['At about 10 a.m.', 'At about 10 p.m.', 'At about 2 p.m.'], why: 'Nayla berkata: “at about ten in the morning”.' },
      { q: 'How high were the tsunami waves?', tr: 'Seberapa tinggi gelombang tsunaminya?', a: 'More than 30 metres', opts: ['More than 30 metres', 'About 13 metres', 'More than 300 metres'], why: '“The tsunami waves were more than thirty metres high.” (thirty = 30)' },
      { q: 'Nayla got one fact wrong. Which one?', tr: 'Nayla salah satu fakta. Yang mana?', a: 'She said the red sunsets lasted one week, but they lasted for months.', opts: ['She said the red sunsets lasted one week, but they lasted for months.', 'She said the explosion was in 1983.', 'She said people heard it 48 kilometres away.'], why: 'Teksmu: “In the following months … people saw unusually red sunsets.” Fenomena itu berlangsung berbulan-bulan, bukan satu minggu.', diff: true },
    ],
  },
  post: {
    kind: 'reo', q: 'Write the REORIENTATION for this factual recount: a closing comment about the impact of the disaster or what it teaches us today.',
    tr: 'Tulis REORIENTATION untuk recount faktual ini: komentar penutup tentang dampak bencana atau pelajarannya bagi kita sekarang.',
    starters: ['More than 36,000 people', 'Today,', 'The eruption reminds us', 'Krakatoa'],
    keys: ['krakatoa', 'krakatau', 'eruption', 'volcano', 'disaster', 'tsunami', '1883'],
  },
  vocab: {
    'eruption': { d: 'When a volcano throws out lava, ash and gas.', id: 'letusan', ex: 'The eruption of Krakatoa was heard far away.' },
    'ash': { d: 'The grey powder that is left after something burns or a volcano erupts.', id: 'abu', ex: 'Ash filled the sky.' },
    'tsunami': { d: 'A very large sea wave caused by an earthquake or eruption.', id: 'tsunami', ex: 'The tsunami destroyed coastal towns.' },
    'atmosphere': { d: 'The layer of gases around the Earth.', id: 'atmosfer', ex: 'Ash in the atmosphere made red sunsets.' },
    'strait': { d: 'A narrow sea passage between two areas of land.', id: 'selat', ex: 'Krakatoa lies in the Sunda Strait.' },
  },
  comments: [['pak.hendra', '📚', 'Accurate and clear. Excellent factual recount! 📜'], ['nayla.rmd', '🐻', 'ok I was wrong about the sunsets 😅 months, not a week'], ['geo.nerd', '🌍', 'it was heard ~4,800 km away?? insane']],
});
