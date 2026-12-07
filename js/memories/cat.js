'use strict';
/* Tier 3 · Imaginative recount · The day I woke up as my cat */
MEMORIES.push({
  id: 'cat', tier: 3, kind: 'imaginative', icon: '🐱', color: '#a855f7', color2: '#fb923c',
  title: 'The Day I Woke Up as My Cat', titleId: 'Hari ketika aku bangun sebagai kucingku', hashtag: '#MeowPOV', date: '?? ??? ????',
  intro: 'Writing challenge: an IMAGINATIVE recount. It did not really happen, but the story must still be in time order and make sense — for a cat! Some photos in your roll are fakes that do not fit.',
  introId: 'Tantangan menulis: recount IMAJINATIF. Tidak benar-benar terjadi, tetapi ceritanya tetap harus urut waktu dan masuk akal — untuk seekor kucing! Beberapa foto di galerimu palsu dan tidak cocok.',
  flow: ['roll', 'beat', 'tag', 'glitch', 'post'],
  twist: 'imaginative',
  ori: {
    t: 'Last Sunday, I woke up in my bedroom and [[realised|realise]] that I had turned into Mochi, my orange cat.',
    tr: 'Minggu lalu, aku bangun di kamarku dan sadar bahwa aku telah berubah menjadi Mochi, kucing oranyeku.',
    who: ['I', 'Mochi, my orange cat'], where: 'in my bedroom', when: 'Last Sunday',
  },
  events: [
    { c: 'At first,', t: 'At first, I tried to call my mum, but only a loud “meow” came out.', tr: 'Awalnya, aku mencoba memanggil ibuku, tetapi yang keluar hanya “meong” yang keras.', pic: '😺📢', time: '06:00' },
    { c: 'Then,', t: 'Then, I jumped onto the kitchen table and ate a whole piece of fried fish before anyone noticed.', tr: 'Lalu, aku melompat ke meja dapur dan memakan sepotong ikan goreng utuh sebelum ada yang sadar.', pic: '🐟🍽️', time: '07:00' },
    { c: 'After that,', t: 'After that, I [[chased|chase]] a [[gecko]] around the living room while my little brother was laughing at me.', tr: 'Setelah itu, aku mengejar cicak di ruang tamu sementara adikku menertawakanku.', pic: '🦎💨', time: '09:00' },
    { c: 'In the afternoon,', t: 'In the afternoon, I slept in a warm [[patch]] of sunlight on the [[terrace]] for three hours.', tr: 'Siang harinya, aku tidur di bawah sinar matahari yang hangat di teras selama tiga jam.', pic: '☀️💤', time: '13:00' },
    { c: 'That evening,', t: 'That evening, I sat on my keyboard [[by accident]] and sent a strange message to the class group chat.', tr: 'Malam itu, aku tidak sengaja duduk di atas keyboard dan mengirim pesan aneh ke grup chat kelas.', pic: '⌨️💬', time: '19:00' },
    { c: 'Finally,', t: 'Finally, I fell asleep on my pillow, and the next morning I woke up as a human again.', tr: 'Akhirnya, aku tertidur di atas bantalku, dan keesokan paginya aku bangun sebagai manusia lagi.', pic: '🌙🛏️', time: '22:00' },
  ],
  decoys: [
    { t: 'Then, I rode my motorbike to school and gave a presentation in English class.', pic: '🛵🎤', why: 'Tidak masuk akal di dunia cerita ini: kucing tidak bisa naik motor, dan hari itu hari Minggu (tidak ada sekolah).' },
    { t: 'After that, I opened the fridge with my hands and made a cheese sandwich.', pic: '🥪🧊', why: 'Sebagai kucing, “aku” tidak punya tangan untuk membuka kulkas dan membuat sandwich. Imaginative recount tetap harus konsisten!' },
  ],
  reo: { t: 'It was the strangest day of my life, and now I always give Mochi an extra piece of fish.', tr: 'Itu hari paling aneh dalam hidupku, dan sekarang aku selalu memberi Mochi sepotong ikan tambahan.' },
  irr: { t: 'Cats usually sleep for around 12 to 16 hours a day.', at: 2, why: 'Ini fakta umum tentang kucing (present tense), bukan peristiwa yang terjadi di dalam cerita hari itu.' },
  swap: { from: 5, to: 2, why: '“Finally … the next morning I woke up as a human again” adalah AKHIR cerita. Tidak mungkin terjadi sebelum kejadian siang dan malam.' },
  glitch: [
    { t: 'Then, I jumped onto the kitchen table and eated a whole piece of fried fish before anyone noticed.', bad: 'eated', fix: 'ate', opts: ['ate', 'eaten', 'eats'], why: 'eat → ate (V2). “eaten” adalah V3; “eated” tidak ada.' },
    { t: 'After that, I chased a gecko around the living room while my little brother were laughing at me.', bad: 'were', fix: 'was', opts: ['was', 'is', 'be'], why: '“my little brother” tunggal → was laughing.' },
    { t: 'In the afternoon, I sleep in a warm patch of sunlight on the terrace for three hours.', bad: 'sleep', fix: 'slept', opts: ['slept', 'sleeped', 'sleeps'], why: 'Tense slip! sleep → slept (irregular). “sleeped” tidak ada.' },
  ],
  verbs: ['wake', 'turn', 'try', 'come', 'jump', 'eat', 'chase', 'laugh', 'sleep', 'sit', 'send', 'fall'],
  post: {
    kind: 'ori', q: 'Write your own ORIENTATION for this imaginative recount: WHO did you turn into, WHERE were you, and WHEN did it happen?',
    tr: 'Tulis ORIENTATION-mu sendiri untuk recount imajinatif ini: berubah menjadi SIAPA, DI MANA kamu, dan KAPAN itu terjadi?',
    starters: ['Last Sunday,', 'One morning,', 'I woke up in', 'and realised that I had turned into'],
    keys: ['cat', 'mochi', 'kitten', 'meow', 'turned into'],
  },
  vocab: {
    'realise': { d: 'To suddenly understand or notice something.', id: 'menyadari', ex: 'I realised that I was a cat.' },
    'chase': { d: 'To run after someone or something to catch it.', id: 'mengejar', ex: 'I chased a gecko.' },
    'gecko': { d: 'A small lizard that can walk on walls.', id: 'cicak; tokek', ex: 'A gecko ran across the wall.' },
    'patch': { d: 'A small area that is different from what is around it.', id: 'petak; bagian kecil', ex: 'I slept in a patch of sunlight.' },
    'terrace': { d: 'A flat open area next to a house.', id: 'teras', ex: 'The cat sleeps on the terrace.' },
    'by accident': { d: 'Without planning or wanting to.', id: 'tidak sengaja', ex: 'I sent the message by accident.' },
  },
  comments: [['mochi.official', '🐈', 'meow. (translation: give me the fish back)'], ['nayla.rmd', '🐻', 'so THAT explains the "asdfghjkl" in the group chat 😭'], ['bu.wulan', '🌻', 'Creative and in perfect time order. Lovely!']],
});
