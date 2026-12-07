'use strict';
/* Tier 3 · Factual recount · The Youth Pledge (Sumpah Pemuda), 27–28 October 1928 (historically accurate) */
MEMORIES.push({
  id: 'sumpah', tier: 3, kind: 'factual', icon: '📜', color: '#dc2626', color2: '#eab308',
  title: 'The Youth Pledge, 1928', titleId: 'Sumpah Pemuda 1928', hashtag: '#SumpahPemuda', date: '28 Oct 1928',
  intro: 'For Youth Pledge Day, your class makes a factual recount of the Second Youth Congress. Get the dates, places and people exactly right!',
  introId: 'Untuk Hari Sumpah Pemuda, kelasmu membuat recount faktual tentang Kongres Pemuda II. Tanggal, tempat, dan tokohnya harus tepat!',
  flow: ['roll', 'glitch', 'voice', 'tag', 'beat', 'post'],
  ori: {
    t: 'On 27 and 28 October 1928, young people from all over the Dutch East Indies gathered in Batavia for the Second Youth [[Congress]].',
    tr: 'Pada 27 dan 28 Oktober 1928, para pemuda dari seluruh Hindia Belanda berkumpul di Batavia untuk Kongres Pemuda Kedua.',
    who: ['young people from all over the Dutch East Indies'], where: 'in Batavia', when: 'On 27 and 28 October 1928',
  },
  events: [
    { c: 'On the evening of 27 October,', t: 'On the evening of 27 October, the congress opened in a Catholic youth building near Waterlooplein, and Soegondo Djojopoespito led it as [[chairman]].', tr: 'Pada malam 27 Oktober, kongres dibuka di gedung perkumpulan pemuda Katolik dekat Waterlooplein, dan Soegondo Djojopoespito memimpinnya sebagai ketua.', pic: '🏛️🎙️', time: '27 OCT' },
    { c: 'The next morning,', t: 'The next morning, the second session took place in the Oost-Java Bioscoop building, and the speakers discussed education for young people.', tr: 'Keesokan paginya, sesi kedua berlangsung di gedung Oost-Java Bioscoop, dan para pembicara membahas pendidikan bagi kaum muda.', pic: '🎬📚', time: '28 OCT' },
    { c: 'Later that day,', t: 'Later that day, the third session moved to the Indonesische Clubgebouw at Jalan Kramat Raya 106.', tr: 'Kemudian pada hari itu, sesi ketiga pindah ke Indonesische Clubgebouw di Jalan Kramat Raya 106.', pic: '🏠🗺️', time: '28 OCT' },
    { c: 'While Mr. Sunario was speaking,', t: 'While Mr. Sunario was speaking, Muhammad Yamin passed a note with a draft of the [[resolution]] to the chairman.', tr: 'Ketika Mr. Sunario sedang berbicara, Muhammad Yamin menyerahkan secarik kertas berisi rancangan putusan kongres kepada ketua.', pic: '📝🤫', time: '28 OCT' },
    { c: 'Before the congress closed,', t: 'Before the congress closed, Wage Rudolf Supratman played “Indonesia Raya” on his violin without [[lyrics]].', tr: 'Sebelum kongres ditutup, Wage Rudolf Supratman memainkan “Indonesia Raya” dengan biolanya tanpa lirik.', pic: '🎻🎶', time: '28 OCT' },
    { c: 'Finally,', t: 'Finally, the congress read the [[pledge]]: one [[motherland]] and one nation, Indonesia, and the language of unity, Indonesian.', tr: 'Akhirnya, kongres membacakan ikrar: bertumpah darah yang satu dan berbangsa yang satu, Indonesia, serta menjunjung bahasa persatuan, bahasa Indonesia.', pic: '📜✊', time: '28 OCT' },
  ],
  reo: { t: 'The pledge united young people from many different islands, and every 28 October it still reminds us that unity is stronger than our differences.', tr: 'Ikrar itu menyatukan kaum muda dari banyak pulau yang berbeda, dan setiap 28 Oktober ikrar itu masih mengingatkan kita bahwa persatuan lebih kuat daripada perbedaan kita.' },
  irr: { t: 'Jakarta’s MRT started operating in 2019.', at: 3, why: 'MRT Jakarta (2019) tidak berhubungan dengan Kongres Pemuda 1928. Kalimat ini keluar dari topik dan urutan waktu cerita.' },
  swap: { from: 5, to: 1, why: 'Ikrar dibacakan di AKHIR kongres (“Finally”), sesudah semua sesi dan sesudah “Indonesia Raya” diperdengarkan.' },
  glitch: [
    { t: 'Before the congress closed, Wage Rudolf Supratman plays “Indonesia Raya” on his violin without lyrics.', bad: 'plays', fix: 'played', opts: ['played', 'playing', 'will play'], why: 'Tense slip! Peristiwa 1928 → simple past: played.' },
    { t: 'While Mr. Sunario was speak, Muhammad Yamin passed a note with a draft of the resolution to the chairman.', bad: 'speak', fix: 'speaking', opts: ['speaking', 'spoke', 'speaks'], why: 'Past continuous = was + V-ing → was speaking.' },
    { t: 'The next morning, the second session takes place in the Oost-Java Bioscoop building.', bad: 'takes', fix: 'took', opts: ['took', 'taked', 'taken'], why: 'take → took (V2). “taken” adalah V3; “taked” tidak ada.' },
  ],
  verbs: ['gather', 'lead', 'take', 'discuss', 'move', 'speak', 'pass', 'play', 'close', 'read', 'become', 'hold'],
  voice: {
    from: 'Pak Hendra', av: '📚', g: 'm',
    t: 'Good morning, class. A quick voice note about our Youth Pledge project. Remember: the Second Youth Congress took place in Batavia on the twenty-seventh and twenty-eighth of October, nineteen twenty-eight. The chairman was Soegondo Djojopoespito. Muhammad Yamin wrote the draft of the resolution. And before the closing, Wage Rudolf Supratman played Indonesia Raya on the piano.',
    tr: 'Selamat pagi, anak-anak. Voice note singkat tentang proyek Sumpah Pemuda kita. Ingat: Kongres Pemuda Kedua berlangsung di Batavia pada 27 dan 28 Oktober 1928. Ketuanya Soegondo Djojopoespito. Muhammad Yamin menulis rancangan putusan. Dan sebelum penutupan, Wage Rudolf Supratman memainkan Indonesia Raya dengan piano.',
    qs: [
      { q: 'Who was the chairman of the congress?', tr: 'Siapa ketua kongres?', a: 'Soegondo Djojopoespito', opts: ['Soegondo Djojopoespito', 'Muhammad Yamin', 'Wage Rudolf Supratman'], why: 'Pak Hendra berkata: “The chairman was Soegondo Djojopoespito.” Yamin menulis rancangan putusan.' },
      { q: 'Where did the congress take place?', tr: 'Di mana kongres berlangsung?', a: 'In Batavia', opts: ['In Batavia', 'In Bandung', 'In Yogyakarta'], why: '“the Second Youth Congress took place in Batavia” (Batavia = Jakarta sekarang).' },
      { q: 'One detail in the voice note is different from your recount. Which one?', tr: 'Satu detail di voice note berbeda dari recount-mu. Yang mana?', a: 'He said “piano”, but Supratman played the violin.', opts: ['He said “piano”, but Supratman played the violin.', 'He said the congress was in 1945.', 'He said Yamin was the chairman.'], why: 'Recount-mu: “played ‘Indonesia Raya’ on his violin”. W.R. Supratman terkenal dengan biolanya.', diff: true },
    ],
  },
  post: {
    kind: 'reo', q: 'Write the REORIENTATION for this factual recount: why is the Youth Pledge still important today?',
    tr: 'Tulis REORIENTATION untuk recount faktual ini: mengapa Sumpah Pemuda masih penting sampai sekarang?',
    starters: ['Today,', 'The Youth Pledge', 'still reminds us that', 'Every 28 October,'],
    keys: ['pledge', 'sumpah pemuda', 'congress', 'unity', '1928', 'youth', 'october'],
  },
  vocab: {
    'congress': { d: 'A large formal meeting of representatives.', id: 'kongres', ex: 'The Second Youth Congress was held in 1928.' },
    'chairman': { d: 'The person who leads a meeting.', id: 'ketua (rapat)', ex: 'Soegondo led the congress as chairman.' },
    'resolution': { d: 'A formal decision made by a group.', id: 'putusan; resolusi', ex: 'Yamin wrote the draft of the resolution.' },
    'lyrics': { d: 'The words of a song.', id: 'lirik', ex: 'He played the song without lyrics.' },
    'pledge': { d: 'A serious promise.', id: 'ikrar; sumpah', ex: 'The youth read the pledge together.' },
    'motherland': { d: 'The country where you were born and that you love.', id: 'tanah air', ex: 'One motherland, one nation.' },
  },
  comments: [['pak.hendra', '📚', 'Dates, places and names all correct. Superb! 🇮🇩'], ['raka.ftbl', '⚽', 'Yamin passing notes in class but make it historic 📝'], ['salsa.xx', '🍰', 'unity > differences 🤝']],
});
