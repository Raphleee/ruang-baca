/* © 2026 Muhammad Rafli Zakaria. Portal AI Creator Labs, karya lomba Monetin. Hak cipta tetap pada pembuat sampai ada kesepakatan tertulis. */
/* ---------- Suasana mengikuti waktu pengunjung ---------- */
window.ACL_TIME = (() => {
  const PH = {
    pagi:  { label: "Selamat pagi",  win: ["#f2c7a2", "#a98bb8"], glow: "236,186,160", glow2: "245,205,180", stars: false },
    siang: { label: "Selamat siang", win: ["#c4d9f2", "#7e9bd0"], glow: "170,196,240", glow2: "200,215,245", stars: false },
    sore:  { label: "Selamat sore",  win: ["#f1c487", "#b9768c"], glow: "238,190,140", glow2: "240,200,170", stars: false },
    malam: { label: "Selamat malam", win: ["#b9b0e6", "#5d5592"], glow: "150,140,220", glow2: "190,175,235", stars: true }
  };
  const ORDER = ["pagi", "siang", "sore", "malam"];
  const byHour = (hh) => (hh >= 5 && hh < 10 ? "pagi" : hh >= 10 && hh < 15 ? "siang" : hh >= 15 && hh < 18 ? "sore" : "malam");
  const q = new URLSearchParams(location.search).get("waktu");
  let cur = PH[q] ? q : byHour(new Date().getHours());
  let manual = !!PH[q];
  const subs = [];
  const api = {
    get name() { return cur; }, get p() { return PH[cur]; }, PH, ORDER,
    on(fn) { subs.push(fn); },
    set(n) { cur = n; document.documentElement.dataset.waktu = n; subs.forEach((f) => { try { f(n); } catch (e) {} }); },
    next() { const n = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]; manual = n !== byHour(new Date().getHours()); api.set(n); }
  };
  document.documentElement.dataset.waktu = cur;
  const chip = () => document.getElementById("waktu");
  const fmt = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, "0")}.${String(d.getMinutes()).padStart(2, "0")}`; };
  const paintChip = () => { const c = chip(); if (!c) return; const lab = manual ? `Suasana ${cur}` : PH[cur].label; c.innerHTML = `<i aria-hidden="true">↻</i>${lab} <span>· ${fmt()}</span>`; c.title = "Ketuk untuk mengganti suasana ruang baca"; c.setAttribute("aria-label", `${lab}, pukul ${fmt()}. Ketuk untuk mengganti suasana ruang baca`); };
  setInterval(() => { const real = byHour(new Date().getHours()); if (!manual && real !== cur) api.set(real); else paintChip(); }, 20000);
  api.on(paintChip);
  document.addEventListener("DOMContentLoaded", () => { paintChip(); const c = chip(); if (c && !c.dataset.bound) { c.dataset.bound = 1; c.addEventListener("click", api.next); } });
  if (document.readyState !== "loading") setTimeout(() => { paintChip(); const c = chip(); if (c && !c.dataset.bound) { c.dataset.bound = 1; c.addEventListener("click", api.next); } }, 0);
  return api;
})();

(() => {
  const D = window.ACL;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);

  /* ---------- Warna & motif per topik ---------- */
  const TONE = { Prompting: "#c6b9ea", Video: "#e6b9c1", Desain: "#e3cdb6", Otomasi: "#b9cdd0", Bisnis: "#d4ccb0", Audio: "#bac6e2" };
  const TAG_TOPIC = { prompting: "Prompting", video: "Video", desain: "Desain", otomasi: "Otomasi", bisnis: "Bisnis" };
  const tone = (t) => TONE[t] || "#dbb6bb";
  const art = (topic, c) => {
    const o = (v) => `stroke="${c}" stroke-opacity="${v}" fill="none"`;
    switch (topic) {
      case "Prompting": return `<rect x="250" y="52" width="200" height="150" rx="10" ${o(.55)} stroke-width="1.5"/>
        ${[0, 1, 2, 3, 4].map((k) => `<rect x="270" y="${78 + k * 22}" width="${[150, 120, 160, 90, 60][k]}" height="6" rx="3" fill="${c}" fill-opacity="${k === 4 ? .9 : .28}"/>`).join("")}
        <rect x="336" y="164" width="3" height="16" fill="${c}"/><text x="262" y="44" fill="${c}" fill-opacity=".7" font-size="20" style="font-family:var(--sans)">›_</text>`;
      case "Video": return `${Array.from({ length: 11 }, (_, k) => `<rect x="${236 + k * 22}" y="24" width="12" height="9" rx="2" fill="${c}" fill-opacity=".35"/><rect x="${236 + k * 22}" y="237" width="12" height="9" rx="2" fill="${c}" fill-opacity=".35"/>`).join("")}
        <rect x="318" y="52" width="94" height="166" rx="10" ${o(.6)} stroke-width="1.5"/><path d="M352 110 L384 135 L352 160 Z" fill="${c}" fill-opacity=".85"/>`;
      case "Desain": return `${Array.from({ length: 7 }, (_, k) => `<line x1="${250 + k * 32}" y1="0" x2="${250 + k * 32}" y2="270" ${o(.12)}/>`).join("")}
        <circle cx="330" cy="120" r="56" fill="${c}" fill-opacity=".75"/><circle cx="380" cy="150" r="56" fill="${c}" fill-opacity=".38"/><circle cx="345" cy="175" r="40" fill="${c}" fill-opacity=".18"/>`;
      case "Otomasi": { const n = [[270, 80], [350, 60], [420, 120], [340, 150], [290, 200], [410, 210]];
        return `<path d="M270 80 L350 60 L420 120 L340 150 L290 200 M340 150 L410 210 M350 60 L340 150" ${o(.45)} stroke-width="1.5"/>
        ${n.map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${k === 2 ? 11 : 7}" fill="${c}" fill-opacity="${k === 2 ? .9 : .5}"/>`).join("")}`; }
      case "Bisnis": { const hs = [50, 78, 66, 112, 150];
        return `${hs.map((hh, k) => `<rect x="${262 + k * 38}" y="${222 - hh}" width="24" height="${hh}" fill="${c}" fill-opacity="${.2 + k * .14}"/>`).join("")}
        <path d="${hs.map((hh, k) => `${k ? "L" : "M"}${274 + k * 38} ${206 - hh}`).join(" ")}" ${o(.8)} stroke-width="2"/><line x1="250" y1="222" x2="460" y2="222" ${o(.4)}/>`; }
      default: return `${Array.from({ length: 34 }, (_, k) => { const hh = 14 + Math.abs(Math.sin(k * .55) * Math.cos(k * .18)) * 120; return `<rect x="${250 + k * 6}" y="${135 - hh / 2}" width="3" height="${hh}" rx="1.5" fill="${c}" fill-opacity=".6"/>`; }).join("")}`;
    }
  };
  const dot = () => "";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.dataset.gaya = "3"; /* Plum Malam (final) */

  /* ---------- Particles: small drifting points of light ---------- */
  const cv = $("#particles");
  if (cv) {
    const ctx = cv.getContext("2d");
    let w, h, dpr, pts = [], raf = 0, mote = "240,214,170";
    const readMote = () => { mote = getComputedStyle(document.documentElement).getPropertyValue("--mote").trim() || mote; };
    window.__aclMote = () => { readMote(); if (reduce) draw(false); };
    const make = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (w * h) / 20000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() < .55 ? Math.random() * w * .45 : Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3,
        vx: (Math.random() - 0.3) * 0.08, vy: (Math.random() - 0.6) * 0.07,
        a: Math.random() * 0.5 + 0.2, t: Math.random() * Math.PI * 2
      }));
    };
    const draw = (move) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (move) {
          p.x += p.vx; p.y += p.vy; p.t += 0.008;
          if (p.y < -4) p.y = h + 4; else if (p.y > h + 4) p.y = -4;
          if (p.x < -4) p.x = w + 4; else if (p.x > w + 4) p.x = -4;
        }
        const a = p.a * (0.65 + 0.35 * Math.sin(p.t));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(${mote},${a})`);
        g.addColorStop(1, `rgba(${mote},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
      }
    };
    const loop = () => { draw(true); raf = requestAnimationFrame(loop); };
    make();
    if (reduce) draw(false); else loop();
    addEventListener("resize", () => { make(); if (reduce) draw(false); });
    document.addEventListener("visibilitychange", () => {
      if (reduce) return;
      if (document.hidden) cancelAnimationFrame(raf); else loop();
    });
  }

  /* ---------- Dialog helper ---------- */
  const dlg = $("#detail");
  const openDialog = (html) => {
    if (!dlg) return;
    $(".dlg__body", dlg).innerHTML = html;
    dlg.showModal();
    dlg.focus();
  };
  if (dlg) {
    $(".dlg__close", dlg).addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* Progress kept on this device */
  const KEY = "acl-progress";
  const done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
  const toggleDone = (id, btn) => {
    done.has(id) ? done.delete(id) : done.add(id);
    localStorage.setItem(KEY, JSON.stringify([...done]));
    btn.textContent = done.has(id) ? "Sudah dipelajari ✓" : "Tandai sudah dipelajari";
    btn.dataset.on = done.has(id);
    document.querySelectorAll(`[data-done-for="${id}"]`).forEach((el) => (el.textContent = done.has(id) ? "Sudah dipelajari" : ""));
  };
  const doneButton = (id) =>
    `<button class="btn" type="button" data-toggle="${id}" data-on="${done.has(id)}">${done.has(id) ? "Sudah dipelajari ✓" : "Tandai sudah dipelajari"}</button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-toggle]");
    if (b) toggleDone(b.dataset.toggle, b);
  });
  /* Rak simpanan (per perangkat) */
  const SHELF = "acl-shelf";
  const shelfGet = () => { try { return JSON.parse(localStorage.getItem(SHELF)) || []; } catch (e) { return []; } };
  const shelfSet = (v) => { try { localStorage.setItem(SHELF, JSON.stringify(v)); } catch (e) {} document.dispatchEvent(new Event("acl-shelf")); };
  const saveButton = (key) => { const on = shelfGet().includes(key); return `<button class="btn btn--ghost save" type="button" data-save="${key}" aria-pressed="${on}">${on ? "Tersimpan di rak" : "Simpan ke rak"}</button>`; };
  window.ACL_SHELF = { get: shelfGet, set: shelfSet };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-save]"); if (!b) return;
    const k = b.dataset.save, s = shelfGet(), on = s.includes(k);
    shelfSet(on ? s.filter((x) => x !== k) : [...s, k]);
    b.setAttribute("aria-pressed", !on); b.textContent = !on ? "Tersimpan di rak" : "Simpan ke rak";
  });

  /* ---------- Generated video thumbnails (SVG, no external images) ---------- */
  const thumb = (v, i) => {
    const c = tone(v.topic), n = String(D.videos.indexOf(v) + 1).padStart(2, "0");
    return `<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="g${v.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2236"/><stop offset="1" stop-color="#120e18"/></linearGradient>
      <radialGradient id="l${v.id}" cx=".85" cy=".2" r=".9"><stop offset="0" stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
      <rect width="480" height="270" fill="url(#g${v.id})"/><rect width="480" height="270" fill="url(#l${v.id})"/>
      <g transform="translate(72 28) scale(.82)" opacity=".55">${art(v.topic, c)}</g>
      <text x="30" y="46" fill="${c}" font-size="14" letter-spacing="3" style="font-family:var(--sans)">KELAS ${n}</text>
      <text x="27" y="168" style="fill:var(--paper);font-family:var(--serif)" font-style="italic" font-size="${v.topic.length > 8 ? 48 : 58}">${esc(v.topic)}</text>
      <line x1="30" y1="190" x2="110" y2="190" stroke="${c}" stroke-width="2"/>
    </svg>`;
  };
  const playIcon = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`;

  /* ---------- Beranda: pustakawan (kolom chat yang menjawab dari koleksi) ---------- */
  const askForm = $("#ask");
  if (askForm) {
    const input = $("#ask-input"), thread = $("#chat");
    const CHATLINK = (page, id, q = "") => `${page}.html?${q}open=${id}`;
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const TOPIC_WORDS = {
      Prompting: ["prompt", "prompting", "perintah", "instruksi", "chatgpt", "claude", "bertanya", "riset"],
      Video: ["video", "shorts", "reels", "tiktok", "kamera", "konten pendek", "hook", "edit"],
      Desain: ["desain", "design", "thumbnail", "visual", "warna", "logo", "grafis", "font"],
      Otomasi: ["otomasi", "otomatis", "jadwal", "kalender", "alur", "workflow", "komentar"],
      Bisnis: ["bisnis", "harga", "klien", "jual", "jasa", "uang", "cuan", "portofolio", "lomba", "bounty"],
      Audio: ["audio", "suara", "voice", "voiceover", "voice-over", "musik", "lagu", "sfx"]
    };
    const TAG_OF = { Prompting: "prompting", Video: "video", Desain: "desain", Otomasi: "otomasi", Bisnis: "bisnis" };
    const LV = { Pemula: ["pemula", "dari nol", "baru mulai", "awam", "dasar"], Menengah: ["menengah"], Lanjut: ["lanjut", "mahir", "advanced"] };
    const findTopics = (q) => Object.keys(TOPIC_WORDS).filter((t) => TOPIC_WORDS[t].some((w) => q.includes(w)));
    const findLevel = (q) => Object.keys(LV).find((l) => LV[l].some((w) => q.includes(w)));
    const cardsFor = (topics, level) => {
      const lvOk = (x) => !level || x.level === level;
      const res = D.resources.filter((r) => topics.includes(r.cat) && lvOk(r)).map((r) => ({ kind: "Resource", t: r.title, d: r.desc, href: CHATLINK("resources", r.id) }));
      const vid = D.videos.filter((v) => topics.includes(v.topic) && lvOk(v)).map((v) => ({ kind: "Video", t: v.title, d: `${v.topic}, ${v.dur}`, href: CHATLINK("knowledges", v.id) }));
      const art = D.articles.filter((a) => topics.some((t) => TAG_OF[t] === a.tag)).map((a) => ({ kind: "Artikel", t: a.title, d: a.excerpt, href: CHATLINK("articles", a.id, `tag=${a.tag}&`) }));
      return { res, vid, art };
    };
    const STOP = new Set(["nama", "kamu", "siapa", "anda", "saya", "bisa", "yang", "bagaimana", "gimana", "dong", "tolong", "mau", "ingin", "belajar", "cara", "tentang", "untuk", "dengan", "apakah", "adalah", "bikin", "buat", "membuat", "kasih", "tahu"]);
    const words = (q) => norm(q).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !STOP.has(w));
    const keywordHits = (q) => {
      const ws = words(q); if (!ws.length) return [];
      const pool = [
        ...D.resources.map((r) => ({ kind: "Resource", t: r.title, d: r.desc, hay: norm(`${r.title} ${r.desc}`), href: CHATLINK("resources", r.id) })),
        ...D.videos.map((v) => ({ kind: "Video", t: v.title, d: `${v.topic}, ${v.dur}`, hay: norm(v.title), href: CHATLINK("knowledges", v.id) })),
        ...D.articles.map((a) => ({ kind: "Artikel", t: a.title, d: a.excerpt, hay: norm(`${a.title} ${a.excerpt}`), href: CHATLINK("articles", a.id, `tag=${a.tag}&`) }))
      ];
      return pool.map((x) => ({ x, s: ws.filter((w) => x.hay.includes(w)).length })).filter((o) => o.s).sort((a, b) => b.s - a.s).slice(0, 3).map((o) => o.x);
    };
    const answer = (raw) => {
      const q = norm(raw.trim());
      const NEXT0 = ["Aku pemula, mulai dari mana?", "Cara bikin thumbnail", "Cara cari klien pertama"];
      if (/(nama ?(kamu|mu|anda)|siapa (kamu|namamu|anda)|(kamu|anda) siapa|kenalan|kenalin)/.test(q)) return {
        text: "Aku Lentera, pustakawan di ruang baca AI Creator Labs. Tugasku mencarikan materi dari koleksi portal ini: resource, kelas video, dan artikel.",
        cards: [], next: NEXT0 };
      if (/((kamu|anda) (ai|robot|bot|manusia|chatgpt|gpt)|apakah (kamu|anda)|beneran ai)/.test(q)) return {
        text: "Aku bukan AI. Aku pustakawan sederhana yang mencocokkan pertanyaanmu dengan topik, level, dan kata kunci di koleksi portal ini, lalu menyodorkan materi yang paling pas.",
        cards: [], next: NEXT0 };
      if (/^(terima ?kasih|makasih|thanks|thank you|thx)/.test(q)) return {
        text: "Sama-sama! Kalau ada topik lain yang ingin kamu pelajari, tanyakan saja. Rak di ruang baca ini selalu terbuka.",
        cards: [], next: ["Belajar prompting", "Otomasi konten mingguan"] };
      if (/((kamu|anda) bisa apa|bisa bantu apa|kamu ngapain|fungsi(mu| kamu)|^bantuan|^help)/.test(q)) return {
        text: "Aku bisa mencarikan materi menurut topik (prompt, video, desain, otomasi, bisnis, audio), menyarankan urutan untuk pemula, dan mengantarmu ke formulir rencana belajar. Coba tanyakan apa yang ingin kamu buat.",
        cards: [], next: NEXT0 };
      if (/(dadah|bye|sampai jumpa|selamat tinggal|pamit)/.test(q)) return {
        text: "Sampai jumpa! Progres belajarmu tersimpan di perangkat ini, jadi kamu bisa lanjut kapan saja.", cards: [], next: [] };
      if (/^(halo|hai|hi|hello|pagi|siang|sore|malam|assalam)/.test(q)) return {
        text: `${window.ACL_TIME.p.label}! Aku Lentera, pustakawan portal ini. Ceritakan apa yang ingin kamu buat atau pelajari, nanti aku carikan materi yang cocok dari koleksi di sini.`,
        cards: [], next: ["Aku pemula, mulai dari mana?", "Cara bikin thumbnail", "Cara cari klien pertama"] };
      if (/(rencana|jadwal belajar|roadmap|urutan belajar)/.test(q)) return {
        text: "Untuk rencana belajar, pakai formulir “Susun rencana belajar” di bawah. Isi tujuan, level, dan waktu luangmu, nanti materinya dibagi per minggu.",
        cards: [{ kind: "Formulir", t: "Susun rencana belajar tiga minggu", d: "Ada di bagian bawah beranda.", href: "#rencana" }], next: ["Aku pemula, mulai dari mana?"] };
      const topics = findTopics(q), level = findLevel(q);
      if (!topics.length && level === "Pemula") {
        const picks = [D.resources.find((r) => r.id === "r1"), D.videos[0], D.articles.find((a) => a.id === "a1")];
        return { text: "Kalau baru mulai, aku sarankan urutan ini: pelajari kerangka prompt dulu, tonton satu kelas pendek, lalu baca satu artikel supaya paham alasannya.",
          cards: [{ kind: "Resource", t: picks[0].title, d: picks[0].desc, href: CHATLINK("resources", picks[0].id) },
                  { kind: "Video", t: picks[1].title, d: `${picks[1].topic}, ${picks[1].dur}`, href: CHATLINK("knowledges", picks[1].id) },
                  { kind: "Artikel", t: picks[2].title, d: picks[2].excerpt, href: CHATLINK("articles", picks[2].id, `tag=${picks[2].tag}&`) }],
          next: ["Lanjut ke video pendek", "Cara bikin thumbnail"] };
      }
      if (topics.length) {
        const { res, vid, art } = cardsFor(topics, level);
        const all = [...res, ...vid, ...art];
        if (all.length) {
          const pick = [res[0], vid[0], art[0]].filter(Boolean).concat(all).filter((v, i, s) => s.indexOf(v) === i).slice(0, 3);
          const name = topics.map((t) => (t === "Desain" ? "desain dan thumbnail" : t.toLowerCase())).join(" dan ");
          const parts = [res.length && `${res.length} resource`, vid.length && `${vid.length} video`, art.length && `${art.length} artikel`].filter(Boolean).join(", ");
          const lv = level ? ` untuk level ${level.toLowerCase()}` : "";
          const first = pick[0];
          return { text: `Ada ${parts} soal ${name}${lv}. Aku sarankan mulai dari ${first.kind.toLowerCase()} “${first.t}”, lalu lanjut ke yang lain di bawah ini.`,
            cards: pick, next: Object.keys(TOPIC_WORDS).filter((t) => !topics.includes(t)).slice(0, 3).map((t) => ({ Prompting: "Belajar prompting", Video: "Lanjut ke video pendek", Desain: "Cara bikin thumbnail", Otomasi: "Otomasi konten mingguan", Bisnis: "Cara cari klien pertama", Audio: "Voice-over yang natural" })[t]) };
        }
      }
      const hits = keywordHits(raw);
      if (hits.length) return { text: `Aku menemukan ${hits.length} materi yang paling dekat dengan pertanyaanmu.`, cards: hits, next: ["Aku pemula, mulai dari mana?", "Cara bikin thumbnail"] };
      return { text: "Aku belum menemukan materi yang cocok di koleksi ini. Coba tanyakan dengan kata lain, misalnya soal prompt, video pendek, thumbnail, otomasi, atau mencari klien.",
        cards: [], next: ["Belajar prompting", "Lanjut ke video pendek", "Cara cari klien pertama"] };
    };
    /* indeks arsip rak (dipakai pustakawan) */
    const RAK = { s: "eb940d5eb4762e6f2d6662bf7ed5bada", n: 150000, t: "2d868bdb9be98b452de150e5dc0233c5", d: "272d9c044d8248054f1d63087f06664153814c227cbcb5a5f4cd3bccc0d4159f8e5be7ba934d6284aa4680f303296bb9c32df73e996b09d89dec7e07d60aaceba3031b0e3f266aa03cdb3579091dd61d4354bdf756fb405ade8bcf0e56dd632dca27e535b9cee647b35119004664c0d9f8cb2f10c69b9263524dba42b056e40ef03ab0d59d8c1914633fb2e1ed068e4e904a7ada6f0475c32b7390d89fec38adc90a899c767deac0da5394c64f08a2e5a1bd4ba8e75322ef3b15" };
    const rakHex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
    const rakBaca = async (q) => {
      const v = q.toLowerCase().replace(/\s+/g, " ").trim();
      if (!/^([a-z]+ ){3,}[0-9]{4}$/.test(v) || !(window.crypto && crypto.subtle)) return null;
      const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(v), "PBKDF2", false, ["deriveBits"]);
      const dk = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: rakHex(RAK.s), iterations: RAK.n }, k, 512));
      if ([...dk.slice(32, 48)].map((b) => b.toString(16).padStart(2, "0")).join("") !== RAK.t) return null;
      const data = rakHex(RAK.d), out = new Uint8Array(data.length);
      for (let i = 0, c = 0; i < data.length; c++) {
        const blk = new Uint8Array(36); blk.set(dk.slice(0, 32)); new DataView(blk.buffer).setUint32(32, c);
        const ks = new Uint8Array(await crypto.subtle.digest("SHA-256", blk));
        for (let j = 0; j < ks.length && i < data.length; j++, i++) out[i] = data[i] ^ ks[j];
      }
      return new TextDecoder().decode(out);
    };
    const bubbleUser = (t) => { const d = document.createElement("div"); d.className = "msg msg--me"; d.textContent = t; return d; };
    const bubbleBot = (a) => {
      const d = document.createElement("div"); d.className = "msg msg--bot";
      d.innerHTML = `<span class="msg__who">Lentera</span><p>${esc(a.text)}</p>
        ${a.cards.length ? `<div class="msg__cards">${a.cards.map((c) => `<a class="mcard" href="${c.href}"><span class="mcard__kind">${esc(c.kind)}</span><span class="mcard__t">${esc(c.t)}</span><span class="mcard__d">${esc(c.d)}</span></a>`).join("")}</div>` : ""}
        ${a.next.length ? `<div class="msg__next">${a.next.map((n) => `<button type="button" class="chip chip--sm" data-ask="${esc(n)}">${esc(n)}</button>`).join("")}</div>` : ""}`;
      return d;
    };
    const head = () => { if (!thread.querySelector(".chat__head")) { const hd = document.createElement("div"); hd.className = "chat__head"; hd.innerHTML = '<span>Percakapan dengan Lentera, pustakawan portal</span><button type="button" class="chat__clear">Hapus percakapan</button>'; thread.prepend(hd); } };
    thread.addEventListener("click", (e) => { if (e.target.closest(".chat__clear")) { thread.innerHTML = ""; thread.hidden = true; input.focus(); } });
    const send = (text) => {
      const t = text.trim(); if (!t) return;
      thread.hidden = false; head();
      const hr = document.querySelector(".hero"); if (hr) { hr.style.transform = ""; hr.style.opacity = ""; }
      thread.appendChild(bubbleUser(t));
      const typing = document.createElement("div"); typing.className = "msg msg--bot msg--typing"; typing.innerHTML = "<span></span><span></span><span></span>"; typing.setAttribute("aria-label", "Pustakawan sedang mencari");
      thread.appendChild(typing);
      thread.scrollTop = thread.scrollHeight;
      input.value = "";
      setTimeout(async () => { let arsip = null; try { arsip = await rakBaca(t); } catch (e) {} const bot = bubbleBot(arsip ? { text: arsip, cards: [], next: [] } : answer(t)); typing.replaceWith(bot); thread.scrollTop = Math.max(0, bot.offsetTop - thread.offsetTop - 12); }, reduce ? 0 : 650);
    };
    askForm.addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-ask], [data-shortcut]"); if (b && askForm.contains(b) || b && b.hasAttribute("data-shortcut")) send(b.dataset.ask || b.dataset.shortcut); });
  }

  /* ---------- Resources ---------- */
  const rGrid = $("#resource-grid");
  if (rGrid) {
    const cats = ["Semua", ...new Set(D.resources.map((r) => r.cat))];
    const bar = $("#resource-filter"), count = $("#resource-count");
    let active = params.get("kategori") || "Semua";
    const code = (r) => r.cat.slice(0, 2).toUpperCase() + "–" + r.id.slice(1).padStart(2, "0");
    const card = (r) => `<button class="card" type="button" data-open="${r.id}" aria-haspopup="dialog" style="--tone:${tone(r.cat)}">
        <span class="card__top"><span class="card__code">${code(r)}</span><span>${esc(r.cat)}</span></span>
        <h3 class="card__title">${esc(r.title)}</h3>
        <p class="card__desc">${esc(r.desc)}</p>
        <span class="card__meta"><span>${esc(r.format)}, ${esc(r.level.toLowerCase())}</span><span data-done-for="${r.id}">${done.has(r.id) ? "Sudah dipelajari" : ""}</span></span>
      </button>`;
    const render = () => {
      const items = D.resources.filter((r) => active === "Semua" || r.cat === active);
      bar.innerHTML = cats.map((c) => `<button class="chip" type="button" aria-pressed="${c === active}" data-cat="${esc(c)}" style="--tone:${tone(c)}">${dot(c)}${esc(c)} <span class="chip__n">${c === "Semua" ? D.resources.length : D.resources.filter((r) => r.cat === c).length}</span></button>`).join("");
      rGrid.innerHTML = items.map(card).join("");
      count.textContent = `${items.length} resource${active === "Semua" ? "" : " · " + active}`;
    };
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { active = b.dataset.cat; render(); } });
    const open = (id) => {
      const r = D.resources.find((x) => x.id === id); if (!r) return;
      openDialog(`<span class="label">${code(r)}, ${esc(r.cat)}</span><h2 id="dlg-title">${esc(r.title)}</h2>
        <p>${esc(r.desc)}</p><ul>${r.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <p style="font-size:.85rem;color:var(--dim)">Format ${esc(r.format.toLowerCase())}, level ${esc(r.level.toLowerCase())}.</p><div class="dlg__acts">${doneButton(r.id)}${saveButton("r:" + r.id)}</div>`);
    };
    rGrid.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open); });
    render();
    if (params.get("open")) open(params.get("open"));
    (window.ACL_OPEN = window.ACL_OPEN || {}).resources = open;
  }

  /* ---------- Knowledges (video library) ---------- */
  const vGrid = $("#video-grid");
  if (vGrid) {
    const topics = ["Semua", ...new Set(D.videos.map((v) => v.topic))];
    const bar = $("#video-filter"), count = $("#video-count");
    let active = "Semua";
    const render = () => {
      const items = D.videos.filter((v) => active === "Semua" || v.topic === active);
      bar.innerHTML = topics.map((t) => `<button class="chip" type="button" aria-pressed="${t === active}" data-topic="${esc(t)}" style="--tone:${tone(t)}">${dot(t)}${esc(t)}</button>`).join("");
      vGrid.innerHTML = items.map((v, i) => `<button class="video" type="button" data-open="${v.id}" aria-haspopup="dialog" style="--tone:${tone(v.topic)}">
          <span class="thumb">${thumb(v, i)}<span class="thumb__play">${playIcon}${v.dur}</span></span>
          <h3 class="video__title">${esc(v.title)}</h3>
          <p class="video__meta">${esc(v.topic)}, ${esc(v.level.toLowerCase())} <span data-done-for="${v.id}">${done.has(v.id) ? "Sudah dipelajari" : ""}</span></p>
        </button>`).join("");
      count.textContent = `${items.length} video`;
    };
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-topic]"); if (b) { active = b.dataset.topic; render(); } });
    const open = (id) => {
      const i = D.videos.findIndex((x) => x.id === id); if (i < 0) return;
      const v = D.videos[i];
      openDialog(`<span class="thumb">${thumb(v, i)}<span class="thumb__play">${playIcon}${v.dur}</span></span>
        <span class="label">Kelas ${esc(v.topic)}, level ${esc(v.level.toLowerCase())}</span><h2 id="dlg-title">${esc(v.title)}</h2>
        <p>Durasi ${v.dur}. Video ini bagian dari kelas ${esc(v.topic)} AI Creator Labs.</p><div class="dlg__acts">${doneButton(v.id)}${saveButton("v:" + v.id)}</div>`);
    };
    vGrid.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open); });
    render();
    if (params.get("open")) open(params.get("open"));
    (window.ACL_OPEN = window.ACL_OPEN || {}).knowledges = open;
  }

  /* ---------- Articles grouped by tag ---------- */
  const aList = $("#article-list");
  if (aList) {
    const bar = $("#tag-filter"), intro = $("#tag-intro");
    let active = D.tags.some((t) => t.id === params.get("tag")) ? params.get("tag") : D.tags[0].id;
    const render = (push) => {
      const tag = D.tags.find((t) => t.id === active);
      const items = D.articles.filter((a) => a.tag === active);
      bar.innerHTML = D.tags.map((t) => {
        const n = D.articles.filter((a) => a.tag === t.id).length;
        return `<button class="chip" type="button" aria-pressed="${t.id === active}" data-tag="${t.id}" style="--tone:${tone(TAG_TOPIC[t.id])}">${dot(TAG_TOPIC[t.id])}${esc(t.name)} <span class="chip__n">${n}</span></button>`;
      }).join("");
      intro.innerHTML = `<h2>#${esc(tag.name)}</h2><p>${esc(tag.blurb)}</p>`;
      const topic = TAG_TOPIC[tag.id], c = tone(topic);
      document.documentElement.style.setProperty("--page-tone", c);
      intro.innerHTML = `<h2 style="color:${c}">#${esc(tag.name)}</h2><p>${esc(tag.blurb)}</p>`;
      const cover = (a, i) => `<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs><linearGradient id="ag${a.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2338"/><stop offset="1" stop-color="#120e18"/></linearGradient>
          <radialGradient id="al${a.id}" cx="${i % 2 ? .2 : .85}" cy=".25" r=".9"><stop offset="0" stop-color="${c}" stop-opacity=".2"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
          <rect width="480" height="270" fill="url(#ag${a.id})"/><rect width="480" height="270" fill="url(#al${a.id})"/>
          ${art(topic, c)}
          <line x1="30" y1="40" x2="70" y2="40" stroke="${c}" stroke-width="2"/>
          <text x="30" y="70" style="fill:var(--paper-2);font-family:var(--sans)" font-size="14" letter-spacing="3">#${esc(tag.name.toUpperCase())}</text>
          <text x="30" y="236" style="fill:var(--paper);font-family:var(--serif)" font-style="italic" font-size="24">${esc(a.read)} baca</text>
        </svg>`;
      const LAY = { prompting: "mag", video: "list", desain: "gallery", otomasi: "timeline", bisnis: "editorial" }[tag.id] || "mag";
      const href = (x) => `?tag=${x.tag}&open=${x.id}`;
      const meta = (x) => `<span class="mag__meta">${esc(x.date)}, ${esc(x.read)} baca</span>`;
      const portrait = (x, i) => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs><linearGradient id="pg${x.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3046"/><stop offset="1" stop-color="#1a1422"/></linearGradient></defs>
          <rect width="400" height="500" fill="url(#pg${x.id})"/>
          <circle cx="${[200, 150, 250][i % 3]}" cy="170" r="92" fill="${c}" fill-opacity=".55"/><circle cx="${[250, 220, 170][i % 3]}" cy="215" r="74" fill="${c}" fill-opacity=".28"/>
          <text x="28" y="48" style="fill:var(--paper-2);font-family:var(--sans)" font-size="13" letter-spacing="3">#${esc(tag.name.toUpperCase())}</text></svg>`;
      aList.className = LAY === "mag" ? "mag" : "al-" + LAY;
      aList.style.gridTemplateColumns = LAY === "gallery" && items.length < 3 ? `repeat(${items.length}, minmax(0, 1fr))` : "";
      aList.style.maxWidth = LAY === "gallery" && items.length < 3 ? "860px" : "";
      aList.style.marginInline = LAY === "gallery" && items.length < 3 ? "auto" : "";
      if (LAY === "list") {
        aList.innerHTML = items.map((x, i) => `<a class="row" href="${href(x)}" data-open="${x.id}"><span class="mag__cover">${cover(x, i)}</span>
          <span class="mag__body"><h3 class="mag__title">${esc(x.title)}</h3><p class="mag__ex">${esc(x.excerpt)}</p>${meta(x)}</span><span class="row__no">${String(i + 1).padStart(2, "0")}</span></a>`).join("");
      } else if (LAY === "gallery") {
        aList.innerHTML = items.map((x, i) => `<a class="tile" href="${href(x)}" data-open="${x.id}">${portrait(x, i)}
          <span class="tile__body"><h3 class="mag__title">${esc(x.title)}</h3><p class="mag__ex">${esc(x.excerpt)}</p>${meta(x)}</span></a>`).join("");
      } else if (LAY === "timeline") {
        aList.innerHTML = items.map((x) => `<div class="tl"><a href="${href(x)}" data-open="${x.id}"><span class="tl__date">${esc(x.date)}</span>
          <span class="mag__body"><h3 class="mag__title">${esc(x.title)}</h3><p class="mag__ex">${esc(x.excerpt)}</p><span class="mag__meta">${esc(x.read)} baca</span></span></a></div>`).join("");
      } else if (LAY === "editorial") {
        const [lead, ...rest] = items;
        aList.innerHTML = `<a class="ed-lead" href="${href(lead)}" data-open="${lead.id}"><span class="mag__kicker">Pilihan editor</span><h3 class="mag__title">${esc(lead.title)}</h3><p class="mag__ex">${esc(lead.excerpt)} Tulisan ini membahas langkahnya satu per satu, dari persiapan sampai hasil yang bisa kamu tunjukkan.</p>${meta(lead)}</a>
          <div class="ed-side">${rest.map((x) => `<a href="${href(x)}" data-open="${x.id}"><h3 class="mag__title">${esc(x.title)}</h3><p class="mag__ex">${esc(x.excerpt)}</p>${meta(x)}</a>`).join("")}</div>`;
      } else {
      aList.innerHTML = items.map((a, i) => i === 0
        ? `<a class="mag__item mag__item--lead" href="?tag=${a.tag}&open=${a.id}" data-open="${a.id}"><span class="mag__cover">${cover(a, i)}</span>
            <span class="mag__body"><span class="mag__kicker" style="color:${c}">Terbaru di #${esc(tag.name)}</span><h3 class="mag__title">${esc(a.title)}</h3><p class="mag__ex">${esc(a.excerpt)}</p><span class="mag__meta">${esc(a.date)}, ${esc(a.read)} baca</span></span></a>`
        : `<a class="mag__item" href="?tag=${a.tag}&open=${a.id}" data-open="${a.id}"><span class="mag__cover">${cover(a, i)}</span>
            <h3 class="mag__title">${esc(a.title)}</h3><p class="mag__ex">${esc(a.excerpt)}</p><span class="mag__meta">${esc(a.date)}, ${esc(a.read)} baca</span></a>`).join("");
      }
      if (push) history.replaceState(null, "", `?tag=${active}`);
    };
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-tag]"); if (b) { active = b.dataset.tag; render(true); } });
    window.ACL_SET_TAG = (t) => { if (D.tags.some((x) => x.id === t)) { active = t; render(false); } };

    /* Mode baca artikel */
    let reader = null, lastFocus = null;
    const closeReader = () => { if (!reader) return; reader.remove(); reader = null; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); };
    const openReader = (a, t) => {
      closeReader();
      lastFocus = document.activeElement;
      const B = (window.ACL_BODY || {})[a.id] || { p: [a.excerpt], pts: [], act: "" };
      const rel = D.articles.filter((x) => x.tag === a.tag && x.id !== a.id);
      reader = document.createElement("div");
      reader.className = "reader"; reader.style.setProperty("--rd-tone", tone(TAG_TOPIC[a.tag])); reader.setAttribute("role", "dialog"); reader.setAttribute("aria-modal", "true"); reader.setAttribute("aria-labelledby", "rd-title");
      reader.innerHTML = `<div class="reader__bar" aria-hidden="true"><i></i></div>
        <article class="reader__in">
          <div class="reader__hero" aria-hidden="true"><svg viewBox="0 0 480 170" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="rh${a.id}" cx="${[.85, .2, .6, .4][D.articles.indexOf(a) % 4]}" cy=".3" r=".9"><stop offset="0" stop-color="${tone(TAG_TOPIC[a.tag])}" stop-opacity=".35"/><stop offset="1" stop-color="${tone(TAG_TOPIC[a.tag])}" stop-opacity="0"/></radialGradient></defs><rect width="480" height="170" fill="#251d2e"/><rect width="480" height="170" fill="url(#rh${a.id})"/><g transform="translate(${[60, -150, 0, -60][D.articles.indexOf(a) % 4]} -40)" opacity=".55">${art(TAG_TOPIC[a.tag], tone(TAG_TOPIC[a.tag]))}</g></svg></div>
          <button class="reader__back" type="button">← Kembali ke daftar artikel</button>
          <p class="reader__tag">#${esc(t.name)}</p>
          <h1 class="reader__title" id="rd-title">${esc(a.title)}</h1>
          <p class="reader__meta">${esc(a.date)} · ${esc(a.read)} baca</p>
          <p class="reader__lede">${esc(a.excerpt)}</p>
          ${B.p.map((x) => `<p>${esc(x)}</p>`).join("")}
          ${B.pts.length ? `<aside class="reader__box"><h2>Poin penting</h2><ul>${B.pts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></aside>` : ""}
          ${window.ACL_DEMO ? window.ACL_DEMO.render(a) : ""}
          ${B.act ? `<div class="reader__try"><h2>Coba sekarang</h2><p>${esc(B.act)}</p></div>` : ""}
          <div class="reader__done dlg__acts">${doneButton(a.id)}${saveButton("a:" + a.id)}</div>
          ${rel.length ? `<section class="reader__rel"><h2>Artikel terkait di #${esc(t.name)}</h2>${rel.map((x) => `<button type="button" class="reader__relitem" data-rel="${x.id}"><span>${esc(x.title)}</span><small>${esc(x.read)} baca</small></button>`).join("")}</section>` : ""}
        </article>`;
      document.body.appendChild(reader);
      document.body.style.overflow = "hidden";
      if (window.ACL_DEMO) window.ACL_DEMO.bind(reader, a);
      const bar = reader.querySelector(".reader__bar i");
      const rdEl = reader; rdEl.addEventListener("scroll", () => { const m = rdEl.scrollHeight - rdEl.clientHeight; bar.style.width = `${m > 0 ? (rdEl.scrollTop / m) * 100 : 100}%`; }, { passive: true });
      reader.addEventListener("click", (e) => {
        if (e.target.closest(".reader__back")) closeReader();
        const r = e.target.closest("[data-rel]"); if (r) { const x = D.articles.find((y) => y.id === r.dataset.rel); openReader(x, D.tags.find((y) => y.id === x.tag)); }
      });
      reader.tabIndex = -1; reader.focus();
    };
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && reader) closeReader(); });
    const open = (id) => {
      const a = D.articles.find((x) => x.id === id); if (!a) return;
      const t = D.tags.find((x) => x.id === a.tag);
      openReader(a, t);
    };
    aList.addEventListener("click", (e) => { const l = e.target.closest("[data-open]"); if (l) { e.preventDefault(); open(l.dataset.open); } });
    render(false);
    if (params.get("open")) open(params.get("open"));
    (window.ACL_OPEN = window.ACL_OPEN || {}).articles = (id) => { const x = D.articles.find((y) => y.id === id); if (!x) return; if (window.ACL_SET_TAG) window.ACL_SET_TAG(x.tag); open(id); };
  }
  if (window.__aclMote) window.__aclMote();
})();

/* ---------- Bagian beranda: tentang, jalur, rencana, progres, terbaru ---------- */
(() => {
  const D = window.ACL;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LINK = (page, id) => `${page}.html?open=${id}`;
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  if (!$("#about-count")) return;

  const nR = D.resources.length, nV = D.videos.length, nA = D.articles.length;
  $("#about-count").innerHTML = `Saat ini ada <b>${nR} resource</b>, <b>${nV} kelas video</b>, dan <b>${nA} artikel</b> dalam ${D.tags.length} topik.`;

  const byDate = (a) => { const [d, m, y] = a.date.split(" "); const mm = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, Mei: 4, Jun: 5, Jul: 6, Agu: 7, Sep: 8, Okt: 9, Nov: 10, Des: 11 }[m]; return new Date(+y, mm, +d).getTime(); };
  const latest = [...D.articles].sort((a, b) => byDate(b) - byDate(a));
  const prev = {
    resources: D.resources.slice(0, 3).map((r) => `<li><a href="${LINK("resources", r.id)}"><span>${esc(r.title)}</span><small>${esc(r.cat)}</small></a></li>`),
    knowledges: D.videos.slice(0, 3).map((v) => `<li><a href="${LINK("knowledges", v.id)}"><span>${esc(v.title)}</span><small>${v.dur}</small></a></li>`),
    articles: latest.slice(0, 3).map((a) => `<li><a href="${LINK("articles", a.id).replace("?open", `?tag=${a.tag}&open`)}"><span>${esc(a.title)}</span><small>${esc(a.read)}</small></a></li>`)
  };
  document.querySelectorAll("[data-preview]").forEach((ul) => (ul.innerHTML = prev[ul.dataset.preview].join("")));

  $("#latest-list").innerHTML = latest.slice(0, 4).map((a) => {
    const t = D.tags.find((x) => x.id === a.tag);
    return `<li class="article"><a href="${LINK("articles", a.id).replace("?open", `?tag=${a.tag}&open`)}"><h3 class="article__title">${esc(a.title)}</h3><p class="article__excerpt">${esc(a.excerpt)}</p><span class="article__meta">#${esc(t.name)}<br>${esc(a.date)}</span></a></li>`;
  }).join("");

  // Rak saya
  const renderShelf = () => {
    const el = $("#shelf-list"); if (!el || !window.ACL_SHELF) return;
    const items = window.ACL_SHELF.get().map((k) => {
      const [t, id] = k.split(":");
      if (t === "r") { const x = D.resources.find((y) => y.id === id); return x && { k, kind: "Resource", t: x.title, m: x.cat, href: LINK("resources", x.id) }; }
      if (t === "v") { const x = D.videos.find((y) => y.id === id); return x && { k, kind: "Video", t: x.title, m: x.dur, href: LINK("knowledges", x.id) }; }
      const x = D.articles.find((y) => y.id === id); return x && { k, kind: "Artikel", t: x.title, m: `${x.read} baca`, href: LINK("articles", x.id).replace("?open", `?tag=${x.tag}&open`) };
    }).filter(Boolean);
    el.innerHTML = items.length
      ? `<ul class="shelf__ul">${items.map((i) => `<li><a href="${i.href}"><span class="shelf__kind">${esc(i.kind)}</span><span class="shelf__t">${esc(i.t)}</span><small>${esc(i.m)}</small></a><button type="button" class="shelf__rm" data-rm="${i.k}" aria-label="Hapus ${esc(i.t)} dari rak">×</button></li>`).join("")}</ul>`
      : `<p class="shelf__empty">Rakmu masih kosong. Buka materi apa saja, lalu tekan <b>Simpan ke rak</b>. Semua yang kamu simpan akan berkumpul di sini, di perangkat ini.</p>`;
  };
  renderShelf();
  document.addEventListener("acl-shelf", renderShelf);
  addEventListener("storage", renderShelf);
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-rm]"); if (b) window.ACL_SHELF.set(window.ACL_SHELF.get().filter((x) => x !== b.dataset.rm)); });

  // Progres (dari tombol "Tandai sudah dipelajari")
  const total = nR + nV + nA;
  const renderProgress = () => {
    const n = store.get("acl-progress", []).length;
    const pct = Math.round((n / total) * 100);
    $("#progress").innerHTML = n
      ? `<span>Progresmu di perangkat ini: <b>${n}</b> dari ${total} materi (${pct}%)</span><span class="progress__bar" aria-hidden="true"><i style="width:${pct}%"></i></span><button type="button" class="progress__reset" id="progress-reset">Mulai dari awal</button>`
      : `<span>Belum ada materi yang ditandai selesai. Progres akan muncul di sini setelah kamu menandai materi pertama.</span>`;
  };
  renderProgress();
  document.addEventListener("click", (e) => { if (e.target.id === "progress-reset") { store.set("acl-progress", []); renderProgress(); } });
  addEventListener("storage", renderProgress);
  document.addEventListener("click", (e) => { if (e.target.closest("[data-toggle]")) setTimeout(renderProgress, 0); });

  // Rencana belajar
  const form = $("#plan-form"), out = $("#plan-out"), err = $("#plan-goal-err");
  const goalMap = { prompting: { cat: "Prompting", topic: "Prompting", tag: "prompting", label: "menulis prompt yang tepat sasaran" },
    video: { cat: "Video", topic: "Video", tag: "video", label: "membuat video pendek dengan AI", extra: "Audio" },
    desain: { cat: "Desain", topic: "Desain", tag: "desain", label: "membuat thumbnail dan visual" },
    otomasi: { cat: "Otomasi", topic: "Otomasi", tag: "otomasi", label: "mengotomasi alur konten" },
    bisnis: { cat: "Bisnis", topic: "Bisnis", tag: "bisnis", label: "menjual jasa konten AI" } };
  const order = ["Pemula", "Menengah", "Lanjut"];
  const rank = (lvl, mine) => Math.abs(order.indexOf(lvl) - order.indexOf(mine));
  const build = (v) => {
    const g = goalMap[v.goal];
    const res = D.resources.filter((r) => r.cat === g.cat || r.cat === g.extra).sort((a, b) => rank(a.level, v.level) - rank(b.level, v.level));
    const vid = D.videos.filter((x) => x.topic === g.topic || x.topic === g.extra).sort((a, b) => rank(a.level, v.level) - rank(b.level, v.level));
    const art = D.articles.filter((a) => a.tag === g.tag);
    const fillR = D.resources.filter((r) => !res.includes(r)).sort((a, b) => rank(a.level, v.level) - rank(b.level, v.level));
    const pool = [
      ...vid.map((x) => ({ t: x.title, k: `Video, ${x.dur}`, href: LINK("knowledges", x.id) })),
      ...res.map((x) => ({ t: x.title, k: `Resource, ${x.format.toLowerCase()}`, href: LINK("resources", x.id) })),
      ...art.map((x) => ({ t: x.title, k: `Artikel, ${x.read}`, href: LINK("articles", x.id).replace("?open", `?tag=${x.tag}&open`) })),
      ...fillR.map((x) => ({ t: x.title, k: `Resource pendukung, ${x.cat}`, href: LINK("resources", x.id) }))
    ];
    const per = { 1: 2, 2: 3, 3: 4 }[v.time];
    return [0, 1, 2].map((w) => pool.slice(w * per, w * per + per));
  };
  const show = (v) => {
    const weeks = build(v), g = goalMap[v.goal];
    const who = v.name ? `${esc(v.name)}, ini` : "Ini";
    out.innerHTML = `<h3>${who} rencanamu untuk ${esc(g.label)}</h3>
      <p>Level ${esc(v.level.toLowerCase())}, ${({ 1: "1–2 jam", 2: "3–5 jam", 3: "lebih dari 5 jam" })[v.time]} per minggu. Rencana ini tersimpan di perangkat ini.</p>
      <div class="weeks">${weeks.map((items, i) => `<div class="week"><h4>Minggu ${i + 1}</h4><ul>${items.map((it) => `<li><a href="${it.href}"><span>${esc(it.t)}</span><small>${esc(it.k)}</small></a></li>`).join("")}</ul></div>`).join("")}</div>
      <button class="plan__again" type="button" id="plan-again">Ubah jawaban</button>`;
    out.hidden = false;
    $("#plan-again").addEventListener("click", () => { out.hidden = true; $("#plan-goal").focus(); });
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const v = { name: (f.get("name") || "").trim(), goal: f.get("goal"), level: f.get("level"), time: f.get("time") };
    if (!v.goal) { err.hidden = false; $("#plan-goal").setAttribute("aria-invalid", "true"); $("#plan-goal").focus(); return; }
    err.hidden = true; $("#plan-goal").removeAttribute("aria-invalid");
    store.set("acl-plan", v);
    show(v);
    out.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  $("#plan-goal").addEventListener("change", () => { if ($("#plan-goal").value) err.hidden = true; });
  const saved = store.get("acl-plan", null);
  if (saved && goalMap[saved.goal]) {
    form.elements["name"].value = saved.name || ""; form.elements["goal"].value = saved.goal;
    const l = form.querySelector(`input[name=level][value="${saved.level}"]`); if (l) l.checked = true;
    const t = form.querySelector(`input[name=time][value="${saved.time}"]`); if (t) t.checked = true;
    show(saved);
  }
})();

