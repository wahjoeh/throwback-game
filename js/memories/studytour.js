'use strict';
/* Tier 1 · Personal recount · Study tour to Yogyakarta & Borobudur */
MEMORIES.push({
  id: 'studytour', tier: 1, kind: 'personal', icon: '🛕', color: '#ffb020', color2: '#ff4f9a',
  title: 'Study Tour to Yogyakarta', titleId: 'Study tour ke Yogyakarta', hashtag: '#JogjaTrip', date: '20 Feb 2024',
  intro: 'Three days in Yogyakarta with your class: Malioboro, Borobudur and a batik workshop. Raka also sent a voice note about the trip.',
  introId: 'Tiga hari di Yogyakarta bersama kelasmu: Malioboro, Borobudur, dan workshop batik. Raka juga mengirim voice note tentang perjalanan itu.',
  flow: ['roll', 'voice', 'beat', 'tag', 'post'],
  ori: {
    t: 'Last February, my class went on a three-day study tour to Yogyakarta with Pak Hendra, our history teacher.',
    tr: 'Februari lalu, kelasku mengikuti study tour tiga hari ke Yogyakarta bersama Pak Hendra, guru sejarah kami.',
    who: ['my class', 'Pak Hendra, our history teacher'], where: 'to Yogyakarta', when: 'Last February',
  },
  events: [
    { c: 'On the first day,', t: 'On the first day, our bus left school at 4 a.m., and we arrived in Yogyakarta in the afternoon.', tr: 'Pada hari pertama, bus kami berangkat dari sekolah pukul 04.00, dan kami tiba di Yogyakarta pada sore hari.', pic: '🚌🌄', time: '04:00' },
    { c: 'That evening,', t: 'That evening, we walked along Malioboro Street and bought some [[souvenirs|souvenir]] for our families.', tr: 'Malam itu, kami berjalan menyusuri Jalan Malioboro dan membeli oleh-oleh untuk keluarga kami.', pic: '🛍️🏮', time: '19:00' },
    { c: 'The next day,', t: 'The next day, we visited Borobudur Temple and walked around the terraces while a [[guide]] was explaining the stories on the [[reliefs|relief]].', tr: 'Keesokan harinya, kami mengunjungi Candi Borobudur dan berjalan mengelilingi teras candi sementara seorang pemandu menjelaskan kisah pada relief.', pic: '🛕☀️', time: '07:00' },
    { c: 'On the last day,', t: 'On the last day, we joined a batik [[workshop]] and made our own handkerchiefs with wax and dye.', tr: 'Pada hari terakhir, kami mengikuti workshop batik dan membuat sapu tangan kami sendiri dengan malam (lilin) dan pewarna.', pic: '🎨🧵', time: '10:00' },
    { c: 'Finally,', t: 'Finally, we got back to school at 11 p.m., and our parents picked us up.', tr: 'Akhirnya, kami tiba kembali di sekolah pukul 23.00, dan orang tua kami menjemput kami.', pic: '🌙🚗', time: '23:00' },
  ],
  reo: { t: 'It was the best trip of my life, and I learned that history is much more fun outside the classroom.', tr: 'Itu perjalanan terbaik dalam hidupku, dan aku belajar bahwa sejarah jauh lebih seru di luar kelas.' },
  irr: { t: 'My little brother prefers fried chicken to pizza.', at: 1, why: 'Kesukaan adikmu tidak berhubungan dengan study tour. Kalimat itu juga present tense, bukan peristiwa perjalanan.' },
  swap: { from: 2, to: 0, why: '“The next day” berarti sesudah hari pertama. Kalimat ini tidak bisa menjadi peristiwa pertama.' },
  glitch: [
    { t: 'That evening, we walked along Malioboro Street and buyed some souvenirs for our families.', bad: 'buyed', fix: 'bought', opts: ['bought', 'brought', 'buys'], why: 'buy adalah irregular verb: buy → bought. “brought” adalah V2 dari bring (membawa).' },
    { t: 'On the last day, we join a batik workshop and made our own handkerchiefs with wax and dye.', bad: 'join', fix: 'joined', opts: ['joined', 'joining', 'joins'], why: 'Tense slip! Peristiwa masa lalu: join → joined.' },
    { t: 'The next day, we visited Borobudur Temple while a guide were explaining the stories on the reliefs.', bad: 'were', fix: 'was', opts: ['was', 'is', 'be'], why: '“a guide” tunggal → was + V-ing (was explaining).' },
  ],
  verbs: ['leave', 'arrive', 'walk', 'buy', 'visit', 'explain', 'join', 'make', 'get', 'pick', 'sleep', 'learn'],
  voice: {
    from: 'Raka', av: '⚽', g: 'm',
    t: 'Hey! I just saw your photo dump draft. Fun trip, right? I still remember that our bus left school at four in the morning, and I slept the whole way. On the first evening, we walked along Malioboro, and I bought a blangkon for my dad. The next day at Borobudur, the guide told us about the reliefs, and I took about two hundred photos! Oh, and on the last day, we made batik shirts at the workshop. Mine looked terrible, haha.',
    tr: 'Hei! Aku baru lihat draf photo dump-mu. Seru ya? Aku masih ingat bus kita berangkat jam empat pagi, dan aku tidur sepanjang jalan. Malam pertama kita jalan di Malioboro, dan aku beli blangkon untuk ayahku. Besoknya di Borobudur, pemandu menjelaskan relief, dan aku mengambil sekitar dua ratus foto! Oh, di hari terakhir kita membuat kemeja batik di workshop. Punyaku jelek banget, haha.',
    qs: [
      { q: 'What did Raka buy on Malioboro Street?', tr: 'Apa yang dibeli Raka di Jalan Malioboro?', a: 'A blangkon for his dad', opts: ['A blangkon for his dad', 'A batik shirt for his mum', 'A keychain for his sister'], why: 'Raka berkata: “I bought a blangkon for my dad.”' },
      { q: 'What did Raka do during the bus trip?', tr: 'Apa yang dilakukan Raka selama perjalanan bus?', a: 'He slept the whole way.', opts: ['He slept the whole way.', 'He took two hundred photos.', 'He sang with Pak Hendra.'], why: 'Raka berkata: “I slept the whole way.” Dua ratus foto itu diambil di Borobudur.' },
      { q: 'Raka remembered one detail differently from your post. Which one?', tr: 'Raka mengingat satu detail berbeda dari postinganmu. Yang mana?', a: 'He said you made batik shirts, but you made handkerchiefs.', opts: ['He said you made batik shirts, but you made handkerchiefs.', 'He said the bus left at 4 p.m.', 'He said you visited Prambanan, not Borobudur.'], why: 'Di postinganmu: “we made our own handkerchiefs”. Raka bilang “batik shirts”.', diff: true },
    ],
  },
  post: {
    kind: 'ori', q: 'Write the ORIENTATION for your study tour post. Tell the reader WHO went, WHERE and WHEN.',
    tr: 'Tulis ORIENTATION untuk postingan study tour-mu. Ceritakan SIAPA yang pergi, KE MANA, dan KAPAN.',
    starters: ['Last February,', 'Last semester,', 'my class and I', 'went on a study tour to', 'with'],
    keys: ['yogyakarta', 'jogja', 'borobudur', 'study tour', 'trip', 'tour', 'malioboro'],
  },
  vocab: {
    'souvenir': { d: 'A thing you buy to remember a place or to give as a gift.', id: 'oleh-oleh; cendera mata', ex: 'I bought a souvenir for my mum.' },
    'guide': { d: 'A person who shows a place to visitors and explains it.', id: 'pemandu', ex: 'The guide explained the reliefs.' },
    'relief': { d: 'A carving on a wall that stands out from the surface.', id: 'relief (pahatan pada dinding candi)', ex: 'Borobudur has thousands of reliefs.' },
    'workshop': { d: 'A short class where you practise making something.', id: 'lokakarya; pelatihan praktik', ex: 'We joined a batik workshop.' },
  },
  comments: [['raka.ftbl', '⚽', 'my blangkon is still the best souvenir 😎'], ['pak.hendra', '📚', 'Proud of you all. History is everywhere!'], ['salsa.xx', '🍰', 'the batik part 😂 mine was a disaster']],
});
