'use strict';
/* Tier 2 · Personal recount (school event) · OSIS charity bazaar */
MEMORIES.push({
  id: 'bazaar', tier: 2, kind: 'personal', icon: '🎪', color: '#f472b6', color2: '#facc15',
  title: 'OSIS Charity Bazaar', titleId: 'Bazar amal OSIS', hashtag: '#BazaarForGood', date: '16 Nov 2024',
  intro: 'Your OSIS team ran a charity bazaar for flood victims. Kak Fira, the OSIS chair, starts with a voice note full of numbers. Listen carefully!',
  introId: 'Tim OSIS-mu mengadakan bazar amal untuk korban banjir. Kak Fira, ketua OSIS, membuka dengan voice note penuh angka. Dengarkan baik-baik!',
  flow: ['voice', 'roll', 'tag', 'beat', 'glitch', 'post'],
  ori: {
    t: 'Last Saturday, I helped my OSIS team run a [[charity]] bazaar in the school yard for flood [[victims|victim]].',
    tr: 'Sabtu lalu, aku membantu tim OSIS-ku mengadakan bazar amal di halaman sekolah untuk korban banjir.',
    who: ['I', 'my OSIS team'], where: 'in the school yard', when: 'Last Saturday',
  },
  events: [
    { c: 'At 6 a.m.,', t: 'At 6 a.m., we set up twelve [[stalls|stall]] and decorated them with balloons and banners.', tr: 'Pukul 06.00, kami mendirikan dua belas stan dan menghiasnya dengan balon dan spanduk.', pic: '🎪🎈', time: '06:00' },
    { c: 'At 8 a.m.,', t: 'At 8 a.m., the gate opened, and parents, teachers and students quickly filled the yard.', tr: 'Pukul 08.00, gerbang dibuka, dan orang tua, guru, serta siswa dengan cepat memenuhi halaman.', pic: '🚪👨‍👩‍👧', time: '08:00' },
    { c: 'Then,', t: 'Then, while I was selling cireng at our stall, a food [[vlogger]] stopped by and bought ten portions.', tr: 'Lalu, ketika aku sedang menjual cireng di stan kami, seorang vlogger makanan mampir dan membeli sepuluh porsi.', pic: '🥟📹', time: '09:30' },
    { c: 'In the afternoon,', t: 'In the afternoon, the music club performed on a small stage, and many visitors [[donated|donate]] money during the show.', tr: 'Siang harinya, klub musik tampil di panggung kecil, dan banyak pengunjung menyumbangkan uang selama pertunjukan.', pic: '🎸💸', time: '13:00' },
    { c: 'At the end of the day,', t: 'At the end of the day, we counted the money and collected 8.5 million rupiah for the flood victims.', tr: 'Di penghujung hari, kami menghitung uang dan berhasil mengumpulkan 8,5 juta rupiah untuk korban banjir.', pic: '💰📦', time: '16:00' },
  ],
  reo: { t: 'I felt exhausted but very happy because our small effort helped people who really needed it.', tr: 'Aku merasa sangat lelah tetapi sangat bahagia karena usaha kecil kami membantu orang-orang yang benar-benar membutuhkannya.' },
  irr: { t: 'The capital city of Australia is Canberra, not Sydney.', at: 3, why: 'Fakta tentang ibu kota Australia tidak berhubungan dengan bazar amal. Lagi pula, ini fakta umum (present tense), bukan peristiwa hari itu.' },
  swap: { from: 1, to: 3, why: 'Gerbang dibuka pukul 08.00, sebelum kamu berjualan cireng dan sebelum pertunjukan siang. Lihat jam pada setiap kalimat!' },
  glitch: [
    { t: 'At 6 a.m., we setted up twelve stalls and decorated them with balloons and banners.', bad: 'setted', fix: 'set', opts: ['set', 'sat', 'sets'], why: 'set – set – set (bentuknya sama). “sat” adalah V2 dari sit (duduk).' },
    { t: 'Then, while I was selling cireng at our stall, a food vlogger stopped by and buy ten portions.', bad: 'buy', fix: 'bought', opts: ['bought', 'buyed', 'brought'], why: 'buy → bought. “brought” adalah V2 dari bring.' },
    { t: 'In the afternoon, the music club will perform on a small stage, and many visitors donated money.', bad: 'will perform', fix: 'performed', opts: ['performed', 'performs', 'is performing'], why: 'Tense slip ke future! Ini sudah terjadi: performed.' },
  ],
  verbs: ['help', 'set', 'decorate', 'open', 'fill', 'sell', 'stop', 'buy', 'perform', 'donate', 'count', 'collect'],
  voice: {
    from: 'Kak Fira', av: '🌸', g: 'f',
    t: 'Hi! Thank you so much for helping at the bazaar yesterday. Here are the final numbers for your post. We set up fifteen stalls at six in the morning, and we opened the gate at eight. By ten o’clock, your cireng was already sold out! The music club played for about two hours. In total, we collected eight and a half million rupiah, and we will send it to the village on Monday.',
    tr: 'Hai! Terima kasih banyak sudah membantu di bazar kemarin. Ini angka akhirnya untuk postinganmu. Kita mendirikan lima belas stan jam enam pagi, dan membuka gerbang jam delapan. Jam sepuluh, cireng-mu sudah habis terjual! Klub musik tampil sekitar dua jam. Totalnya kita mengumpulkan delapan setengah juta rupiah, dan kita akan mengirimnya ke desa itu hari Senin.',
    qs: [
      { q: 'When was the cireng sold out?', tr: 'Kapan cireng habis terjual?', a: 'By 10 a.m.', opts: ['By 10 a.m.', 'By 8 a.m.', 'At the end of the day'], why: 'Kak Fira berkata: “By ten o’clock, your cireng was already sold out!”' },
      { q: 'When will the money go to the village?', tr: 'Kapan uangnya dikirim ke desa?', a: 'On Monday', opts: ['On Monday', 'On Sunday', 'Next month'], why: '“we will send it to the village on Monday.”' },
      { q: 'Kak Fira remembered one number differently from your post. Which one?', tr: 'Kak Fira mengingat satu angka berbeda dari postinganmu. Yang mana?', a: 'She said fifteen stalls, but your post says twelve.', opts: ['She said fifteen stalls, but your post says twelve.', 'She said they collected 5.8 million rupiah.', 'She said the gate opened at 10.'], why: 'Postinganmu: “we set up twelve stalls”. Kak Fira bilang “fifteen stalls”. (fifteen = 15)', diff: true },
    ],
  },
  post: {
    kind: 'ori', q: 'Write the ORIENTATION for your bazaar post: WHO, WHERE, WHEN (and WHAT the event was).',
    tr: 'Tulis ORIENTATION untuk postingan bazar-mu: SIAPA, DI MANA, KAPAN (dan acara APA).',
    starters: ['Last Saturday,', 'my OSIS team and I', 'held a charity bazaar', 'in the school yard', 'for'],
    keys: ['bazaar', 'charity', 'osis', 'flood', 'stall'],
  },
  vocab: {
    'charity': { d: 'Help or money given to people in need.', id: 'amal', ex: 'We held a charity bazaar.' },
    'victim': { d: 'A person who is hurt or loses something because of a disaster.', id: 'korban', ex: 'The money went to flood victims.' },
    'stall': { d: 'A small table or shop where things are sold at a market or event.', id: 'stan; lapak', ex: 'We set up twelve stalls.' },
    'vlogger': { d: 'A person who makes video blogs and posts them online.', id: 'pembuat vlog', ex: 'A food vlogger bought ten portions.' },
    'donate': { d: 'To give money or things to help people.', id: 'menyumbang', ex: 'Visitors donated money during the show.' },
  },
  comments: [['kak.fira', '🌸', 'OSIS family, thank you!! 8.5M for good 💛'], ['mas.kulinerin', '📹', 'best cireng in town, no cap 🥟'], ['nayla.rmd', '🐻', 'the music club stage was such a vibe 🎸']],
});