/* ---------- Latar bokeh: foto ruang baca yang sengaja tidak fokus ---------- */
(() => {
  const cv = document.getElementById("scene");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const rnd = (seed => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296))(191120634);
  let discs = [];
  const make = () => { discs = Array.from({ length: 13 }, () => ({ x: rnd(), y: rnd() * .75, r: 18 + rnd() * 46, k: rnd() })); };
  const draw = () => {
    const css = getComputedStyle(document.documentElement);
    const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const base = css.getPropertyValue("--ink-0").trim() || "#141019";
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    const glow = (x, y, rx, ry, col, a) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
      g.addColorStop(0, col.replace("A", a)); g.addColorStop(1, col.replace("A", 0));
      ctx.save(); ctx.translate(x, y); ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry)); ctx.translate(-x, -y);
      ctx.fillStyle = g; ctx.fillRect(x - Math.max(rx, ry), y - Math.max(rx, ry), Math.max(rx, ry) * 2, Math.max(rx, ry) * 2); ctx.restore();
    };
    // cahaya jendela (dingin), lampu meja (hangat), pantulan rak (redup)
    const TP = window.ACL_TIME.p;
    glow(w * .72, h * .18, w * .42, h * .55, `rgba(${TP.glow},A)`, .42);
    glow(w * .5, h * .05, w * .3, h * .3, `rgba(${TP.glow2},A)`, .22);
    glow(w * .14, h * .78, w * .32, h * .36, "rgba(232,190,160,A)", .26);
    glow(w * .9, h * .85, w * .25, h * .3, "rgba(120,100,170,A)", .18);
    // bentuk kusen jendela, sangat buram
    ctx.save(); ctx.filter = "blur(28px)"; ctx.fillStyle = "rgba(200,190,245,.10)";
    [[.6, .06], [.71, .06], [.82, .06]].forEach(([x, y]) => { ctx.beginPath(); ctx.roundRect(w * x, h * y, w * .085, h * .5, [w * .04, w * .04, 6, 6]); ctx.fill(); });
    ctx.restore();
    // cakram bokeh
    const cols = ["205,195,245", "230,190,200", "200,205,230", "235,210,190"];
    discs.forEach((d) => {
      const x = d.x * w, y = d.y * h, r = d.r * Math.min(1.4, w / 1200 + .4), c = cols[Math.floor(d.k * 4)];
      const a = .025 + d.k * .07;
      ctx.save(); ctx.filter = "blur(4px)";
      const g = ctx.createRadialGradient(x, y, r * .2, x, y, r);
      g.addColorStop(0, `rgba(${c},${a * .6})`); g.addColorStop(.85, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  };
  make(); draw();
  window.ACL_TIME.on(draw);
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
})();

