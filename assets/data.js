/* © 2026 Muhammad Rafli Zakaria. Portal AI Creator Labs, karya lomba Monetin. Hak cipta tetap pada pembuat sampai ada kesepakatan tertulis. */
/* Konten contoh portal AI Creator Labs. Ganti dengan materi asli ACL kapan saja. */
window.ACL = {
  resources: [
    { id: "r1", cat: "Prompting", title: "Kerangka Prompt 4 Lapis", desc: "Peran, konteks, tugas, format. Satu lembar acuan supaya jawaban AI langsung bisa dipakai.", level: "Pemula", format: "Template", points: ["Contoh untuk naskah, caption, dan riset", "Versi Bahasa Indonesia dan Inggris", "Daftar cek sebelum kirim prompt"] },
    { id: "r2", cat: "Video", title: "Alur Video Pendek dengan AI", desc: "Dari ide ke naskah, suara, visual, hingga ekspor 9:16 dalam satu alur yang bisa diulang tiap hari.", level: "Menengah", format: "Panduan", points: ["Struktur hook 3 detik", "Pembagian kerja tiap alat", "Checklist sebelum unggah"] },
    { id: "r3", cat: "Desain", title: "Pustaka Gaya Thumbnail", desc: "24 arah visual thumbnail lengkap dengan prompt gambar dan aturan teks yang terbaca di layar kecil.", level: "Pemula", format: "Koleksi", points: ["Palet dan tipografi tiap gaya", "Prompt siap salin", "Contoh salah dan benar"] },
    { id: "r4", cat: "Otomasi", title: "Resep Otomasi Konten Mingguan", desc: "Jadwalkan riset, draf, dan pengingat posting tanpa membuka lima aplikasi berbeda.", level: "Menengah", format: "Resep", points: ["Kalender konten di spreadsheet", "Pemicu harian dan mingguan", "Cara mencatat hasil tiap posting"] },
    { id: "r5", cat: "Prompting", title: "Bank Prompt Riset Pasar", desc: "Pertanyaan berurutan untuk memetakan audiens, pesaing, dan celah topik sebelum membuat konten.", level: "Menengah", format: "Template", points: ["12 prompt berurutan", "Tabel ringkasan hasil", "Cara memeriksa fakta"] },
    { id: "r6", cat: "Audio", title: "Panduan Voice-over AI yang Natural", desc: "Atur tempo, jeda, dan penekanan supaya suara AI tidak terdengar seperti mesin penjawab.", level: "Pemula", format: "Panduan", points: ["Tanda baca sebagai pengatur napas", "Pilihan suara per jenis konten", "Mixing dengan musik latar"] },
    { id: "r7", cat: "Desain", title: "Sistem Warna untuk Kreator", desc: "Bangun identitas visual channel dari tiga warna dan satu huruf, lalu pakai di semua aset.", level: "Pemula", format: "Lembar kerja", points: ["Generator palet sederhana", "Uji kontras teks", "Contoh penerapan di 5 platform"] },
    { id: "r8", cat: "Otomasi", title: "Asisten Balas Komentar", desc: "Kerangka membalas komentar dengan bantuan AI tanpa kehilangan suara asli kreatornya.", level: "Lanjut", format: "Resep", points: ["Kategori komentar", "Nada balasan per kategori", "Batas yang tetap dibalas manual"] },
    { id: "r9", cat: "Video", title: "Kamus Gerak Kamera untuk Prompt Video", desc: "Istilah dolly, pan, orbit, dan crane beserta contoh prompt yang menghasilkan gerakan yang dimaksud.", level: "Menengah", format: "Referensi", points: ["30 istilah dengan contoh", "Kombinasi yang sering gagal", "Durasi ideal per gerakan"] },
    { id: "r10", cat: "Bisnis", title: "Paket Harga Jasa Konten AI", desc: "Cara menghitung harga per proyek, per bulan, dan per hasil untuk klien UMKM.", level: "Menengah", format: "Kalkulator", points: ["Rumus jam kerja dan alat", "Tiga contoh paket", "Templat penawaran"] },
    { id: "r11", cat: "Bisnis", title: "Portofolio Kreator AI dalam Sehari", desc: "Susun portofolio satu halaman yang menunjukkan proses, bukan sekadar hasil akhir.", level: "Pemula", format: "Panduan", points: ["Struktur studi kasus", "Cara menampilkan sebelum-sesudah", "Daftar platform portofolio gratis"] },
    { id: "r12", cat: "Audio", title: "Musik Latar Bebas Lisensi", desc: "Peta sumber musik dan efek suara yang aman dipakai di konten yang dimonetisasi.", level: "Pemula", format: "Direktori", points: ["Jenis lisensi dan artinya", "Cara mencatat atribusi", "Hal yang memicu klaim hak cipta"] }
  ],
  videos: [
    { id: "v1", title: "Menulis prompt yang tidak perlu diulang", dur: "12:40", topic: "Prompting", level: "Pemula", hue: 222 },
    { id: "v2", title: "Satu ide jadi sepuluh konten pendek", dur: "18:05", topic: "Video", level: "Menengah", hue: 248 },
    { id: "v3", title: "Thumbnail yang tetap terbaca di layar HP", dur: "09:52", topic: "Desain", level: "Pemula", hue: 205 },
    { id: "v4", title: "Voice-over AI: tempo, jeda, dan emosi", dur: "14:18", topic: "Audio", level: "Pemula", hue: 232 },
    { id: "v5", title: "Merakit alur otomasi konten mingguan", dur: "22:31", topic: "Otomasi", level: "Menengah", hue: 214 },
    { id: "v6", title: "Gerak kamera di generator video", dur: "16:47", topic: "Video", level: "Menengah", hue: 260 },
    { id: "v7", title: "Riset audiens dalam 30 menit", dur: "11:09", topic: "Prompting", level: "Menengah", hue: 196 },
    { id: "v8", title: "Menentukan harga jasa konten AI", dur: "19:26", topic: "Bisnis", level: "Lanjut", hue: 240 },
    { id: "v9", title: "Membangun gaya visual channel", dur: "13:33", topic: "Desain", level: "Pemula", hue: 226 }
  ],
  tags: [
    { id: "prompting", name: "Prompting", blurb: "Cara bertanya ke AI supaya jawabannya tepat sasaran." },
    { id: "video", name: "Video AI", blurb: "Produksi video pendek dan panjang dengan bantuan generator." },
    { id: "desain", name: "Desain Visual", blurb: "Thumbnail, identitas channel, dan aset grafis." },
    { id: "otomasi", name: "Otomasi", blurb: "Menghemat jam kerja dengan alur yang berjalan sendiri." },
    { id: "bisnis", name: "Bisnis Kreator", blurb: "Mengubah keterampilan AI menjadi penghasilan." }
  ],
  articles: [
    { id: "a1", tag: "prompting", title: "Kenapa prompt panjang belum tentu lebih baik", excerpt: "Yang membuat jawaban AI tepat adalah konteks yang relevan, bukan jumlah kata.", date: "21 Nov 2026", read: "5 menit" },
    { id: "a2", tag: "prompting", title: "Memberi contoh: teknik paling diremehkan", excerpt: "Dua contoh yang baik sering mengalahkan satu paragraf instruksi.", date: "14 Nov 2026", read: "4 menit" },
    { id: "a3", tag: "prompting", title: "Memeriksa fakta dari jawaban AI", excerpt: "Langkah singkat supaya kontenmu tidak menyebarkan angka yang keliru.", date: "02 Nov 2026", read: "6 menit" },
    { id: "a4", tag: "video", title: "Hook tiga detik yang membuat orang berhenti menggulir", excerpt: "Pola pembuka yang bekerja di Shorts, Reels, dan TikTok.", date: "24 Nov 2026", read: "5 menit" },
    { id: "a5", tag: "video", title: "Menjaga karakter tetap konsisten antar adegan", excerpt: "Lembar karakter, seed, dan referensi gambar untuk generator video.", date: "17 Nov 2026", read: "7 menit" },
    { id: "a6", tag: "video", title: "Rasio 9:16 tanpa memotong subjek", excerpt: "Komposisi aman untuk video vertikal dari materi horizontal.", date: "09 Nov 2026", read: "4 menit" },
    { id: "a7", tag: "desain", title: "Tiga warna cukup untuk satu channel", excerpt: "Membatasi palet justru membuat channelmu lebih mudah dikenali.", date: "19 Nov 2026", read: "5 menit" },
    { id: "a8", tag: "desain", title: "Teks di thumbnail: berapa kata yang pas?", excerpt: "Ukuran, jumlah kata, dan kontras yang terbaca di layar 6 inci.", date: "06 Nov 2026", read: "3 menit" },
    { id: "a9", tag: "otomasi", title: "Mulai dari satu pekerjaan yang paling membosankan", excerpt: "Otomasi terbaik dimulai dari tugas kecil yang kamu ulang setiap hari.", date: "22 Nov 2026", read: "4 menit" },
    { id: "a10", tag: "otomasi", title: "Kalender konten yang mengisi dirinya sendiri", excerpt: "Spreadsheet, pemicu terjadwal, dan pengingat yang tidak mengganggu.", date: "11 Nov 2026", read: "6 menit" },
    { id: "a11", tag: "bisnis", title: "Klien pertama untuk jasa konten AI", excerpt: "Tempat mencari, cara menawarkan, dan apa yang perlu ditunjukkan.", date: "25 Nov 2026", read: "7 menit" },
    { id: "a12", tag: "bisnis", title: "Lomba dan bounty: latihan yang dibayar", excerpt: "Memilih kompetisi yang sepadan dengan waktu yang kamu keluarkan.", date: "12 Nov 2026", read: "5 menit" },
    { id: "a13", tag: "bisnis", title: "Menulis studi kasus yang meyakinkan", excerpt: "Masalah, proses, hasil: urutan yang membuat calon klien percaya.", date: "03 Nov 2026", read: "6 menit" }
  ],
  shortcuts: ["Prompting dasar", "Video pendek", "Thumbnail", "Voice-over", "Otomasi", "Harga jasa"]
};
