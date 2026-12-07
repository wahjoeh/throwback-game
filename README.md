# Throwback · Recount Text (SMA English Edition)

Game media sosial + rhythm game untuk materi **Recount Text** (Bahasa Inggris SMA):
**Orientation, Events, Reorientation, simple past tense, past continuous, dan time connectors**.
Siswa berperan sebagai kreator remaja yang galeri HP-nya terkena *glitch*: semua foto teracak.
Siswa memulihkan setiap kenangan (memory) — mengurutkan foto, menandai struktur teks, memainkan
**Past Tense Beat**, menyimak voice note teman, memperbaiki *auto-caption* yang rusak — lalu
**menulis caption sendiri** dan memposting *photo dump*. Di akhir, siswa mendapat **teks recount utuh**
berlabel struktur.

HTML, CSS, dan JavaScript murni. Tidak perlu build atau library.

## Menjalankan

Klik dua kali **`Mainkan.bat`**. Server menyala dan browser terbuka di **http://localhost:8795**.

Atau lewat terminal, dari folder ini:

```powershell
python -m http.server 8795 --bind 127.0.0.1
```

Untuk deploy, unggah seluruh folder ke Vercel / Netlify / GitHub Pages.

## Tahap-tahap dalam satu memory

Setiap memory memakai 5–6 tahap dengan **urutan yang berbeda-beda** (tidak pernah monoton).

| Tahap | Materi | Skill | Di dalam game |
|---|---|---|---|
| 🎞️ **Camera Roll** | Urutan peristiwa, time connectors | Reading, Vocabulary | Foto polaroid teracak. Siswa **mengetuk/menyeret** foto ke timeline sesuai urutan kejadian, memakai connector di caption sebagai petunjuk. Lalu "connector glitch": memilih connector yang tepat (*First / Then / Finally…*) untuk posisi peristiwa. |
| 🏷️ **Tag it** | Generic structure | Reading, Vocabulary | Kartu caption di-*swipe* ke **Orientation / Event / Reorientation**; mengetuk kata yang menjawab **WHO / WHERE / WHEN** di orientation; cek arti kata. |
| 🥁 **Past Tense Beat** | Simple past (regular & irregular) | Grammar | Rhythm game 3 jalur ala osu!/Guitar Hero: kata kerja dasar jatuh mengikuti ketukan musik prosedural, siswa menekan jalur berisi **V2** yang benar (*go → went / goed / gone*). Perfect/Good/Miss, combo, multiplier ×4, baterai (nyawa). Setiap miss dijelaskan (V3, salah eja, bentuk -ing, dll.). |
| 🎙️ **Voice Note** | Listening, detail spesifik | Listening | Voice note teman (TTS) tentang hari yang sama. Soal *who/what/when* + **"Spot the difference"**: detail yang diingat teman secara berbeda dari postingan. Transkrip bisa dibuka (−25% poin). |
| 🛠️ **Glitch Fix** | Tense slip, connector, urutan, relevansi | Grammar, Reading | AI auto-caption rusak: ketuk kata yang salah lalu pilih perbaikannya (*gather → gathered, was → were, Finally → First*), hapus **kalimat yang tidak relevan**, temukan **peristiwa di posisi yang salah**. |
| 📤 **Post it** | Menulis orientation / reorientation | Writing | Siswa **mengetik caption sendiri**. Pemeriksa otomatis + sorotan warna, lalu postingan tayang: likes bertambah dan kolom komentar bereaksi. |

Setelah tahap terakhir muncul **rekap**: bintang, XP, skor per skill, teks recount lengkap berlabel
(caption siswa ikut dipakai, bisa disalin/didengarkan), dan daftar kesalahan beserta penjelasannya.

### Pemeriksa caption (tulisan siswa)

Panjang 8–50 kata · huruf kapital & titik · **simple past** (dideteksi dari daftar kata kerja + akhiran -ed) ·
**orang pertama** *I/we/my* (personal) atau **partisipan spesifik** (factual) · reorientation: **komentar/perasaan**
(*proud, unforgettable, I learned…*) · orientation: **WHEN** (ungkapan waktu) dan **WHERE** (tempat) ·
sesuai topik · tanpa slang (*gonna, lol, bgt*). Sorotan warna: ⏱️ time connector, ⏪ past tense, 🙋 orang pertama,
💖 perasaan/komentar, ⚠️ present/future (perlu dicek).

## Memories (9)

| Tier | Memory | Jenis | Twist |
|---|---|---|---|
| 1 · Personal Memories | 🏫 First Day of MPLS · 🛕 Study Tour to Yogyakarta · ⛺ Pramuka Camp in the Rain | Personal | — |
| 2 · School Events | 🏁 17 Agustus Competitions · ⚽ The Futsal Final · 🎪 OSIS Charity Bazaar | Personal | Futsal = **Story Time**: batas waktu 5 menit, bonus XP kalau selesai tepat waktu |
| 3 · Facts & Imagination | 🌋 Krakatoa, 1883 · 📜 The Youth Pledge, 1928 · 🐱 The Day I Woke Up as My Cat | Factual, Factual, Imaginative | Kucing = **Spot the fakes**: buang foto yang tidak masuk akal di dunia cerita |

Recount faktual (Krakatau 1883, Sumpah Pemuda 1928) disusun sesuai fakta sejarah. Tier berikutnya terbuka setelah
**2 memory** di tier sebelumnya dipulihkan (skor ≥ 60%). Guru bisa mencentang **Teacher mode: unlock all memories**.

> Semua tokoh, sekolah, akun, dan merek di dalam game ini **fiktif**, dibuat untuk latihan.

## Fitur lain

Akun kreator (nama, username, avatar) · followers & level kreator (8 peringkat) · 13 lencana ·
**Endless Beat** (arcade Past Tense Beat tanpa akhir, BPM naik tiap 8 not, leaderboard lokal & *verb leaderboard*:
kata kerja yang dikuasai dan yang perlu dilatih) · **Relaxed mode** di Settings (tanpa timer, beat lebih lambat,
tidak bisa gagal) · kata bergaris yang bisa diketuk (definisi + arti Indonesia + contoh + audio) dan **Word Bank** ·
**Recount Handbook** berbahasa Indonesia (pengertian & jenis recount, generic structure, language features,
tabel irregular verbs, time connectors, tips menulis, contoh teks berlabel) · terjemahan Indonesia (tombol **ID**) ·
streak jawaban benar · musik lo-fi & efek suara prosedural · progres tersimpan di `localStorage`.

## Menambah memory

Salin `js/memories/mpls.js`, ubah isinya, tambahkan `<script>` di `index.html`, lalu jalankan validator
(skema lengkap ada di bagian atas file validator):

```powershell
node tools/check-memories.js
```

Validator juga memastikan caption model lolos pemeriksa tulisan, semua kata kerja ada di tabel `VERBS`,
dan semua file di `index.html` ada. Setelah mengubah file JS/CSS, naikkan angka `?v=` di `index.html`.
