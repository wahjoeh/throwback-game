'use strict';
/* Tier 2 · Personal recount (school event) · 17 Agustus class competitions */
MEMORIES.push({
  id: 'agustus', tier: 2, kind: 'personal', icon: '🏁', color: '#ef4444', color2: '#f8fafc',
  title: '17 Agustus Competitions', titleId: 'Lomba 17 Agustus', hashtag: '#HUTRI', date: '17 Aug 2024',
  intro: 'Sack race, tug-of-war and the cracker-eating contest! Salsa sent a voice note, too. Warm up with the beat first.',
  introId: 'Balap karung, tarik tambang, dan lomba makan kerupuk! Salsa juga mengirim voice note. Pemanasan dulu dengan beat.',
  flow: ['beat', 'roll', 'voice', 'glitch', 'post'],
  ori: {
    t: 'On 17 August last year, my class took part in the Independence Day competitions at school.',
    tr: 'Pada 17 Agustus tahun lalu, kelasku mengikuti lomba-lomba Hari Kemerdekaan di sekolah.',
    who: ['my class'], where: 'at school', when: 'On 17 August last year',
  },
  events: [
    { c: 'In the morning,', t: 'In the morning, we attended the flag [[ceremony]] on the school field, and everyone wore red and white.', tr: 'Pagi harinya, kami mengikuti upacara bendera di lapangan sekolah, dan semua orang memakai baju merah putih.', pic: '🟥⬜', time: '07:00' },
    { c: 'After the ceremony,', t: 'After the ceremony, Bima and I joined the [[sack race]], but I fell over twice.', tr: 'Setelah upacara, Bima dan aku ikut balap karung, tetapi aku terjatuh dua kali.', pic: '🏃‍♂️💨', time: '08:30' },
    { c: 'Then,', t: 'Then, our class team won the [[tug-of-war]] after a long and tough match.', tr: 'Lalu, tim kelas kami memenangkan tarik tambang setelah pertandingan yang panjang dan berat.', pic: '🪢💪', time: '10:00' },
    { c: 'At noon,', t: 'At noon, while Salsa was competing in the cracker-eating contest, we [[cheered|cheer]] loudly for her.', tr: 'Siang hari, ketika Salsa sedang mengikuti lomba makan kerupuk, kami menyorakinya dengan keras.', pic: '🍘😋', time: '12:00' },
    { c: 'Finally,', t: 'Finally, the principal announced the winners, and our class got second place.', tr: 'Akhirnya, kepala sekolah mengumumkan para pemenang, dan kelas kami meraih juara kedua.', pic: '🏆🥈', time: '14:00' },
  ],
  reo: { t: 'I was [[exhausted]], but I felt proud because we did our best together as a class.', tr: 'Aku sangat lelah, tetapi aku bangga karena kami melakukan yang terbaik bersama sebagai satu kelas.' },
  irr: { t: 'Pizza was first made in Naples, Italy.', at: 3, why: 'Asal-usul pizza tidak ada hubungannya dengan lomba 17 Agustus di sekolahmu.' },
  swap: { from: 0, to: 3, why: 'Upacara bendera terjadi “In the morning” dan kalimat berikutnya dimulai “After the ceremony”. Jadi upacara harus menjadi peristiwa pertama.' },
  glitch: [
    { t: 'After the ceremony, Bima and I joined the sack race, but I falled over twice.', bad: 'falled', fix: 'fell', opts: ['fell', 'felt', 'fallen'], why: 'fall → fell (V2). “felt” adalah V2 dari feel; “fallen” adalah V3.' },
    { t: 'Then, our class team win the tug-of-war after a long and tough match.', bad: 'win', fix: 'won', opts: ['won', 'winned', 'wins'], why: 'win → won (irregular). “winned” tidak ada.' },
    { t: 'At noon, while Salsa was compete in the cracker-eating contest, we cheered loudly for her.', bad: 'compete', fix: 'competing', opts: ['competing', 'competed', 'competes'], why: 'Past continuous = was/were + V-ing → was competing.' },
  ],
  verbs: ['attend', 'wear', 'join', 'fall', 'win', 'compete', 'cheer', 'announce', 'get', 'do', 'feel', 'run'],
  voice: {
    from: 'Salsa', av: '🍰', g: 'f',
    t: 'Hiii! Thanks for cheering for me in the cracker-eating contest, haha. I finished my cracker in forty seconds, but Nadia from Class 11-B was faster. Anyway, I still can’t believe we won the tug-of-war! Bima pulled so hard that his hands turned red. Oh, and our class got third place in the end, right? Still proud!',
    tr: 'Haiii! Makasih sudah menyorakiku di lomba makan kerupuk, haha. Aku menghabiskan kerupukku dalam empat puluh detik, tapi Nadia dari kelas 11-B lebih cepat. Pokoknya aku masih nggak percaya kita menang tarik tambang! Bima menarik kuat sekali sampai tangannya merah. Oh, dan kelas kita dapat juara ketiga, kan? Tetap bangga!',
    qs: [
      { q: 'How long did Salsa need to finish her cracker?', tr: 'Berapa lama Salsa menghabiskan kerupuknya?', a: 'Forty seconds', opts: ['Forty seconds', 'Fourteen seconds', 'Four minutes'], why: 'Salsa berkata: “I finished my cracker in forty seconds.” (forty = 40, fourteen = 14)' },
      { q: 'What happened to Bima’s hands?', tr: 'Apa yang terjadi pada tangan Bima?', a: 'They turned red.', opts: ['They turned red.', 'He cut them on the rope.', 'They got very dirty.'], why: '“Bima pulled so hard that his hands turned red.”' },
      { q: 'Salsa remembered one detail differently from your post. Which one?', tr: 'Salsa mengingat satu detail berbeda dari postinganmu. Yang mana?', a: 'She said third place, but your class got second place.', opts: ['She said third place, but your class got second place.', 'She said you lost the tug-of-war.', 'She said the ceremony was in the afternoon.'], why: 'Di postinganmu: “our class got second place”. Salsa bilang “third place”.', diff: true },
    ],
  },
  post: {
    kind: 'reo', q: 'Write the REORIENTATION for your 17 Agustus post: your feeling or comment about the day.',
    tr: 'Tulis REORIENTATION untuk postingan 17 Agustus-mu: perasaan atau komentarmu tentang hari itu.',
    starters: ['I was exhausted, but', 'I felt proud because', 'It was', 'We did our best'],
    keys: ['august', 'independence', 'competition', 'class', 'race', 'tug-of-war', 'contest', 'lomba'],
  },
  vocab: {
    'ceremony': { d: 'A formal public event, e.g. raising the flag.', id: 'upacara', ex: 'We attended the flag ceremony.' },
    'sack race': { d: 'A race in which you jump forward with your legs inside a sack.', id: 'balap karung', ex: 'I fell over twice in the sack race.' },
    'tug-of-war': { d: 'A game in which two teams pull a rope in opposite directions.', id: 'tarik tambang', ex: 'Our class won the tug-of-war.' },
    'cheer': { d: 'To shout to support someone.', id: 'menyoraki; mendukung dengan sorakan', ex: 'We cheered loudly for Salsa.' },
    'exhausted': { d: 'Extremely tired.', id: 'sangat lelah', ex: 'I was exhausted after the games.' },
  },
  comments: [['bima.jpg', '🦁', 'my hands are STILL red 😭🪢'], ['salsa.xx', '🍰', 'cracker champion (almost) 🍘'], ['bu.wulan', '🌻', 'Second place with the best spirit! Well done, class!']],
});
