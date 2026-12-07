'use strict';
/* Tier 2 · Personal recount (school event) · The futsal final — STORY TIME (timed) level */
MEMORIES.push({
  id: 'futsal', tier: 2, kind: 'personal', icon: '⚽', color: '#38bdf8', color2: '#a3e635',
  title: 'The Futsal Final', titleId: 'Final futsal antarkelas', hashtag: '#ClassCupFinal', date: '4 Oct 2024',
  intro: 'STORY TIME! Your followers want the final NOW. The story expires in 5 minutes — finish every stage before the timer runs out for a speed bonus.',
  introId: 'STORY TIME! Followers-mu ingin cerita final SEKARANG. Story akan hilang dalam 5 menit — selesaikan semua tahap sebelum waktu habis untuk bonus kecepatan.',
  flow: ['roll', 'beat', 'glitch', 'voice', 'post'],
  twist: 'timed', timer: 300,
  ori: {
    t: 'Last Friday afternoon, I played for Class 11-A in the inter-class futsal final at the school sports hall.',
    tr: 'Jumat sore lalu, aku bermain untuk kelas 11-A di final futsal antarkelas di gedung olahraga sekolah.',
    who: ['I', 'Class 11-A'], where: 'at the school sports hall', when: 'Last Friday afternoon',
  },
  events: [
    { c: 'At first,', t: 'At first, Class 11-C scored two quick goals, and our [[supporters|supporter]] went quiet.', tr: 'Awalnya, kelas 11-C mencetak dua gol cepat, dan para pendukung kami terdiam.', pic: '⚽😶', time: '15:05' },
    { c: 'Just before half-time,', t: 'Just before [[half-time]], Raka passed me the ball, and I scored our first goal.', tr: 'Tepat sebelum turun minum, Raka mengoper bola kepadaku, dan aku mencetak gol pertama kami.', pic: '🎯🔥', time: '15:19' },
    { c: 'In the second half,', t: 'In the second half, our goalkeeper made three amazing [[saves|save]] while the crowd was chanting his name.', tr: 'Di babak kedua, kiper kami melakukan tiga penyelamatan luar biasa sementara penonton meneriakkan namanya.', pic: '🧤📣', time: '15:30' },
    { c: 'With two minutes left,', t: 'With two minutes left, Dimas hit a long shot, and the score became 2–2.', tr: 'Dengan sisa waktu dua menit, Dimas melepaskan tembakan jarak jauh, dan skor menjadi 2–2.', pic: '🚀🥅', time: '15:38' },
    { c: 'Finally,', t: 'Finally, we won the [[penalty shoot-out]] 4–3, and the whole class ran onto the court.', tr: 'Akhirnya, kami memenangkan adu penalti 4–3, dan seluruh kelas berlari ke lapangan.', pic: '🏆🎉', time: '15:50' },
  ],
  reo: { t: 'It was the most exciting match I have ever played, and I learned that a team should never give up.', tr: 'Itu pertandingan paling seru yang pernah aku mainkan, dan aku belajar bahwa sebuah tim tidak boleh menyerah.' },
  irr: { t: 'My neighbour’s cat had four kittens this morning.', at: 2, why: 'Kucing tetangga tidak berhubungan dengan pertandingan final futsal.' },
  swap: { from: 4, to: 2, why: '“Finally” dan adu penalti terjadi di AKHIR pertandingan, sesudah skor 2–2. Tidak mungkin di babak kedua sebelum gol penyama.' },
  glitch: [
    { t: 'Just before half-time, Raka passed me the ball, and I score our first goal.', bad: 'score', fix: 'scored', opts: ['scored', 'scoring', 'will score'], why: 'Tense slip! Peristiwa masa lalu: score → scored.' },
    { t: 'With two minutes left, Dimas hitted a long shot, and the score became 2–2.', bad: 'hitted', fix: 'hit', opts: ['hit', 'hits', 'hat'], why: 'hit – hit – hit: bentuk V1, V2, dan V3-nya sama. “hitted” tidak ada.' },
    { t: 'Finally, Class 11-C scored two quick goals, and our supporters went quiet.', bad: 'Finally,', fix: 'At first,', opts: ['At first,', 'In the end,', 'At last,'], why: 'Dua gol cepat lawan terjadi di AWAL pertandingan, jadi pakai “At first,”. Finally/In the end/At last untuk peristiwa terakhir.' },
  ],
  verbs: ['play', 'score', 'go', 'pass', 'make', 'chant', 'hit', 'become', 'win', 'run', 'shout', 'give'],
  voice: {
    from: 'Raka', av: '⚽', g: 'm',
    t: 'Bro, are you posting the final? Don’t forget my assist! I passed you the ball just before half-time, remember? And our keeper, Fajar, made four saves in the second half. Four! When Dimas scored the equaliser, I almost cried. We won the shoot-out four–three, and then Bu Wulan bought iced tea for the whole team.',
    tr: 'Bro, kamu mau posting final? Jangan lupa assist-ku! Aku mengoper bola kepadamu tepat sebelum turun minum, ingat? Dan kiper kita, Fajar, melakukan empat penyelamatan di babak kedua. Empat! Waktu Dimas mencetak gol penyama, aku hampir menangis. Kita menang adu penalti empat–tiga, lalu Bu Wulan membelikan es teh untuk seluruh tim.',
    qs: [
      { q: 'What is the goalkeeper’s name?', tr: 'Siapa nama kipernya?', a: 'Fajar', opts: ['Fajar', 'Dimas', 'Raka'], why: 'Raka berkata: “our keeper, Fajar, made four saves”.' },
      { q: 'What did Bu Wulan buy for the team?', tr: 'Apa yang dibelikan Bu Wulan untuk tim?', a: 'Iced tea', opts: ['Iced tea', 'Fried rice', 'New jerseys'], why: '“Bu Wulan bought iced tea for the whole team.”' },
      { q: 'Raka remembered one detail differently from your post. Which one?', tr: 'Raka mengingat satu detail berbeda dari postinganmu. Yang mana?', a: 'He said the keeper made four saves, but your post says three.', opts: ['He said the keeper made four saves, but your post says three.', 'He said you lost the shoot-out.', 'He said Dimas passed you the ball.'], why: 'Postinganmu: “three amazing saves”. Raka bilang “four saves”.', diff: true },
    ],
  },
  post: {
    kind: 'reo', q: 'Quick! Write the REORIENTATION for your story: your feeling or the lesson from the final.',
    tr: 'Cepat! Tulis REORIENTATION untuk story-mu: perasaanmu atau pelajaran dari pertandingan final.',
    starters: ['It was the most exciting', 'I felt', 'I learned that', 'We never gave up'],
    keys: ['futsal', 'match', 'final', 'team', 'goal', 'game', 'win', 'won'],
  },
  vocab: {
    'supporter': { d: 'A person who watches a team and wants it to win.', id: 'pendukung; suporter', ex: 'Our supporters went quiet.' },
    'half-time': { d: 'The short break between the two halves of a match.', id: 'turun minum; jeda babak', ex: 'I scored just before half-time.' },
    'save': { d: 'When a goalkeeper stops the ball from going into the goal.', id: 'penyelamatan (oleh kiper)', ex: 'Fajar made an amazing save.' },
    'penalty shoot-out': { d: 'Penalty kicks taken to decide the winner after a draw.', id: 'adu penalti', ex: 'We won the penalty shoot-out 4–3.' },
    'equaliser': { d: 'A goal that makes the score equal.', id: 'gol penyama kedudukan', ex: 'Dimas scored the equaliser.' },
  },
  comments: [['raka.ftbl', '⚽', 'ASSIST KING 👑 you\'re welcome'], ['fajar.gk', '🧤', 'four saves. FOUR. 🧤🧤🧤🧤'], ['dimas.gg', '🐸', 'that long shot lives in my head rent-free 🚀']],
});
