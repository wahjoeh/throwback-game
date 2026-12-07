'use strict';
/* Tier 1 · Personal recount · First day of MPLS
   Schema: see the header of tools/check-memories.js */
MEMORIES.push({
  id: 'mpls', tier: 1, kind: 'personal', icon: '🏫', color: '#ff4f9a', color2: '#7c5cff',
  title: 'First Day of MPLS', titleId: 'Hari pertama MPLS', hashtag: '#MPLSdiaries', date: '15 Jul 2024',
  intro: 'Your very first day at senior high school. The glitch scrambled every photo from that day. Put the memory back together before you post it!',
  introId: 'Hari pertamamu di SMA. Glitch mengacak semua foto hari itu. Susun lagi kenangannya sebelum kamu posting!',
  flow: ['roll', 'tag', 'beat', 'glitch', 'post'],
  ori: {
    t: 'On Monday, 15 July 2024, I had my first day of MPLS at SMA Nusa Cendekia with my best friend, Nayla.',
    tr: 'Pada hari Senin, 15 Juli 2024, aku menjalani hari pertama MPLS di SMA Nusa Cendekia bersama sahabatku, Nayla.',
    who: ['I', 'my best friend, Nayla'], where: 'at SMA Nusa Cendekia', when: 'On Monday, 15 July 2024',
  },
  events: [
    { c: 'First,', t: 'First, we arrived at the school gate at 6:15 a.m., and an OSIS [[senior]] checked our name tags.', tr: 'Pertama, kami tiba di gerbang sekolah pukul 06.15, dan seorang kakak kelas OSIS memeriksa papan nama kami.', pic: '🏫🎒', time: '06:15' },
    { c: 'Then,', t: 'Then, all the new students gathered in the hall and listened to the [[principal]]’s welcome speech.', tr: 'Lalu, semua siswa baru berkumpul di aula dan mendengarkan pidato sambutan kepala sekolah.', pic: '🎤🧑‍🏫', time: '07:30' },
    { c: 'After that,', t: 'After that, Kak Fira took us on a school tour, and we saw the library, the labs and the basketball court.', tr: 'Setelah itu, Kak Fira mengajak kami berkeliling sekolah, dan kami melihat perpustakaan, laboratorium, dan lapangan basket.', pic: '📚🔬🏀', time: '09:00' },
    { c: 'At noon,', t: 'At noon, while we were eating nasi kuning in our new classroom, I made three new friends.', tr: 'Siang hari, ketika kami sedang makan nasi kuning di kelas baru, aku mendapat tiga teman baru.', pic: '🍛🤝', time: '12:00' },
    { c: 'Finally,', t: 'Finally, at 2 p.m., our class performed a [[chant]] in front of the whole school.', tr: 'Akhirnya, pukul 14.00, kelas kami menampilkan yel-yel di depan seluruh sekolah.', pic: '📣🎉', time: '14:00' },
  ],
  reo: { t: 'It was a [[tiring]] but exciting day, and I felt ready to start my new life as an SMA student.', tr: 'Hari itu melelahkan tetapi seru, dan aku merasa siap memulai kehidupan baruku sebagai siswa SMA.' },
  irr: { t: 'My cousin in Surabaya has a very cute rabbit named Mochi.', at: 2, why: 'Kelinci sepupumu tidak ada hubungannya dengan hari pertama MPLS. Kalimat itu juga memakai present tense (has), bukan peristiwa hari itu.' },
  swap: { from: 4, to: 1, why: '“Finally, at 2 p.m.” adalah peristiwa TERAKHIR (pukul 14.00). Tidak mungkin terjadi sebelum sambutan kepala sekolah.' },
  glitch: [
    { t: 'Then, all the new students gather in the hall and listened to the principal’s welcome speech.', bad: 'gather', fix: 'gathered', opts: ['gathered', 'gathering', 'gathers'], why: 'Recount memakai simple past. gather (regular) → gathered.' },
    { t: 'Finally, we arrived at the school gate at 6:15 a.m., and an OSIS senior checked our name tags.', bad: 'Finally,', fix: 'First,', opts: ['First,', 'Then,', 'In the end,'], why: 'Tiba di gerbang pukul 06.15 adalah peristiwa PERTAMA, jadi pakai “First,”. “Finally/In the end” untuk peristiwa terakhir.' },
    { t: 'At noon, while we was eating nasi kuning in our new classroom, I made three new friends.', bad: 'was', fix: 'were', opts: ['were', 'are', 'be'], why: 'Past continuous: subjek “we” memakai were + V-ing → while we were eating.' },
  ],
  verbs: ['arrive', 'check', 'gather', 'listen', 'take', 'see', 'eat', 'make', 'perform', 'feel', 'meet', 'wear'],
  post: {
    kind: 'reo', q: 'Write the REORIENTATION for your MPLS photo dump: a closing comment about how you felt that day.',
    tr: 'Tulis REORIENTATION untuk photo dump MPLS-mu: komentar penutup tentang perasaanmu hari itu.',
    starters: ['It was', 'I felt', 'I will never forget', 'Overall,', 'I learned that'],
    keys: ['mpls', 'school', 'day', 'friend', 'student', 'sma', 'class'],
  },
  vocab: {
    'senior': { d: 'A student in a higher year at the same school.', id: 'kakak kelas', ex: 'An OSIS senior checked our name tags.' },
    'principal': { d: 'The head teacher of a school.', id: 'kepala sekolah', ex: 'The principal gave a welcome speech.' },
    'chant': { d: 'Words that a group shouts together with a rhythm.', id: 'yel-yel', ex: 'Our class chant was loud and funny.' },
    'tiring': { d: 'Making you feel tired.', id: 'melelahkan', ex: 'It was a tiring but fun day.' },
  },
  comments: [['nayla.rmd', '🐻', 'the chant part 😭 we were SO loud'], ['kak.fira', '🌸', 'welcome to Nusa Cendekia, new friends! 💛'], ['raka.ftbl', '⚽', 'nasi kuning gang 🍛🍛']],
});
