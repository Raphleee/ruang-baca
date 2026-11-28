/* (c) 2026 Muhammad Rafli Zakaria. Portal AI Creator Labs, karya lomba Monetin. Hak cipta tetap pada pembuat sampai ada kesepakatan tertulis. */
/* Knowledges: pemutar dengan posisi tersimpan, deret "Lanjutkan menonton", kemajuan kelas, mode berurutan.
   Resources: racik paket (salin atau unduh sekaligus) dan pratinjau isi saat kursor diarahkan. */
(() => {
  const D = window.ACL; if (!D) return;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const doneSet = () => new Set(store.get("acl-progress", []));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dlg = $("#detail"), dBody = dlg && $(".dlg__body", dlg);

  const css = `
.toastp{position:fixed;z-index:80;left:50%;top:calc(72px + env(safe-area-inset-top,0px));transform:translate(-50%,-8px);max-width:min(460px,calc(100% - 32px));padding:.75rem 1.1rem;border:1px solid var(--rule-2);border-radius:12px;background:var(--ink-1);color:var(--paper);font-size:.92rem;box-shadow:0 18px 40px -20px rgba(0,0,0,.8);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toastp--on{opacity:1;transform:translate(-50%,0)}
.kls{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:1rem 1.2rem;margin:0 0 1.4rem;padding:1rem 1.2rem;border:1px solid var(--rule-2);border-radius:14px;background:rgba(var(--base-rgb),.55)}
.kls__ring{--p:0;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--brass) calc(var(--p)*1%),var(--rule-2) 0);position:relative}
.kls__ring::before{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--ink-1)}
.kls__ring span{position:relative;font-size:.86rem;font-weight:600;color:var(--paper)}
.kls__txt b{display:block;font-family:var(--serif);font-weight:500;font-size:1.15rem;color:var(--paper)}
.kls__txt span{color:var(--dim);font-size:.88rem}
.kls__sw{display:flex;align-items:center;gap:.6rem;cursor:pointer;color:var(--paper-2);font-size:.9rem;user-select:none}
.kls__sw input{appearance:none;-webkit-appearance:none;width:40px;height:24px;margin:0;border-radius:999px;border:1px solid var(--rule-2);background:var(--ink-2);position:relative;cursor:pointer;transition:background .2s,border-color .2s}
.kls__sw input::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:var(--paper-2);transition:transform .2s}
.kls__sw input:checked{background:var(--brass);border-color:var(--brass)}
.kls__sw input:checked::after{transform:translateX(16px);background:var(--ink-0)}
.kls__sw input:focus-visible{outline:2px solid var(--brass-hi);outline-offset:2px}
@media (max-width:620px){.kls{grid-template-columns:auto 1fr}.kls__sw{grid-column:1/-1;justify-content:space-between;border-top:1px solid var(--rule);padding-top:.8rem}}
.lanjut{margin:0 0 2rem}
.lanjut__h{margin:0 0 .7rem;color:var(--brass);font-size:.9rem}
.lanjut__row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,300px);gap:.8rem;overflow-x:auto;padding-bottom:.4rem;scrollbar-width:thin}
.lj{display:grid;grid-template-columns:64px 1fr;gap:.8rem;align-items:center;padding:.7rem;border:1px solid var(--rule-2);border-radius:12px;background:rgba(var(--base-rgb),.6);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:border-color .2s,background .2s}
.lj:hover{border-color:var(--tone,var(--brass));background:var(--ink-2)}
.lj__th{width:64px;height:40px;border-radius:6px;display:grid;place-items:center;background:linear-gradient(135deg,var(--ink-2),var(--ink-0));border:1px solid var(--rule-2);color:var(--tone,var(--brass))}
.lj__t{display:block;font-size:.9rem;line-height:1.3;color:var(--paper);margin-bottom:.35rem}
.lj__m{display:flex;align-items:center;gap:.5rem;font-size:.76rem;color:var(--dim)}
.lj__bar{flex:1;height:3px;border-radius:2px;background:var(--rule-2);overflow:hidden}
.lj__bar i{display:block;height:100%;background:var(--tone,var(--brass))}
.thumb .tp{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(0,0,0,.45)}
.thumb .tp i{display:block;height:100%;background:var(--tone,var(--brass))}
.thumb .tk{position:absolute;right:.8rem;top:.8rem;display:inline-flex;align-items:center;gap:.35rem;padding:.25rem .6rem;border-radius:999px;background:rgba(var(--base-rgb),.86);color:var(--paper);font-size:.74rem;font-weight:600;border:1px solid var(--rule-2)}
.thumb .tk svg{color:var(--tone,var(--brass))}
.video--lock{cursor:not-allowed}
.video--lock .thumb>svg{filter:grayscale(.85) brightness(.5)}
.thumb .lk svg,.thumb .tk svg,.thumb .pl__big svg{width:auto;height:auto;position:static;transform:none!important;filter:none}
.video--lock .video__title{color:var(--dim)}
.thumb .lk{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:.45rem;color:var(--paper);font-size:.82rem;text-align:center;padding:1rem}
.thumb .lk svg{opacity:.9}
.video--lock .thumb__play{display:none}
.thumb--pl{position:relative}
.pl__scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:1.1rem 1.2rem 1.6rem;background:linear-gradient(180deg,rgba(10,8,14,0) 25%,rgba(10,8,14,.88));opacity:0;transition:opacity .3s}
.thumb--on .pl__scene{opacity:1}
.thumb--pl>svg{transition:opacity .3s}
.thumb--on>svg{opacity:.28}
.pl__bab{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--brass-hi)}
.pl__t{margin:.25rem 0 .2rem;font-family:var(--serif);font-size:1.3rem;line-height:1.2;color:var(--paper)}
.pl__s{margin:0;color:var(--paper-2);font-size:.9rem;line-height:1.45}
.pl__big{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;border:0;display:grid;place-items:center;background:var(--paper);color:var(--ink-0);cursor:pointer;box-shadow:0 10px 30px -10px rgba(0,0,0,.7);transition:transform .2s,opacity .2s}
.pl__big:hover{transform:scale(1.06)}
.thumb--on .pl__big{opacity:0;pointer-events:none}
.thumb--pl .thumb__play{display:none}
.pl{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:.7rem;margin:.7rem 0 .4rem}
.pl button{font:inherit}
.pl__pp{width:40px;height:40px;border-radius:50%;border:1px solid var(--brass);background:transparent;color:var(--brass-hi);display:grid;place-items:center;cursor:pointer}
.pl__pp:hover{background:var(--brass);color:var(--ink-0)}
.pl__bar{position:relative;height:28px;cursor:pointer;touch-action:none}
.pl__bar::before{content:"";position:absolute;left:0;right:0;top:12px;height:4px;border-radius:2px;background:var(--rule-2)}
.pl__fill{position:absolute;left:0;top:12px;height:4px;border-radius:2px;background:var(--brass)}
.pl__fill::after{content:"";position:absolute;right:-6px;top:-4px;width:12px;height:12px;border-radius:50%;background:var(--brass-hi)}
.pl__tick{position:absolute;top:10px;width:2px;height:8px;background:var(--ink-0)}
.pl__bar:focus-visible{outline:2px solid var(--brass-hi);outline-offset:2px;border-radius:4px}
.pl__time{font-size:.82rem;color:var(--paper-2);font-variant-numeric:tabular-nums;white-space:nowrap}
.pl__sp{min-width:44px;height:32px;border-radius:8px;border:1px solid var(--rule-2);background:transparent;color:var(--paper-2);font-size:.82rem;cursor:pointer}
.pl__sp:hover{color:var(--paper);border-color:var(--brass)}
.pl__ch{list-style:none;margin:.4rem 0 .6rem;padding:0;display:grid;gap:2px}
.pl__ch button{width:100%;display:grid;grid-template-columns:3.4rem 1fr;gap:.6rem;align-items:baseline;padding:.45rem .6rem;border:0;border-radius:8px;background:transparent;color:var(--paper-2);text-align:left;cursor:pointer;font:inherit;font-size:.9rem}
.pl__ch button:hover{background:rgba(255,255,255,.04);color:var(--paper)}
.pl__ch button[aria-current="true"]{background:rgba(var(--base-rgb),.9);color:var(--paper);box-shadow:inset 2px 0 0 var(--brass)}
.pl__ch span{color:var(--dim);font-variant-numeric:tabular-nums;font-size:.8rem}
.pl__note{font-size:.8rem;color:var(--dim);margin:.2rem 0 .8rem}
.pl__next{margin:.2rem 0 .9rem}
@media (max-width:520px){.pl{grid-template-columns:auto 1fr auto}.pl__time{grid-column:2;grid-row:2;justify-self:start}.pl__sp{grid-row:1;grid-column:3}.pl__t{font-size:1.05rem}.pl__s{display:none}}
.card{position:relative}
.pk{flex:none;margin-left:.6rem;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:7px;border:1px solid var(--rule-2);color:var(--dim);background:rgba(var(--base-rgb),.6);cursor:pointer;transition:border-color .2s,background .2s,color .2s}
.pk:hover,.pk:focus-visible{border-color:var(--tone,var(--brass));color:var(--paper);outline:0}
.pk[aria-checked="true"]{background:var(--tone,var(--brass));border-color:var(--tone,var(--brass));color:var(--ink-0)}
.card__top{align-items:center}
.card--pk{box-shadow:inset 0 0 0 1px var(--tone,var(--brass))!important}
.tray{position:fixed;z-index:45;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateY(160%);transition:transform .3s}
.tray--on{transform:none}
.tray__pill{display:inline-flex;align-items:center;gap:.5rem;min-height:46px;padding:.35rem .5rem .35rem .9rem;border:1px solid var(--brass);border-radius:999px;background:var(--ink-1);color:var(--paper);font:inherit;font-size:.9rem;cursor:pointer;box-shadow:0 14px 34px -14px rgba(0,0,0,.9)}
.tray__pill svg{width:16px;height:16px;color:var(--brass-hi)}
.tray__c{display:inline-grid;place-items:center;min-width:28px;height:28px;padding:0 .4rem;border-radius:999px;background:var(--brass);color:var(--ink-0);font-weight:600;font-size:.84rem}
.tray--open .tray__pill{visibility:hidden}
.tray__sheet{position:fixed;z-index:46;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(460px,calc(100vw - 24px));max-height:min(78vh,640px);display:flex;flex-direction:column;border:1px solid var(--rule-2);border-radius:16px;background:var(--ink-1);box-shadow:0 30px 60px -20px rgba(0,0,0,.95)}
.tray__sheet[hidden]{display:none}
.tray__hd{display:flex;align-items:flex-start;gap:.6rem;padding:.9rem 1rem .7rem;border-bottom:1px solid var(--rule)}
.tray__hd div{flex:1}
.tray__hd b{color:var(--paper);font-size:1rem}
.tray__hd small{display:block;margin-top:.2rem;color:var(--dim);font-size:.8rem;line-height:1.45}
.tray button{font:inherit;cursor:pointer}
.tray__close{width:36px;height:36px;flex:none;border:1px solid var(--rule-2);border-radius:50%;background:transparent;color:var(--paper-2);font-size:1rem!important;line-height:1}
.tray__list{list-style:none;margin:0;padding:.3rem 1rem;overflow:auto;flex:1;overscroll-behavior:contain}
.tray__list li{border-bottom:1px solid var(--rule);padding:.15rem 0}
.tray__list li:last-child{border-bottom:0}
.tray__list summary{display:flex;align-items:center;gap:.6rem;min-height:46px;cursor:pointer;list-style:none;color:var(--paper);font-size:.92rem}
.tray__list summary::-webkit-details-marker{display:none}
.tray__list summary::after{content:"";width:8px;height:8px;margin-right:4px;border-right:1.5px solid var(--dim);border-bottom:1.5px solid var(--dim);transform:rotate(45deg);transition:transform .2s;flex:none}
.tray__list details[open] summary::after{transform:rotate(-135deg)}
.tray__list summary span{flex:1}
.tray__list summary small{display:block;color:var(--dim);font-size:.76rem}
.tray__body{padding:.2rem 0 .8rem}
.tray__x{margin-top:.6rem;min-height:34px;padding:0 .8rem;border:1px solid var(--rule-2);border-radius:8px;background:transparent;color:var(--dim);font-size:.82rem!important}
.tray__x:hover{color:var(--paper);border-color:var(--brass)}
.tray__ft{display:grid;grid-template-columns:1.3fr 1fr auto;gap:.45rem;padding:.7rem 1rem .9rem;border-top:1px solid var(--rule)}
.tray__ft button{min-height:42px;padding:.3rem .7rem;border-radius:9px;border:1px solid var(--rule-2);background:transparent;color:var(--paper-2);font-size:.86rem}
.tray__ft button:hover{color:var(--paper);border-color:var(--brass)}
.tray__ft .tray__go{background:var(--brass);border-color:var(--brass);color:var(--ink-0);font-weight:600}
.tray__ft .tray__go:hover{background:var(--brass-hi);color:var(--ink-0)}
.tray__more{display:none}
.tray-open .toastp{display:none}
@media (max-width:560px){
.tray{left:12px;right:12px}
.tray__pill{width:100%;min-height:54px;padding:.4rem .5rem .4rem 1.1rem;font-size:1rem;border-radius:16px}
.tray__pill b{flex:1;text-align:left}
.tray__more{display:inline;color:var(--brass-hi);font-size:.88rem}
.tray__sheet{left:0;right:0;bottom:0;width:auto;height:88vh;height:88dvh;max-height:none;border-radius:20px 20px 0 0;border-bottom:0;padding-bottom:env(safe-area-inset-bottom,0px)}
.tray__sheet::before{content:"";align-self:center;width:42px;height:4px;margin-top:8px;border-radius:2px;background:var(--rule-2)}
.tray__hd{padding:.7rem 1.1rem .8rem}
.tray__hd b{font-size:1.12rem}
.tray__hd small{font-size:.86rem}
.tray__list{padding:.3rem 1.1rem}
.tray__list summary{min-height:56px;font-size:1rem}
.tray__list summary small{font-size:.82rem}
.tray__body .pv{font-size:.95rem}
.tray__ft{padding:.8rem 1.1rem 1rem}
.tray__ft button{min-height:48px;font-size:.92rem}
.has-tray .foot{padding-bottom:5.5rem}
}
.peek{position:fixed;z-index:50;width:340px;max-width:calc(100% - 24px);padding:1rem 1.1rem;border:1px solid var(--rule-2);border-top:2px solid var(--tone,var(--brass));border-radius:12px;background:var(--ink-1);box-shadow:0 24px 50px -22px rgba(0,0,0,.9);opacity:0;transform:translateY(4px);transition:opacity .18s,transform .18s;pointer-events:none}
.peek--on{opacity:1;transform:none;pointer-events:auto}
.peek__h{display:flex;justify-content:space-between;gap:1rem;margin:0 0 .6rem;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--tone,var(--brass))}
.peek__h span:last-child{color:var(--dim);letter-spacing:.04em;text-transform:none}
.cup{margin:1rem 0 1.2rem;padding:1rem 1.1rem;border:1px solid var(--rule-2);border-radius:12px;background:rgba(var(--base-rgb),.6)}
.cup__h{margin:0 0 .6rem;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--brass)}
.pv{font-size:.88rem;line-height:1.55;color:var(--paper-2)}
.pv pre{margin:0;white-space:pre-wrap;font:inherit;font-family:ui-monospace,Consolas,monospace;font-size:.8rem;color:var(--paper);background:var(--ink-0);border:1px solid var(--rule);border-radius:8px;padding:.7rem .8rem}
.pv pre b{color:var(--brass-hi);font-weight:600}
.pv ol,.pv ul{margin:0;padding-left:1.1rem}
.pv li{margin:.15rem 0}
.pv table{width:100%;border-collapse:collapse;font-size:.82rem}
.pv td{padding:.35rem .3rem;border-top:1px solid var(--rule);vertical-align:top}
.pv td:first-child{color:var(--paper);white-space:nowrap;padding-right:.7rem}
.pv .sw{display:flex;gap:6px;margin:.2rem 0 .5rem}
.pv .sw i{flex:1;height:34px;border-radius:6px;border:1px solid var(--rule)}
.pv .gs{display:grid;gap:.55rem}
.pv .gs div{display:grid;grid-template-columns:52px 1fr;gap:.6rem;align-items:center}
.pv .gs em{display:block;height:32px;border-radius:5px}
.pv .ok{color:#a9d3b5}
.pv .ft{margin:.6rem 0 0;color:var(--dim);font-size:.78rem}
.calc{display:grid;grid-template-columns:1fr 1fr;gap:.55rem .7rem}
.calc label{display:grid;gap:.2rem;font-size:.76rem;color:var(--dim)}
.calc input{width:100%;min-width:0;height:36px;padding:0 .55rem;border:1px solid var(--rule-2);border-radius:7px;background:var(--ink-0);color:var(--paper);font:inherit;font-size:.9rem;font-variant-numeric:tabular-nums}
.calc input:focus{outline:0;border-color:var(--brass)}
.calc__out{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:.4rem;margin-top:.3rem}
.calc__out div{padding:.5rem;border:1px solid var(--rule-2);border-radius:8px;text-align:center}
.calc__out small{display:block;font-size:.7rem;color:var(--dim)}
.calc__out b{font-size:.92rem;color:var(--paper);font-variant-numeric:tabular-nums}
.calc__out div:nth-child(2){border-color:var(--brass)}
@media (prefers-reduced-motion:reduce){.tray,.peek,.toastp{transition:none}}`;
  const st = document.createElement("style"); st.id = "acl-plus-css"; st.textContent = css; document.head.appendChild(st);

  let toastEl, toastT;
  const toast = (msg) => {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toastp"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("toastp--on");
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("toastp--on"), 2600);
  };
  const ICON = {
    play: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
    plus: '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'
  };
  /* Mengamati isi dialog detail yang dibuat app.js, lalu menambahkan bagian dari berkas ini. */
  const onDialog = (fn) => { if (!dBody) return; new MutationObserver(() => fn()).observe(dBody, { childList: true }); };

  /* =================== Knowledges =================== */
  const vGrid = $("#video-grid");
  if (vGrid) {
    const BAB = {
      v1: [["Kenapa prompt diulang-ulang", "Hasil meleset biasanya karena konteks yang hilang, bukan karena AI-nya."], ["Empat lapis: peran, konteks, tugas, format", "Isi keempatnya sebelum menekan kirim."], ["Memberi contoh keluaran", "Satu contoh yang baik menghemat tiga kali revisi."], ["Menyimpan prompt jadi template", "Ganti bagian yang berubah, simpan sisanya."]],
      v2: [["Memilih ide induk", "Pilih ide yang punya minimal tiga sudut pandang."], ["Memecah jadi beberapa sudut", "Mitos, langkah, kesalahan, cerita, dan angka."], ["Hook untuk tiap potongan", "Tiga detik pertama menentukan apakah orang bertahan."], ["Jadwal tayang bergilir", "Sebar sepuluh potongan dalam dua minggu."]],
      v3: [["Uji ukuran jempol", "Lihat thumbnail di ukuran 120 piksel sebelum dipakai."], ["Tiga kata, satu wajah", "Teks pendek dan satu titik fokus."], ["Kontras, bukan warna ramai", "Teks terang di latar gelap, atau sebaliknya."], ["Membuat versi A dan B", "Bandingkan dua versi pada minggu yang sama."]],
      v4: [["Memilih karakter suara", "Sesuaikan suara dengan jenis konten, bukan selera pribadi."], ["Tanda baca sebagai napas", "Koma untuk jeda pendek, titik untuk jeda penuh."], ["Mengatur tempo", "Naskah 30 detik idealnya sekitar 75 kata."], ["Menyatukan dengan musik", "Turunkan musik saat suara masuk."]],
      v5: [["Memetakan pekerjaan berulang", "Catat tugas yang sama setiap minggu."], ["Kalender di spreadsheet", "Satu baris untuk satu konten, lengkap dengan statusnya."], ["Pemicu dan alur", "Ide masuk, draf dibuat, kamu tinggal meninjau."], ["Mencatat hasil", "Isi angka tayangan setelah 48 jam."]],
      v6: [["Bahasa gerak kamera", "Dolly, pan, orbit, dan crane memberi kesan berbeda."], ["Menulis gerak di prompt", "Sebut subjek dulu, lalu arah dan kecepatan gerak."], ["Durasi yang wajar", "Satu gerakan cukup untuk 3 sampai 6 detik."], ["Kombinasi yang sering gagal", "Hindari dua gerakan besar dalam satu klip."]],
      v7: [["Menentukan satu pertanyaan", "Riset dimulai dari satu keputusan yang mau diambil."], ["Membaca kolom komentar", "Kumpulkan keluhan yang muncul berulang."], ["Merangkum dengan AI", "Minta AI mengelompokkan, lalu periksa sendiri."], ["Mengubah temuan jadi ide", "Satu keluhan bisa menjadi satu konten."]],
      v8: [["Menghitung jam sebenarnya", "Masukkan revisi dan komunikasi ke hitungan."], ["Biaya alat dan langganan", "Bagi biaya bulanan ke setiap proyek."], ["Tiga paket harga", "Dasar, standar, dan lengkap memudahkan klien memilih."], ["Menulis penawaran", "Mulai dari masalah klien, bukan daftar fitur."]],
      v9: [["Menentukan rasa channel", "Pilih tiga kata sifat untuk channel-mu."], ["Palet dan huruf", "Dua warna utama dan satu jenis huruf sudah cukup."], ["Template yang konsisten", "Posisi teks dan logo tetap sama di tiap konten."], ["Kapan boleh berubah", "Ubah gaya hanya setelah membaca data."]]
    };
    const CUT = [0, .22, .5, .78];
    const secs = (d) => d.split(":").reduce((m, x) => m * 60 + +x, 0);
    const fmt = (s) => { s = Math.max(0, Math.floor(s)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
    const dur = (v) => secs(v.dur);
    const byId = (id) => D.videos.find((v) => v.id === id);
    const watched = () => store.get("acl-tonton", {});
    const setWatched = (id, t) => { const w = watched(); if (t > 0) w[id] = Math.round(t); else delete w[id]; store.set("acl-tonton", w); };
    const num = (v) => String(D.videos.indexOf(v) + 1).padStart(2, "0");
    let urut = !!store.get("acl-urut", false);
    const locked = () => {
      const s = new Set(); if (!urut) return s;
      const d = doneSet(); let blocked = false;
      D.videos.forEach((v) => { if (blocked) s.add(v.id); else if (!d.has(v.id)) blocked = true; });
      return s;
    };
    const toneOf = (id) => { const c = vGrid.querySelector('[data-open="' + id + '"]'); return (c && c.style.getPropertyValue("--tone")) || "var(--brass)"; };

    const panel = document.createElement("div");
    panel.innerHTML = '<div class="kls"><div class="kls__ring" aria-hidden="true"><span>0%</span></div><div class="kls__txt"><b>Kemajuan kelas</b><span></span></div>'
      + '<label class="kls__sw"><span>Mode kelas berurutan</span><input type="checkbox" role="switch" aria-describedby="kls-ket"></label></div>'
      + '<div class="lanjut" hidden><p class="lanjut__h">Lanjutkan menonton</p><div class="lanjut__row"></div></div>';
    vGrid.before(panel);
    const ring = $(".kls__ring", panel), ket = $(".kls__txt span", panel), sw = $(".kls__sw input", panel), lan = $(".lanjut", panel), row = $(".lanjut__row", panel);
    ket.id = "kls-ket"; sw.checked = urut;
    sw.addEventListener("change", () => {
      urut = sw.checked; store.set("acl-urut", urut); refresh();
      toast(urut ? "Mode berurutan aktif. Kelas berikutnya terbuka setelah kelas sebelumnya selesai." : "Mode berurutan mati. Semua kelas bisa dibuka.");
    });

    const refresh = () => {
      const d = doneSet(), w = watched(), lk = locked();
      const n = D.videos.filter((v) => d.has(v.id)).length, p = Math.round(n / D.videos.length * 100);
      const left = D.videos.filter((v) => !d.has(v.id)).reduce((m, v) => m + Math.max(0, dur(v) - (w[v.id] || 0)), 0);
      ring.style.setProperty("--p", p); $("span", ring).textContent = p + "%";
      const jam = Math.floor(left / 3600), mnt = Math.round(left % 3600 / 60);
      ket.textContent = n + " dari " + D.videos.length + " video selesai" + (left ? " · sisa " + (jam ? jam + " jam " : "") + mnt + " menit" : " · semua kelas tuntas");
      const inProg = D.videos.filter((v) => w[v.id] && !d.has(v.id) && !lk.has(v.id));
      lan.hidden = !inProg.length;
      row.innerHTML = inProg.map((v) => { const pct = Math.min(100, w[v.id] / dur(v) * 100); return '<button type="button" class="lj" data-lanjut="' + v.id + '" style="--tone:' + toneOf(v.id) + '"><span class="lj__th">' + ICON.play + '</span><span><span class="lj__t">' + esc(v.title) + '</span><span class="lj__m"><span class="lj__bar"><i style="width:' + pct.toFixed(1) + '%"></i></span>sisa ' + fmt(dur(v) - w[v.id]) + "</span></span></button>"; }).join("");
      $$(".video[data-open]", vGrid).forEach((card) => {
        const id = card.dataset.open, v = byId(id), th = $(".thumb", card); if (!v || !th) return;
        let tp = $(".tp", th); const pct = d.has(id) ? 0 : Math.min(100, (w[id] || 0) / dur(v) * 100);
        if (pct > 0) { if (!tp) { tp = document.createElement("span"); tp.className = "tp"; tp.innerHTML = "<i></i>"; th.appendChild(tp); } $("i", tp).style.width = pct.toFixed(1) + "%"; } else if (tp) tp.remove();
        let tk = $(".tk", th);
        if (d.has(id)) { if (!tk) { tk = document.createElement("span"); tk.className = "tk"; tk.innerHTML = ICON.check + "Selesai"; th.appendChild(tk); } } else if (tk) tk.remove();
        let lkEl = $(".lk", th); const isLk = lk.has(id);
        card.classList.toggle("video--lock", isLk);
        if (isLk) {
          const prev = D.videos[D.videos.indexOf(v) - 1];
          if (!lkEl) { lkEl = document.createElement("span"); lkEl.className = "lk"; th.appendChild(lkEl); }
          lkEl.innerHTML = ICON.lock + "<span>Terbuka setelah Kelas " + num(prev) + " selesai</span>";
          card.setAttribute("aria-disabled", "true");
        } else { if (lkEl) lkEl.remove(); card.removeAttribute("aria-disabled"); }
      });
    };
    new MutationObserver(refresh).observe(vGrid, { childList: true });
    /* Kartu terkunci tidak membuka dialog; klik ditangkap sebelum sampai ke app.js. */
    document.addEventListener("click", (e) => {
      const c = e.target.closest(".video--lock");
      if (c && vGrid.contains(c)) {
        e.preventDefault(); e.stopPropagation();
        const v = byId(c.dataset.open), prev = D.videos[D.videos.indexOf(v) - 1];
        toast("Selesaikan dulu Kelas " + num(prev) + ": " + prev.title + ".");
      }
    }, true);
    row.addEventListener("click", (e) => { const b = e.target.closest("[data-lanjut]"); if (b && window.ACL_OPEN && window.ACL_OPEN.knowledges) window.ACL_OPEN.knowledges(b.dataset.lanjut); });
    document.addEventListener("click", (e) => { if (e.target.closest("[data-toggle]")) setTimeout(refresh, 0); });

    /* Pemutar pratinjau di dialog video */
    let timer = 0, cur = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = 0; } if (cur) { setWatched(cur.v.id, cur.t >= cur.d ? 0 : cur.t); cur.paint(); } };
    onDialog(() => {
      const tg = dBody.querySelector("[data-toggle]"), th = dBody.querySelector(".thumb");
      if (!tg || !th || th.classList.contains("thumb--pl")) return;
      const v = byId(tg.dataset.toggle); if (!v) return;
      stop();
      const d = dur(v), bab = BAB[v.id] || [], starts = CUT.map((c) => Math.round(c * d));
      const SPEEDS = [1, 2, 5, 10];
      const state = { v, d, t: Math.min(watched()[v.id] || 0, d), sp: Math.max(0, SPEEDS.indexOf(store.get("acl-laju", 1))), paint: null };
      if (doneSet().has(v.id) && !watched()[v.id]) state.t = 0;
      th.classList.add("thumb--pl");
      th.insertAdjacentHTML("beforeend", '<span class="pl__scene" aria-live="polite"><span class="pl__bab"></span><span class="pl__t"></span><span class="pl__s"></span></span><button type="button" class="pl__big" aria-label="Putar">' + ICON.play.replace(/16/g, "26") + "</button>");
      const ctl = document.createElement("div");
      ctl.innerHTML = '<div class="pl"><button type="button" class="pl__pp" aria-label="Putar">' + ICON.play + '</button><div class="pl__bar" role="slider" tabindex="0" aria-label="Posisi video" aria-valuemin="0" aria-valuemax="' + d + '"><i class="pl__fill"></i>'
        + starts.slice(1).map((s) => '<b class="pl__tick" style="left:' + (s / d * 100).toFixed(2) + '%"></b>').join("") + '</div><span class="pl__time"></span><button type="button" class="pl__sp" aria-label="Kecepatan putar">' + SPEEDS[state.sp] + '×</button></div>'
        + '<ol class="pl__ch" aria-label="Bab">' + bab.map((b, i) => '<li><button type="button" data-seek="' + starts[i] + '"><span>' + fmt(starts[i]) + "</span>" + esc(b[0]) + "</button></li>").join("") + "</ol>"
        + '<p class="pl__note">Pratinjau pemutar: tiap bab tampil sebagai ringkasan poin. Posisi tontonan tersimpan di perangkat ini, jadi kamu bisa melanjutkan kapan saja.</p><div class="pl__next"></div>';
      th.after(ctl);
      const pp = $(".pl__pp", ctl), big = $(".pl__big", th), bar = $(".pl__bar", ctl), fill = $(".pl__fill", ctl), time = $(".pl__time", ctl), spb = $(".pl__sp", ctl), next = $(".pl__next", ctl);
      const idx = () => { let k = 0; starts.forEach((s, i) => { if (state.t >= s) k = i; }); return k; };
      state.paint = () => {
        const k = idx(), b = bab[k] || ["", ""];
        fill.style.width = (state.t / d * 100).toFixed(2) + "%";
        time.textContent = fmt(state.t) + " / " + v.dur;
        bar.setAttribute("aria-valuenow", Math.round(state.t)); bar.setAttribute("aria-valuetext", fmt(state.t) + " dari " + v.dur + ", bab " + (k + 1));
        $(".pl__bab", th).textContent = "Bab " + (k + 1) + " dari " + bab.length; $(".pl__t", th).textContent = b[0]; $(".pl__s", th).textContent = b[1];
        $$(".pl__ch button", ctl).forEach((x, i) => x.setAttribute("aria-current", i === k));
        big.setAttribute("aria-label", state.t > 0 && state.t < d ? "Lanjutkan dari " + fmt(state.t) : "Putar");
      };
      const playing = (on) => { pp.innerHTML = on ? ICON.pause : ICON.play; pp.setAttribute("aria-label", on ? "Jeda" : "Putar"); th.classList.toggle("thumb--on", on || state.t > 0); };
      const finish = () => {
        stop(); playing(false); state.t = d; state.paint(); setWatched(v.id, 0);
        const btn = dBody.querySelector('[data-toggle="' + v.id + '"]');
        if (btn && btn.dataset.on !== "true") btn.click();
        const nv = D.videos[D.videos.indexOf(v) + 1];
        toast("Kelas " + num(v) + " selesai ✓");
        next.innerHTML = nv ? '<button type="button" class="btn btn--solid" data-lanjut-ke="' + nv.id + '">Lanjut ke Kelas ' + num(nv) + ": " + esc(nv.title) + "</button>" : "";
        refresh();
      };
      const play = () => {
        if (timer) { stop(); playing(false); return; }
        if (state.t >= d) state.t = 0;
        cur = state; playing(true); next.innerHTML = "";
        let last = performance.now(), saved = 0;
        timer = setInterval(() => {
          const now = performance.now(); state.t = Math.min(d, state.t + (now - last) / 1000 * SPEEDS[state.sp]); last = now;
          state.paint();
          if (now - saved > 1000) { setWatched(v.id, state.t); saved = now; }
          if (state.t >= d) finish();
        }, reduce ? 500 : 200);
      };
      const seek = (t) => { state.t = Math.max(0, Math.min(d - 1, t)); setWatched(v.id, state.t); state.paint(); th.classList.add("thumb--on"); };
      pp.addEventListener("click", play); big.addEventListener("click", play);
      spb.addEventListener("click", () => { state.sp = (state.sp + 1) % SPEEDS.length; store.set("acl-laju", SPEEDS[state.sp]); spb.textContent = SPEEDS[state.sp] + "×"; });
      const fromX = (x) => { const r = bar.getBoundingClientRect(); return (x - r.left) / r.width * d; };
      bar.addEventListener("pointerdown", (e) => { bar.setPointerCapture(e.pointerId); seek(fromX(e.clientX)); });
      bar.addEventListener("pointermove", (e) => { if (bar.hasPointerCapture(e.pointerId)) seek(fromX(e.clientX)); });
      bar.addEventListener("keydown", (e) => { const k = { ArrowRight: 10, ArrowLeft: -10, PageUp: 60, PageDown: -60 }[e.key]; if (k) { e.preventDefault(); seek(state.t + k); } if (e.key === "Home") { e.preventDefault(); seek(0); } if (e.key === "End") { e.preventDefault(); seek(d - 1); } });
      ctl.addEventListener("click", (e) => {
        const s = e.target.closest("[data-seek]"); if (s) seek(+s.dataset.seek);
        const n = e.target.closest("[data-lanjut-ke]"); if (n && window.ACL_OPEN) { stop(); window.ACL_OPEN.knowledges(n.dataset.lanjutKe); }
      });
      state.paint(); th.classList.toggle("thumb--on", state.t > 0); cur = state;
    });
    if (dlg) dlg.addEventListener("close", () => { stop(); cur = null; refresh(); });
    refresh();
  }

  /* =================== Resources =================== */
  const rGrid = $("#resource-grid");
  if (rGrid) {
    const byId = (id) => D.resources.find((r) => r.id === id);
    const rp = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
    const PV = {
      r1: '<pre><b>PERAN</b>   Kamu editor konten untuk akun kuliner lokal.\n<b>KONTEKS</b> Audiens 18–25 tahun, Instagram, promo kopi susu.\n<b>TUGAS</b>   Tulis 3 caption, maksimal 2 kalimat.\n<b>FORMAT</b>  Daftar bernomor, tanpa emoji berlebihan.</pre><p class="ft">Ganti isi tiap lapis, susunannya tetap.</p>',
      r2: '<table><tr><td>0–3 dtk</td><td>Hook: pertanyaan atau angka yang mengejutkan</td></tr><tr><td>3–15 dtk</td><td>Isi: satu ide, satu contoh</td></tr><tr><td>15–25 dtk</td><td>Bukti: hasil sebelum dan sesudah</td></tr><tr><td>25–30 dtk</td><td>Ajakan: satu tindakan saja</td></tr></table>',
      r3: '<div class="gs"><div><em style="background:linear-gradient(90deg,#111 50%,#f5d000 50%)"></em><span><b>Kontras tegas</b>: latar gelap, teks kuning, satu wajah.</span></div><div><em style="background:linear-gradient(90deg,#f3e6e8 50%,#9ab8c9 50%)"></em><span><b>Minimal pastel</b>: dua warna lembut, banyak ruang kosong.</span></div><div><em style="background:linear-gradient(90deg,#1d1a24 50%,#d9b38c 50%)"></em><span><b>Editorial gelap</b>: huruf serif besar, foto redup.</span></div></div>',
      r4: '<table><tr><td>Senin 08.00</td><td>Ide baru masuk ke spreadsheet</td></tr><tr><td>Rabu 08.00</td><td>Draf naskah dibuat, tinggal ditinjau</td></tr><tr><td>Jumat 16.00</td><td>Angka tayangan dicatat otomatis</td></tr></table><p class="ft">Tiga pemicu, satu lembar kalender.</p>',
      r5: '<ol><li>Siapa yang paling sering membeli produk seperti ini, dan kapan?</li><li>Keluhan apa yang paling sering muncul di ulasan pesaing?</li><li>Kata apa yang mereka pakai saat mencari solusinya?</li></ol><p class="ft">3 dari 12 prompt berurutan.</p>',
      r6: '<pre>Kamu tahu<b>…</b> kenapa video pertamamu sepi<b>?</b>\nKarena tiga detik awalnya kosong<b>.</b> <b>—</b> Mari kita isi<b>.</b></pre><p class="ft">“…” jeda panjang, “—” jeda tegas, “.” napas penuh.</p>',
      r7: '<div class="sw"><i style="background:#1b1b22"></i><i style="background:#f2eee8"></i><i style="background:#e0a458"></i><i style="background:#5c7a8a"></i><i style="background:#c8553d"></i></div><table><tr><td>Teks terang di latar gelap</td><td class="ok">15,8 : 1 ✓</td></tr><tr><td>Aksen di latar gelap</td><td class="ok">8,1 : 1 ✓</td></tr></table>',
      r8: '<table><tr><td>Tanya harga</td><td>Balas singkat + tautan katalog</td></tr><tr><td>Pujian</td><td>Terima kasih + satu pertanyaan balik</td></tr><tr><td>Keluhan</td><td>Tandai, dibalas manual oleh kamu</td></tr></table>',
      r9: '<table><tr><td>Dolly in</td><td>Kamera maju pelan, 3–4 detik</td></tr><tr><td>Orbit</td><td>Mengitari subjek, 5–6 detik</td></tr><tr><td>Crane up</td><td>Naik membuka latar, sekitar 4 detik</td></tr></table>',
      r10: '<div class="calc"><label>Jam kerja per proyek<input type="number" inputmode="numeric" min="0" step="1" value="6" data-c="jam"></label><label>Tarif per jam (Rp)<input type="number" inputmode="numeric" min="0" step="5000" value="75000" data-c="tarif"></label><label>Biaya alat (Rp)<input type="number" inputmode="numeric" min="0" step="10000" value="150000" data-c="alat"></label><label>Margin (%)<input type="number" inputmode="numeric" min="0" max="200" step="5" value="20" data-c="margin"></label><div class="calc__out" aria-live="polite"><div><small>Dasar</small><b data-o="0"></b></div><div><small>Standar</small><b data-o="1"></b></div><div><small>Lengkap</small><b data-o="2"></b></div></div></div><p class="ft">Standar = (jam × tarif + alat) × margin. Dasar 70%, lengkap 160%.</p>',
      r11: '<ol><li><b>Masalah klien</b> dalam satu kalimat</li><li><b>Proses</b>: tiga langkah yang kamu kerjakan</li><li><b>Hasil</b>: angka sebelum dan sesudah</li><li><b>Testimoni</b> singkat dari klien</li></ol>',
      r12: '<table><tr><td>CC0</td><td>Bebas dipakai, tanpa atribusi</td></tr><tr><td>CC BY</td><td>Boleh, wajib cantumkan pembuat</td></tr><tr><td>Royalty-free</td><td>Bayar sekali, cek batas platform</td></tr></table>'
    };
    const calc = (box) => {
      const g = (k) => +($('[data-c="' + k + '"]', box) || {}).value || 0;
      const std = (g("jam") * g("tarif") + g("alat")) * (1 + g("margin") / 100);
      [0.7, 1, 1.6].forEach((m, i) => { const o = $('[data-o="' + i + '"]', box); if (o) o.textContent = rp(std * m); });
    };
    document.addEventListener("input", (e) => { const b = e.target.closest(".calc"); if (b) calc(b); });
    const pvHtml = (r) => '<div class="pv">' + (PV[r.id] || "<ul>" + r.points.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul>") + "</div>";

    /* ---- Racik paket ---- */
    let pk = store.get("acl-paket", []).filter((id) => byId(id));
    const tray = document.createElement("div");
    tray.className = "tray";
    tray.innerHTML = '<button type="button" class="tray__pill" aria-expanded="false" aria-controls="tray-sheet">' + ICON.check + '<b>Paket saya</b><span class="tray__more">Lihat isi</span><span class="tray__c">0</span></button>'
      + '<div class="tray__sheet" id="tray-sheet" role="dialog" aria-label="Paket saya" hidden><div class="tray__hd"><div><b class="tray__n">Paket saya</b><small>Ketuk judul untuk melihat isinya. Unduh untuk menyimpan semuanya jadi satu catatan.</small></div><button type="button" class="tray__close" data-t="tutup" aria-label="Tutup paket">✕</button></div>'
      + '<ul class="tray__list"></ul><div class="tray__ft"><button type="button" class="tray__go" data-t="unduh">Unduh catatan</button><button type="button" data-t="salin">Salin teks</button><button type="button" data-t="kosong" aria-label="Kosongkan paket">Kosongkan</button></div></div>';
    document.body.appendChild(tray);
    const list = $(".tray__list", tray), sheet = $(".tray__sheet", tray), pill = $(".tray__pill", tray);
    const openSheet = (on) => {
      sheet.hidden = !on; tray.classList.toggle("tray--open", on); pill.setAttribute("aria-expanded", on);
      document.documentElement.classList.toggle("tray-open", on); if (on && toastEl) toastEl.classList.remove("toastp--on");
      if (on) { const d = $("details", list); if (d && !$("details[open]", list)) d.open = true; $$(".calc", list).forEach(calc); $(".tray__close", tray).focus({ preventScroll: true }); }
    };
    pill.addEventListener("click", () => openSheet(true));
    /* Menutup sendiri saat mengetuk di luar atau menekan Esc */
    document.addEventListener("pointerdown", (e) => { if (!sheet.hidden && !tray.contains(e.target) && !e.target.closest(".pk")) openSheet(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { openSheet(false); pill.focus(); } });
    const text = () => {
      const out = ["# Paket saya, AI Creator Labs", "", "Dirakit dari portal AI Creator Labs, " + new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) + ".", ""];
      pk.map(byId).forEach((r, i) => {
        out.push("## " + (i + 1) + ". " + r.title, r.cat + " · " + r.format + " · " + r.level, "", r.desc, "");
        r.points.forEach((p) => out.push("- " + p));
        const box = document.createElement("div"); box.innerHTML = PV[r.id] || "";
        if (r.id === "r10") { box.querySelectorAll(".calc__out, .calc").forEach((n) => n.remove()); out.push("", "Rumus: (jam kerja × tarif per jam + biaya alat) × (1 + margin)."); }
        $$("pre, tr, li", box).forEach((n) => { const t = n.tagName === "TR" ? $$("td", n).map((c) => c.textContent.trim()).join(": ") : n.textContent.trim(); if (t) out.push((n.tagName === "PRE" ? "" : "  · ") + t); });
        out.push("");
      });
      out.push("---", "Desain dan kode portal © 2026 Muhammad Rafli Zakaria.");
      return out.join("\n");
    };
    const paintPk = () => {
      store.set("acl-paket", pk);
      $$(".card[data-open]", rGrid).forEach((card) => {
        const id = card.dataset.open, top = $(".card__top", card); if (!top) return;
        let b = $(".pk", top);
        if (!b) { b = document.createElement("span"); b.className = "pk"; b.setAttribute("role", "checkbox"); b.tabIndex = 0; b.innerHTML = ICON.plus; top.appendChild(b); }
        const on = pk.includes(id), r = byId(id);
        b.setAttribute("aria-checked", on); b.innerHTML = on ? ICON.check : ICON.plus;
        b.setAttribute("aria-label", (on ? "Keluarkan dari paket: " : "Masukkan ke paket: ") + (r ? r.title : ""));
        b.title = on ? "Keluarkan dari paket" : "Masukkan ke paket";
        card.classList.toggle("card--pk", on);
      });
      const n = pk.length;
      tray.classList.toggle("tray--on", n > 0);
      document.documentElement.classList.toggle("has-tray", n > 0);
      $(".tray__c", tray).textContent = n;
      pill.setAttribute("aria-label", "Buka paket saya, " + n + " resource");
      $(".tray__n", tray).textContent = "Paket saya · " + n + " resource";
      const was = $$("details[open]", list).map((d) => d.dataset.id);
      list.innerHTML = pk.map(byId).map((r) => '<li><details data-id="' + r.id + '"' + (was.includes(r.id) ? " open" : "") + '><summary><span>' + esc(r.title) + '<small>' + esc(r.cat) + ' · ' + esc(r.format) + '</small></span></summary><div class="tray__body">' + pvHtml(r) + '<button type="button" class="tray__x" data-x="' + r.id + '">Keluarkan dari paket</button></div></details></li>').join("");
      $$(".calc", list).forEach(calc);
      if (!n) openSheet(false);
      const db = dBody && dBody.querySelector("[data-pk-dlg]");
      if (db) { const on = pk.includes(db.dataset.pkDlg); db.textContent = on ? "Ada di paket ✓" : "Masukkan ke paket"; db.setAttribute("aria-pressed", on); }
    };
    const togglePk = (id) => {
      const r = byId(id); if (!r) return;
      const on = pk.includes(id); pk = on ? pk.filter((x) => x !== id) : [...pk, id];
      paintPk(); toast(on ? "Dikeluarkan dari paket." : "Masuk paket: " + r.title + ".");
    };
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".pk");
      if (b && rGrid.contains(b)) { e.preventDefault(); e.stopPropagation(); togglePk(b.closest("[data-open]").dataset.open); }
    }, true);
    document.addEventListener("keydown", (e) => {
      const b = e.target.closest && e.target.closest(".pk");
      if (b && (e.key === " " || e.key === "Enter")) { e.preventDefault(); e.stopPropagation(); togglePk(b.closest("[data-open]").dataset.open); }
    }, true);
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-pk-dlg]"); if (b) togglePk(b.dataset.pkDlg); });
    const copy = async (s) => { try { await navigator.clipboard.writeText(s); return true; } catch (e) { const t = document.createElement("textarea"); t.value = s; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (x) {} t.remove(); return ok; } };
    tray.addEventListener("click", async (e) => {
      const x = e.target.closest("[data-x]"); if (x) { togglePk(x.dataset.x); return; }
      const t = (e.target.closest("[data-t]") || {}).dataset; if (!t || !t.t) return;
      if (t.t === "tutup") { openSheet(false); pill.focus({ preventScroll: true }); }
      if (t.t === "salin") toast((await copy(text())) ? "Isi paket tersalin. Tempel di catatan atau dokumenmu." : "Gagal menyalin. Coba tombol unduh.");
      if (t.t === "unduh") { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text()], { type: "text/markdown;charset=utf-8" })); a.download = "paket-ai-creator-labs.md"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast("Paket diunduh sebagai paket-ai-creator-labs.md"); }
      if (t.t === "kosong") { pk = []; paintPk(); toast("Paket dikosongkan."); }
    });
    new MutationObserver(paintPk).observe(rGrid, { childList: true });
    paintPk();

    /* ---- Pratinjau saat kursor diarahkan (perangkat dengan mouse) ---- */
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const peek = document.createElement("div"); peek.className = "peek"; peek.setAttribute("aria-hidden", "true"); document.body.appendChild(peek);
    let showT = 0, hideT = 0, peekFor = null;
    const hide = () => { clearTimeout(showT); peek.classList.remove("peek--on"); peekFor = null; };
    const place = (card) => {
      const r = card.getBoundingClientRect(), w = peek.offsetWidth, h = peek.offsetHeight, m = 12;
      let x = r.right + m; if (x + w > innerWidth - m) x = r.left - w - m; if (x < m) x = Math.max(m, Math.min(innerWidth - w - m, r.left));
      let y = Math.max(m, Math.min(innerHeight - h - m, r.top));
      if (x === Math.max(m, Math.min(innerWidth - w - m, r.left)) && r.left - w - m < m) y = r.bottom + m + h > innerHeight ? Math.max(m, r.top - h - m) : r.bottom + m;
      peek.style.left = x + "px"; peek.style.top = y + "px";
    };
    const show = (card) => {
      const r = byId(card.dataset.open); if (!r) return;
      peekFor = card; peek.style.setProperty("--tone", card.style.getPropertyValue("--tone") || "var(--brass)");
      peek.innerHTML = '<p class="peek__h"><span>Cuplikan isi</span><span>' + esc(r.format) + "</span></p>" + pvHtml(r);
      const c = $(".calc", peek); if (c) calc(c);
      place(card); peek.classList.add("peek--on");
    };
    rGrid.addEventListener("pointerover", (e) => {
      if (!fine.matches || e.pointerType === "touch") return;
      const card = e.target.closest(".card[data-open]"); if (!card || card === peekFor) { clearTimeout(hideT); return; }
      clearTimeout(showT); clearTimeout(hideT); showT = setTimeout(() => show(card), peek.classList.contains("peek--on") ? 60 : 380);
    });
    rGrid.addEventListener("pointerout", (e) => { if (!e.relatedTarget || !peek.contains(e.relatedTarget)) { clearTimeout(showT); hideT = setTimeout(hide, 160); } });
    peek.addEventListener("pointerenter", () => clearTimeout(hideT));
    peek.addEventListener("pointerleave", (e) => { if (!peekFor || !peekFor.contains(e.relatedTarget)) hideT = setTimeout(hide, 160); });
    addEventListener("scroll", () => { if (peek.classList.contains("peek--on") && !peek.matches(":hover")) hide(); }, { passive: true });
    rGrid.addEventListener("click", hide);

    /* ---- Cuplikan dan tombol paket di dialog detail (juga untuk layar sentuh) ---- */
    onDialog(() => {
      const tg = dBody.querySelector("[data-toggle]"); if (!tg || dBody.querySelector(".cup")) return;
      const r = byId(tg.dataset.toggle); if (!r) return;
      const ul = dBody.querySelector("ul"); const box = document.createElement("div"); box.className = "cup";
      box.innerHTML = '<p class="cup__h">Cuplikan isi</p>' + pvHtml(r);
      (ul || tg.parentNode).after(box);
      const c = $(".calc", box); if (c) calc(c);
      const acts = dBody.querySelector(".dlg__acts");
      if (acts && !acts.querySelector("[data-pk-dlg]")) acts.insertAdjacentHTML("beforeend", '<button class="btn btn--ghost" type="button" data-pk-dlg="' + r.id + '" aria-pressed="false">Masukkan ke paket</button>');
      paintPk();
    });
  }
})();
