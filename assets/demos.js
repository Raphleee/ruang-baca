/* © 2026 Muhammad Rafli Zakaria. Portal AI Creator Labs, karya lomba Monetin. Hak cipta tetap pada pembuat sampai ada kesepakatan tertulis. */
/* Contoh interaktif di mode baca, per tag (dan per artikel bila ada). */
window.ACL_DEMO = (() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PROMPTS = {
    a1: ["Tolong buatkan caption Instagram tentang produk kopi saya yang enak, murah, cocok untuk anak muda, bisa buat nongkrong, ada promo, pokoknya yang menarik dan jangan terlalu panjang tapi lengkap.",
         "Peran: penulis caption untuk kedai kopi lokal.\nKonteks: pembeli usia 18–25 yang suka nongkrong sore.\nTugas: tulis 3 caption untuk es kopi susu baru.\nFormat: maksimal 2 kalimat, 1 emoji, ajakan mampir di akhir."],
    a2: ["Buatkan caption yang lucu untuk roti bakar saya.",
         "Ini dua caption terbaik kami:\n1) \"Pagi boleh mendung, roti bakarnya tetap hangat ☕\"\n2) \"Selai cokelat lumer, mood ikut lumer.\"\nTulis 3 caption baru dengan gaya yang sama untuk roti bakar keju."],
    a3: ["Tulis artikel tentang manfaat kopi lengkap dengan data dan angka.",
         "Tulis artikel 300 kata tentang manfaat kopi untuk pekerja kreatif.\nTandai setiap angka, nama penelitian, atau klaim kesehatan dengan [CEK] supaya bisa saya verifikasi ke sumber aslinya sebelum diterbitkan."]
  };
  const BOARD = {
    a4: [["0–3 detik", "Hook", "Tampilkan hasil akhir: thumbnail yang tadinya biasa kini mencolok. Teks layar: “Satu trik, beda jauh.”"], ["3–20 detik", "Isi", "Tunjukkan tiga langkah singkat dengan potongan layar. Satu langkah per potongan, tanpa basa-basi."], ["Akhir", "Ajakan", "“Simpan video ini untuk thumbnail berikutnya.” Tutup dengan hasil akhir sekali lagi."]],
    a5: [["Wajah", "Lembar karakter", "Perempuan 25 tahun, wajah oval, alis tebal, tahi lalat kecil di pipi kiri. Deskripsi ini dipakai ulang persis di setiap adegan."], ["Pakaian", "Tetap sama", "Jaket denim biru pudar, kaus putih, syal merah bata. Jangan diganti antar adegan."], ["Referensi", "Satu gambar acuan", "Simpan satu gambar terbaik sebagai acuan dan sertakan di setiap permintaan adegan."]],
    a6: [["Rekam", "Horizontal 16:9", "Letakkan subjek di sepertiga tengah bingkai sejak awal pengambilan gambar."], ["Potong", "Ke 9:16", "Area tengah tetap terlihat; kiri dan kanan akan terpotong."], ["Cek", "Di layar HP", "Pastikan teks dan wajah tidak tertutup tombol aplikasi di bawah dan kanan."]]
  };
  const STEPS = {
    a9: ["Catat tugas yang kamu ulang selama satu minggu", "Lingkari tugas yang paling membosankan", "Pastikan aturannya jelas (kapan, apa, ke mana)", "Otomasi satu tugas itu dan ukur waktunya"],
    a10: ["Buat satu spreadsheet untuk semua ide", "Tambahkan kolom status: ide, draf, siap, tayang", "Pasang pengingat terjadwal untuk hari posting", "Isi lima ide untuk minggu depan"]
  };
  const PALETTES = [["Plum & mawar", "#2a2035", "#f1e9e4", "#dbb6bb"], ["Arang & kuning", "#1c1c1f", "#f4f1ea", "#f0c45c"], ["Hutan & krem", "#1f2b26", "#eee8da", "#9fc4a8"]];

  const prompt = (a) => {
    const [b, s] = PROMPTS[a.id] || PROMPTS.a1;
    return `<section class="demo" data-demo="prompt"><span class="demo__badge">Contoh interaktif</span><h2>${({ a1: "Prompt asal-asalan vs prompt berlapis", a2: "Prompt tanpa contoh vs dengan dua contoh", a3: "Prompt yang menandai fakta untuk dicek" })[a.id] || "Contoh prompt"}</h2>
      <div class="seg demo__seg" role="tablist"><button type="button" role="tab" aria-selected="false" data-p="0">Sebelum</button><button type="button" role="tab" aria-selected="true" data-p="1">Sesudah</button></div>
      <pre class="demo__pre" data-pv="0" hidden>${esc(b)}</pre><pre class="demo__pre" data-pv="1">${esc(s)}</pre>
      <button type="button" class="btn demo__copy">Salin prompt “Sesudah”</button><span class="demo__msg" aria-live="polite"></span></section>`;
  };
  const board = (a) => {
    const f = BOARD[a.id] || BOARD.a4;
    return `<section class="demo" data-demo="board"><span class="demo__badge">Contoh interaktif</span><h2>${({ a4: "Storyboard video pendek dengan hook 3 detik", a5: "Lembar karakter agar tokoh konsisten", a6: "Alur mengubah 16:9 ke 9:16" })[a.id] || "Contoh storyboard"}</h2><p class="demo__hint">Ketuk tiap adegan untuk melihat naskahnya.</p>
      <div class="board">${f.map((x, i) => `<button type="button" class="frame" aria-expanded="${i === 0}" data-f="${i}"><span class="frame__no">${i + 1}</span><span class="frame__t">${esc(x[0])}</span><span class="frame__s">${esc(x[1])}</span></button>`).join("")}</div>
      <p class="board__script" aria-live="polite">${esc(f[0][2])}</p></section>`;
  };
  const design = (a) => a.id === "a8"
    ? `<section class="demo" data-demo="words"><span class="demo__badge">Contoh interaktif</span><h2>Teks thumbnail panjang vs pendek</h2><div class="seg demo__seg"><button type="button" aria-selected="false" data-w="long">Teks panjang</button><button type="button" aria-selected="true" data-w="short">Teks pendek</button></div>
       <div class="mock mock--small"><span class="mock__t" data-wt>3 WARNA SAJA</span></div><p class="demo__hint">Ukuran kotak di atas mendekati thumbnail di layar HP.</p></section>`
    : `<section class="demo" data-demo="palette"><span class="demo__badge">Contoh interaktif</span><h2>Satu thumbnail, tiga palet</h2><div class="pal">${PALETTES.map((p, i) => `<button type="button" class="pal__btn" aria-pressed="${i === 0}" data-pal="${i}"><i style="background:${p[1]}"></i><i style="background:${p[2]}"></i><i style="background:${p[3]}"></i><span>${esc(p[0])}</span></button>`).join("")}</div>
       <div class="mock" style="--m-bg:${PALETTES[0][1]};--m-fg:${PALETTES[0][2]};--m-ac:${PALETTES[0][3]}"><span class="mock__k">EPISODE 12</span><span class="mock__t">Tiga warna <em>cukup</em></span></div></section>`;
  const steps = (a) => {
    const s = STEPS[a.id] || STEPS.a9;
    return `<section class="demo" data-demo="steps"><span class="demo__badge">Contoh interaktif</span><h2>${({ a9: "Langkah memulai otomasi pertama", a10: "Langkah menyiapkan kalender konten" })[a.id] || "Daftar langkah"}</h2><ul class="steps">${s.map((x, i) => `<li><label><input type="checkbox" data-st="${i}"> <span>${esc(x)}</span></label></li>`).join("")}</ul><p class="demo__msg" data-stmsg>0 dari ${s.length} langkah selesai</p></section>`;
  };
  const offer = () => `<section class="demo" data-demo="offer"><span class="demo__badge">Contoh interaktif</span><h2>Susun tawaran jasa tiga kalimat</h2><p class="demo__hint">Isi tiga kolom, tawaranmu tersusun otomatis.</p>
      <div class="calc"><label>Jasa yang kamu tawarkan<input type="text" value="video pendek promosi" data-o="j"></label><label>Untuk siapa<input type="text" value="kedai kopi dan UMKM kuliner" data-o="s"></label><label>Hasil yang mereka dapat<input type="text" value="4 video siap unggah tiap bulan" data-o="h"></label></div>
      <p class="offer__out" aria-live="polite"></p></section>`;
  const contest = () => `<section class="demo" data-demo="contest"><span class="demo__badge">Contoh interaktif</span><h2>Hitung nilai sebuah lomba</h2><p class="demo__hint">Bandingkan hadiah dengan waktu yang kamu habiskan. Angkanya contoh, ganti sesuai lomba yang kamu incar.</p>
      <div class="calc"><label>Hadiah (Rp)<input type="number" min="0" step="100000" value="2000000" data-k="p"></label><label>Perkiraan jam kerja<input type="number" min="1" value="10" data-k="h"></label><label>Tarif jasamu per jam (Rp)<input type="number" min="0" step="5000" value="50000" data-k="r"></label></div>
      <p class="calc__out" aria-live="polite"></p></section>`;
  const casestudy = () => `<section class="demo" data-demo="case"><span class="demo__badge">Contoh interaktif</span><h2>Kerangka studi kasus satu halaman</h2><p class="demo__hint">Isi tiga bagian, pratinjau di bawah ikut berubah.</p>
      <div class="calc calc--stack"><label>Masalah<input type="text" value="Kedai kopi sepi pembeli di sore hari" data-cs="m"></label><label>Proses<input type="text" value="Membuat 8 video pendek suasana sore dengan bantuan AI" data-cs="p"></label><label>Hasil<input type="text" value="Video paling banyak disimpan jadi materi promosi utama" data-cs="h"></label></div>
      <div class="case" aria-live="polite"></div></section>`;
  const biz = (a) => ({ a11: offer, a12: contest, a13: casestudy }[a.id] || offer)();
  const render = (a) => ({ prompting: prompt, video: board, desain: design, otomasi: steps, bisnis: biz }[a.tag] || (() => ""))(a);

  const bind = (root, a) => {
    const d = root.querySelector(".demo"); if (!d) return;
    const kind = d.dataset.demo;
    if (kind === "prompt") {
      d.addEventListener("click", (e) => {
        const t = e.target.closest("[data-p]");
        if (t) { d.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-selected", b === t)); d.querySelectorAll("[data-pv]").forEach((p) => (p.hidden = p.dataset.pv !== t.dataset.p)); }
        if (e.target.closest(".demo__copy")) {
          const txt = d.querySelector('[data-pv="1"]').textContent, msg = d.querySelector(".demo__msg");
          const done = () => (msg.textContent = "Tersalin.");
          const fallback = () => { const r = document.createRange(); const pre = d.querySelector('[data-pv="1"]'); pre.hidden = false; r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); msg.textContent = "Teks sudah dipilih, tekan salin di perangkatmu."; };
          try { navigator.clipboard.writeText(txt).then(done, fallback); } catch (err) { fallback(); }
        }
      });
    }
    if (kind === "board") {
      const f = BOARD[a.id] || BOARD.a4, out = d.querySelector(".board__script");
      d.addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (!b) return; d.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-expanded", x === b)); out.textContent = f[+b.dataset.f][2]; });
    }
    if (kind === "palette") {
      const m = d.querySelector(".mock");
      d.addEventListener("click", (e) => { const b = e.target.closest("[data-pal]"); if (!b) return; const p = PALETTES[+b.dataset.pal]; d.querySelectorAll("[data-pal]").forEach((x) => x.setAttribute("aria-pressed", x === b)); m.style.setProperty("--m-bg", p[1]); m.style.setProperty("--m-fg", p[2]); m.style.setProperty("--m-ac", p[3]); });
    }
    if (kind === "words") {
      const t = d.querySelector("[data-wt]");
      d.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (!b) return; d.querySelectorAll("[data-w]").forEach((x) => x.setAttribute("aria-selected", x === b)); t.textContent = b.dataset.w === "long" ? "CARA MEMILIH TIGA WARNA YANG TEPAT UNTUK CHANNEL YOUTUBE KAMU AGAR MUDAH DIKENALI" : "3 WARNA SAJA"; t.classList.toggle("is-long", b.dataset.w === "long"); });
    }
    if (kind === "steps") {
      const msg = d.querySelector("[data-stmsg]"), all = d.querySelectorAll("[data-st]");
      d.addEventListener("change", () => { const n = [...all].filter((x) => x.checked).length; msg.textContent = n === all.length ? "Semua langkah selesai. Mantap!" : `${n} dari ${all.length} langkah selesai`; });
    }
    const val = (sel) => (d.querySelector(sel).value || "").trim();
    const rp = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
    if (kind === "offer") {
      const out = d.querySelector(".offer__out");
      const upd = () => { out.innerHTML = `“Halo, saya membuat <b>${esc(val('[data-o="j"]') || "…")}</b> untuk <b>${esc(val('[data-o="s"]') || "…")}</b>. Hasilnya, Anda mendapat <b>${esc(val('[data-o="h"]') || "…")}</b>. Boleh saya kirim satu contoh hasil kerja minggu ini?”`; };
      d.addEventListener("input", upd); upd();
    }
    if (kind === "contest") {
      const out = d.querySelector(".calc__out"), n = (k) => Math.max(0, +d.querySelector(`[data-k="${k}"]`).value || 0);
      const upd = () => { const per = n("p") / Math.max(1, n("h")), r = n("r"); out.innerHTML = `Kalau menang, nilai waktumu <b>${rp(per)}</b> per jam.<br><small>${r ? (per >= r ? "Lebih tinggi dari tarif jasamu." : "Lebih rendah dari tarif jasamu, jadi pastikan karya ini juga berguna untuk portofolio.") : ""} Kalau tidak menang, karyanya tetap bisa jadi studi kasus.</small>`; };
      d.addEventListener("input", upd); upd();
    }
    if (kind === "case") {
      const out = d.querySelector(".case");
      const upd = () => { out.innerHTML = `<p class="case__k">Masalah</p><p>${esc(val('[data-cs="m"]'))}</p><p class="case__k">Proses</p><p>${esc(val('[data-cs="p"]'))}</p><p class="case__k">Hasil</p><p>${esc(val('[data-cs="h"]'))}</p>`; };
      d.addEventListener("input", upd); upd();
    }
  };
  return { render, bind };
})();