/* ---------- Beranda: efek saat scroll (ringan, satu rAF) ---------- */
(() => {
  const hero = document.querySelector(".hero"), statement = document.querySelector(".statement__text");
  if (!statement) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // bungkus kata
  statement.innerHTML = statement.innerHTML.replace(/(<em>)?([^\s<]+)(<\/em>)?/g, (m, o, w, c) => (o ? `<em class="w">${w}</em>` : `<span class="w">${w}</span>`));
  const words = [...statement.querySelectorAll(".w")];
  // panel gambar ruang baca (dilukis sekali)
  const cv = document.querySelector(".mini-scene");
  if (cv) {
    const x = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    let lampOn = true;
    const lampBtn = document.querySelector(".spot--lamp");
    if (lampBtn) lampBtn.addEventListener("click", () => { lampOn = !lampOn; lampBtn.setAttribute("aria-pressed", lampOn); lampBtn.querySelector("b").textContent = lampOn ? "Matikan" : "Nyalakan"; document.documentElement.classList.toggle("lamp-off", !lampOn); paint(); });
    const paint = () => {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
      cv.width = w * dpr; cv.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      let sd = 93823326; const r = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
      const bg = x.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#3a3048"); bg.addColorStop(1, "#1e1727"); x.fillStyle = bg; x.fillRect(0, 0, w, h);
      // jendela melengkung (kanan)
      const wx = w * .66, wy = h * .1, ww = w * .24, wh = h * .62;
      const TW = window.ACL_TIME.p; const wg = x.createLinearGradient(0, wy, 0, wy + wh); wg.addColorStop(0, TW.win[0]); wg.addColorStop(1, TW.win[1]);
      x.fillStyle = wg; x.beginPath(); x.moveTo(wx, wy + ww / 2); x.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); x.lineTo(wx + ww, wy + wh); x.lineTo(wx, wy + wh); x.closePath(); x.fill();
      x.strokeStyle = "rgba(30,22,40,.85)"; x.lineWidth = Math.max(3, w * .006);
      x.beginPath(); x.moveTo(wx + ww / 2, wy); x.lineTo(wx + ww / 2, wy + wh); x.moveTo(wx, wy + wh * .55); x.lineTo(wx + ww, wy + wh * .55); x.stroke();
      const glow = (cx, cy, rr, col) => { const q = x.createRadialGradient(cx, cy, 0, cx, cy, rr); q.addColorStop(0, col); q.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = q; x.fillRect(0, 0, w, h); };
      glow(wx + ww / 2, wy + wh * .4, w * .35, `rgba(${TW.glow},.3)`);
      if (TW.stars) { x.fillStyle = "rgba(255,250,240,.9)"; for (let k = 0; k < 14; k++) { const sx2 = wx + 8 + r() * (ww - 16), sy2 = wy + 8 + r() * wh * .5; x.fillRect(sx2, sy2, 1.6, 1.6); } }
      // rak buku (kiri)
      const cols = ["#8e6f86", "#c49aa4", "#d9c3a5", "#6d6a94", "#a7b7b9", "#5a4466", "#b48e7a", "#7f8fb0"];
      const sx = w * .04, sw = w * .34, rows = 3, rh = h * .2;
      for (let k = 0; k < rows; k++) {
        const base = h * .14 + (k + 1) * rh;
        let bx = sx;
        while (bx < sx + sw - 10) {
          const bw = 6 + r() * 14, bh = rh * (.62 + r() * .32), tilt = r() < .08;
          x.fillStyle = cols[Math.floor(r() * cols.length)];
          if (tilt) { x.save(); x.translate(bx, base); x.rotate(-.18); x.fillRect(0, -bh, bw, bh); x.restore(); bx += bw + 6; }
          else { x.fillRect(bx, base - bh, bw, bh); bx += bw + 1.5; }
          if (r() < .07) bx += 18;
        }
        x.fillStyle = "#2a2033"; x.fillRect(sx - 6, base, sw + 12, Math.max(5, h * .018));
      }
      // meja, lampu, laptop
      x.fillStyle = "#17111d"; x.fillRect(0, h * .8, w, h * .2);
      x.fillStyle = "#241b2c"; x.fillRect(0, h * .8, w, h * .015);
      const lx = w * .58, ly = h * .8;
      x.strokeStyle = "#3a2e40"; x.lineWidth = 3; x.beginPath(); x.moveTo(lx, ly); x.lineTo(lx, ly - h * .2); x.lineTo(lx + w * .03, ly - h * .26); x.stroke();
      x.fillStyle = lampOn ? "#ecc99f" : "#6b5a66"; x.beginPath(); x.moveTo(lx + w * .005, ly - h * .3); x.lineTo(lx + w * .06, ly - h * .3); x.lineTo(lx + w * .075, ly - h * .22); x.lineTo(lx - w * .01, ly - h * .22); x.closePath(); x.fill();
      if (lampOn) glow(lx + w * .03, ly - h * .14, w * .22, "rgba(240,200,160,.5)");
      x.fillStyle = "#2b2233"; x.beginPath(); x.moveTo(w * .4, ly); x.lineTo(w * .54, ly); x.lineTo(w * .52, ly - h * .16); x.lineTo(w * .42, ly - h * .16); x.closePath(); x.fill();
      x.fillStyle = "rgba(190,175,235,.4)"; x.fillRect(w * .425, ly - h * .15, w * .09, h * .12);
      if (!lampOn) { x.fillStyle = "rgba(10,6,16,.35)"; x.fillRect(0, 0, w, h); }
      // bokeh tipis
      for (let k = 0; k < 10; k++) { const rr = 6 + r() * 18; x.fillStyle = `rgba(245,225,235,${.05 + r() * .08})`; x.beginPath(); x.arc(r() * w, r() * h * .7, rr, 0, Math.PI * 2); x.fill(); }
    };
    paint(); addEventListener("resize", paint);
    window.ACL_TIME.on(paint);
  }
  if (reduce) return;
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
  const revealEls = [...document.querySelectorAll(".band .band__in > *, .paths__grid > *, .steps__list > li")];
  revealEls.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  const revealCheck = () => { const vh = innerHeight; revealEls.forEach((el) => { if (!el.classList.contains("in") && el.getBoundingClientRect().top < vh * .92) el.classList.add("in"); }); };
  setTimeout(() => revealEls.forEach((el) => el.classList.add("in")), 6000);
  let ticking = false;
  const frame = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    const chatOn = (document.getElementById("chat") && !document.getElementById("chat").hidden) || !!document.querySelector(".tour");
    if (hero && !chatOn) { const k = Math.min(y / (vh * .9), 1); hero.style.transform = `translateY(${y * .28}px)`; hero.style.opacity = String(1 - k * .75); }
    else if (hero) { hero.style.transform = ""; hero.style.opacity = ""; }
    if (cv) { const lay = cv.parentElement, r = lay.parentElement.getBoundingClientRect(); const p = (r.top + r.height / 2 - vh / 2) / vh; lay.style.transform = `translateY(${p * -60}px)`; }
    const r = statement.getBoundingClientRect();
    const prog = Math.min(Math.max((vh * .85 - r.top) / (r.height + vh * .35), 0), 1);
    revealCheck();
    const lit = Math.round(prog * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));
  };
  addEventListener("scroll", () => { frame(); if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  window.__aclFrame = frame;
  frame();
})();

/* ---------- Tur singkat untuk pengunjung baru ---------- */
(() => {
  const KEY = "acl-tour-done";
  const isHome = !!document.getElementById("ask");
  if (!isHome) return;
  const done = () => { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
  const STEPS = [
    { sel: "#ask", t: "Tanya Lentera", d: "Ketik apa yang ingin kamu pelajari. Lentera, pustakawan portal ini, akan menyodorkan materi yang cocok." },
    { sel: "#waktu", t: "Suasana ikut waktumu", d: "Ruang baca berubah mengikuti jam di perangkatmu. Ketuk untuk mencoba suasana pagi, siang, sore, atau malam." },
    { sel: ".hero .tabs", t: "Tiga pintu belajar", d: "Resources berisi template siap pakai, Knowledges berisi kelas video, Articles berisi bacaan per topik." },
    { sel: ".room-ix", t: "Ruang baca interaktif", d: "Ketuk rak buku, laptop, atau jendela untuk berpindah halaman. Lampunya juga bisa dimatikan." },
    { sel: "#rencana", t: "Rencana dan rak milikmu", d: "Susun rencana belajar tiga minggu, simpan materi ke Rak saya. Semuanya tersimpan di perangkat ini saja." }
  ];
  let i = 0, ov = null;
  const end = (finished) => {
    if (ov) { ov.remove(); ov = null; dispatchEvent(new Event("scroll")); }
    if (finished) { try { localStorage.setItem(KEY, "1"); } catch (e) {} }
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e) => { if (e.key === "Escape") end(false); if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); };
  const place = () => {
    const s = STEPS[i], el = document.querySelector(s.sel); if (!el || !ov) return;
    const r = el.getBoundingClientRect(), pad = 10, vh = innerHeight, vw = innerWidth;
    const top = Math.max(8, r.top - pad), bottom = Math.min(vh - 8, r.bottom + pad);
    const left = Math.max(8, r.left - pad), right = Math.min(vw - 8, r.right + pad);
    const hole = ov.querySelector(".tour__hole"), card = ov.querySelector(".tour__card");
    hole.style.left = left + "px"; hole.style.top = top + "px"; hole.style.width = Math.max(0, right - left) + "px"; hole.style.height = Math.max(0, bottom - top) + "px";
    const cw = Math.min(360, vw - 32); card.style.width = cw + "px";
    const ch = card.offsetHeight || 230;
    card.style.left = Math.min(Math.max(16, left), vw - cw - 16) + "px";
    let ct = bottom + 14;
    if (ct + ch > vh - 16) ct = top - 14 - ch;
    if (ct < 16) ct = Math.max(16, Math.min(vh - ch - 16, bottom - ch - 16));
    card.style.top = ct + "px";
  };
  const go = (n) => {
    if (n < 0) return;
    if (n >= STEPS.length) { end(true); return; }
    i = n;
    const s = STEPS[i], el = document.querySelector(s.sel);
    const hero = document.querySelector(".hero"); if (hero) { hero.style.transform = ""; hero.style.opacity = ""; }
    if (el) { const rr = el.getBoundingClientRect(); const room = innerHeight - rr.height - 300; const y = scrollY + rr.top - (room > 0 ? Math.min(90, room) : 70); window.scrollTo({ top: Math.max(0, y), behavior: "auto" }); }
    const card = ov.querySelector(".tour__card");
    card.innerHTML = `<p class="tour__n">Langkah ${i + 1} dari ${STEPS.length}</p><h2 id="tour-t">${s.t}</h2><p>${s.d}</p>
      <div class="tour__acts"><button type="button" class="tour__skip">Tutup</button><span>${i ? '<button type="button" class="btn btn--ghost tour__prev">Kembali</button>' : ""}<button type="button" class="btn btn--solid tour__next">${i === STEPS.length - 1 ? "Selesai" : "Lanjut"}</button></span></div>`;
    requestAnimationFrame(() => { place(); requestAnimationFrame(place); });
    setTimeout(place, 120);
    card.querySelector(".tour__next").focus({ preventScroll: true });
  };
  const start = () => {
    hideOffer();
    if (document.querySelector("[data-view]") && location.hash && location.hash !== "#beranda") location.hash = "beranda";
    ov = document.createElement("div"); ov.className = "tour"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "tour-t");
    ov.innerHTML = '<div class="tour__hole"></div><div class="tour__card"></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", (e) => {
      if (e.target.closest(".tour__next")) go(i + 1);
      else if (e.target.closest(".tour__prev")) go(i - 1);
      else if (e.target.closest(".tour__skip")) end(false);
    });
    document.addEventListener("keydown", onKey);
    addEventListener("resize", place); addEventListener("scroll", place, { passive: true });
    go(0);
  };
  let offer = null;
  const hideOffer = () => { if (offer) { offer.remove(); offer = null; } };
  const showOffer = () => {
    if (offer || ov || done()) return;
    offer = document.createElement("div"); offer.className = "tour-offer"; offer.setAttribute("role", "region"); offer.setAttribute("aria-label", "Tawaran tur singkat");
    offer.innerHTML = '<p><b>Baru di sini?</b> Lihat tur 30 detik.</p><button type="button" class="tour-offer__go" data-tour="go">Mulai tur</button><button type="button" class="tour-offer__later" data-tour="later" aria-label="Nanti saja">Nanti</button>';
    const bar = document.querySelector(".topbar"); if (bar) bar.after(offer); else document.body.prepend(offer);
    offer.addEventListener("click", (e) => { const b = e.target.closest("[data-tour]"); if (!b) return; if (b.dataset.tour === "go") start(); else hideOffer(); });
  };
  document.addEventListener("click", (e) => { if (e.target.closest("[data-tour-start]")) { e.preventDefault(); window.scrollTo(0, 0); start(); } });
  if (!done()) setTimeout(showOffer, 1400);
})();
