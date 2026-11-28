/* (c) 2026 Muhammad Rafli Zakaria. Portal AI Creator Labs, karya lomba Monetin. Hak cipta tetap pada pembuat sampai ada kesepakatan tertulis. */
/* Pencarian di halaman Resources, Knowledges, dan Articles. Bekerja di atas daftar yang dibuat app.js. */
(() => {
  const D = window.ACL; if (!D) return;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ZW = /[​-‍⁠]/g;
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(ZW, "");
  const terms = (q) => norm(q).split(/\s+/).filter(Boolean);
  const hit = (text, q) => { const t = norm(text); return terms(q).every((w) => t.includes(w)); };
  const mark = (s, q) => {
    const out = esc(String(s).replace(ZW, "")), ws = terms(q).filter((w) => w.length > 1);
    if (!ws.length) return out;
    const re = new RegExp("(&[#\\w]+;)|(" + ws.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    return out.replace(re, (m, ent, w) => ent || "<mark>" + w + "</mark>");
  };
  const LQ = "“", RQ = "”", DOT = " · ";
  const qParam = new URLSearchParams(location.search).get("q") || "";

  const css = `.seek{position:relative;display:flex;align-items:center;gap:.55rem;width:min(560px,100%);min-height:50px;margin:0 auto 1.4rem;padding:0 .5rem 0 1rem;border:1px solid var(--rule-2);border-radius:14px;background:rgba(var(--base-rgb),.72);transition:border-color .2s,box-shadow .2s}
.layout .seek{margin:0 0 1.1rem;width:100%}
.seek:focus-within{border-color:var(--brass);box-shadow:0 0 0 4px rgba(200,164,106,.12)}
.seek{position:sticky;top:calc(10px + env(safe-area-inset-top,0px));z-index:20;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.seek--stuck{background:rgba(var(--base-rgb),.94);box-shadow:0 14px 30px -18px rgba(0,0,0,.85)}
.seek--stuck:focus-within{box-shadow:0 0 0 4px rgba(200,164,106,.12),0 14px 30px -18px rgba(0,0,0,.85)}
.seek__ico{flex:none;color:var(--dim)}
.seek:focus-within .seek__ico,.seek--on .seek__ico{color:var(--brass-hi)}
.seek__in{flex:1;min-width:0;height:48px;border:0;outline:0;background:transparent;color:var(--paper);font:inherit;font-size:1rem}
.seek__in::placeholder{color:var(--dim)}
.seek__in::-webkit-search-cancel-button{display:none}
.seek__clear{flex:none;width:34px;height:34px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;color:var(--paper-2);cursor:pointer}
.seek__clear[hidden]{display:none}
.seek__clear:hover{background:rgba(255,255,255,.06);color:var(--paper)}
.seek__kbd{flex:none;min-width:24px;height:24px;display:grid;place-items:center;border:1px solid var(--rule-2);border-radius:6px;color:var(--dim);font:.78rem/1 var(--sans)}
.seek--on .seek__kbd,.seek:focus-within .seek__kbd{display:none}
.seek__sort{flex:none;position:relative;border-left:1px solid var(--rule-2);padding-left:.5rem}
.seek__sort select{appearance:none;-webkit-appearance:none;height:36px;padding:0 1.4rem 0 .5rem;border:0;border-radius:8px;background:transparent;color:var(--paper-2);font:inherit;font-size:.86rem;cursor:pointer}
.seek__sort::after{content:"";position:absolute;right:.45rem;top:50%;width:6px;height:6px;margin-top:-5px;border:solid var(--dim);border-width:0 1.5px 1.5px 0;transform:rotate(45deg);pointer-events:none}
.seek__sort select option{background:var(--ink-1);color:var(--paper)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (hover:none),(max-width:520px){.seek__kbd{display:none}}
@media (max-width:520px){.seek__sort select{max-width:7.2rem}.seek{padding-left:.8rem}}
mark{background:rgba(200,164,106,.28);color:inherit;border-radius:3px;padding:0 .08em;box-shadow:0 1px 0 var(--brass)}
.empty{grid-column:1/-1;text-align:center;padding:2.6rem 1rem;border:1px dashed var(--rule-2);border-radius:14px}
.empty__t{font-family:var(--serif);font-size:1.25rem;color:var(--paper);margin:0 0 .5rem}
.empty__s{color:var(--dim);margin:0;line-height:2.2}
.empty__try{margin:0 .15rem;padding:.25rem .8rem;border:1px solid var(--rule-2);border-radius:999px;background:transparent;color:var(--paper-2);font:inherit;font-size:.88rem;cursor:pointer}
.empty__try:hover{border-color:var(--brass);color:var(--paper)}
.hits{display:grid;gap:.8rem;max-width:760px;margin:0 auto}
.hit{display:block;padding:1.2rem 1.3rem;border:1px solid var(--rule-2);border-left:2px solid var(--tone,var(--brass));border-radius:12px;background:rgba(var(--base-rgb),.5);color:inherit;text-decoration:none;transition:border-color .2s,background .2s,transform .2s}
.hit:hover{border-color:var(--tone,var(--brass));background:rgba(var(--base-rgb),.8);transform:translateX(3px)}
.hit__tag{display:inline-block;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--tone,var(--brass));margin-bottom:.35rem}
.hit .mag__title{margin:0 0 .35rem}
.hit .mag__ex{margin:0 0 .5rem}
@media (prefers-reduced-motion:reduce){.hit:hover{transform:none}}`;
  const st = document.createElement("style"); st.id = "acl-cari-css"; st.textContent = css; document.head.appendChild(st);

  const emptyState = (q, ex) => '<div class="empty"><p class="empty__t">Belum ada yang cocok dengan <em>' + LQ + esc(q) + RQ + '</em>.</p><p class="empty__s">Coba kata lain, misalnya ' + ex.map((x) => '<button type="button" class="empty__try" data-try="' + esc(x) + '">' + esc(x) + "</button>").join(" ") + "</p></div>";

  const seek = (anchor, label, onChange, extra = "") => {
    const box = document.createElement("div");
    box.className = "seek"; box.setAttribute("role", "search");
    box.innerHTML = '<svg class="seek__ico" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
      + '<input class="seek__in" type="search" placeholder="' + esc(label) + '" aria-label="' + esc(label) + '" autocomplete="off" enterkeyhint="search" spellcheck="false">'
      + '<button type="button" class="seek__clear" aria-label="Hapus pencarian" hidden><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>'
      + '<kbd class="seek__kbd" aria-hidden="true" title="Tekan / untuk mencari">/</kbd>' + extra;
    anchor.before(box);
    const input = $(".seek__in", box), clear = $(".seek__clear", box);
    let t;
    const sync = (fire) => {
      clear.hidden = !input.value; box.classList.toggle("seek--on", !!input.value);
      clearTimeout(t);
      t = setTimeout(() => {
        const u = new URLSearchParams(location.search);
        if (input.value.trim()) u.set("q", input.value.trim()); else u.delete("q");
        u.delete("open");
        history.replaceState(null, "", u.toString() ? "?" + u : location.pathname);
      }, 350);
      if (fire) onChange();
    };
    input.value = qParam;
    input.addEventListener("input", () => sync(true));
    input.addEventListener("keydown", (e) => { if (e.key === "Escape" && input.value) { e.stopPropagation(); input.value = ""; sync(true); } if (e.key === "Enter") input.blur(); });
    clear.addEventListener("click", () => { input.value = ""; sync(true); input.focus(); });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = document.activeElement;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) || document.querySelector(".reader, dialog[open]")) return;
      e.preventDefault(); input.focus(); input.select();
    });
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-try]"); if (b) { input.value = b.dataset.try; sync(true); input.focus(); } });
    clear.hidden = !input.value; box.classList.toggle("seek--on", !!input.value);
    /* Tandai saat kolom cari menempel di atas layar, untuk bayangan dan latar yang lebih pekat. */
    let raf = 0;
    const stuck = () => { raf = 0; const top = parseFloat(getComputedStyle(box).top) || 0; box.classList.toggle("seek--stuck", box.getBoundingClientRect().top <= top + 1 && scrollY > 0); };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(stuck); }, { passive: true });
    addEventListener("resize", stuck); stuck();
    return { get q() { return input.value.trim(); }, set(v) { input.value = v; sync(false); }, box };
  };

  /* Menyaring daftar kartu yang sudah dibuat app.js tanpa mengubah cara app.js bekerja. */
  const filterList = (grid, opt) => {
    let base = [], busy = false;
    const take = () => { base = [...grid.children].filter((n) => n.dataset && n.dataset.open); };
    const apply = () => {
      busy = true;
      const q = opt.s.q;
      let shown = base.filter((n) => !q || hit(opt.text(n.dataset.open), q));
      if (opt.sort) shown = opt.sort(shown);
      shown.forEach((n) => opt.paint(n, q));
      if (shown.length) grid.replaceChildren(...shown);
      else grid.innerHTML = emptyState(q, opt.ex);
      if (opt.after) opt.after(shown, q);
      obs.takeRecords(); busy = false;
    };
    const obs = new MutationObserver(() => { if (!busy) { take(); apply(); } });
    take();
    obs.observe(grid, { childList: true });
    return apply;
  };

  /* ---------- Resources ---------- */
  const rGrid = $("#resource-grid");
  if (rGrid) {
    const count = $("#resource-count"), bar = $("#resource-filter");
    const byId = (id) => D.resources.find((r) => r.id === id);
    const rText = (id) => { const r = byId(id); return r ? [r.title, r.desc, r.cat, r.format, r.level, ...r.points].join(" ") : ""; };
    const s = seek(count, "Cari resource, misalnya thumbnail", () => apply());
    const apply = filterList(rGrid, {
      s, ex: ["thumbnail", "harga", "otomasi"], text: rText,
      paint: (n, q) => { const r = byId(n.dataset.open); if (!r) return; $(".card__title", n).innerHTML = q ? mark(r.title, q) : esc(r.title); $(".card__desc", n).innerHTML = q ? mark(r.desc, q) : esc(r.desc); },
      after: (shown, q) => {
        const pool = D.resources.filter((r) => !q || hit(rText(r.id), q));
        bar.querySelectorAll("[data-cat]").forEach((b) => { const c = b.dataset.cat, n = $(".chip__n", b); if (n) n.textContent = c === "Semua" ? pool.length : pool.filter((r) => r.cat === c).length; });
        const act = (bar.querySelector('[aria-pressed="true"]') || {}).dataset; const cat = act && act.cat && act.cat !== "Semua" ? DOT + act.cat : "";
        count.textContent = q ? shown.length + " hasil untuk " + LQ + q + RQ + cat : shown.length + " resource" + cat;
      }
    });
    apply();
  }

  /* ---------- Knowledges ---------- */
  const vGrid = $("#video-grid");
  if (vGrid) {
    const count = $("#video-count"), bar = $("#video-filter");
    const byId = (id) => D.videos.find((v) => v.id === id);
    const secs = (d) => d.split(":").reduce((m, x) => m * 60 + +x, 0);
    let order = "kelas";
    const s = seek(bar, "Cari video", () => apply(),
      '<label class="seek__sort"><span class="sr">Urutkan</span><select aria-label="Urutkan video"><option value="kelas">Urutan kelas</option><option value="pendek">Terpendek</option><option value="panjang">Terpanjang</option></select></label>');
    const apply = filterList(vGrid, {
      s, ex: ["prompt", "thumbnail", "harga"],
      text: (id) => { const v = byId(id); return v ? [v.title, v.topic, v.level].join(" ") : ""; },
      sort: (list) => order === "kelas" ? list.slice().sort((a, b) => D.videos.findIndex((v) => v.id === a.dataset.open) - D.videos.findIndex((v) => v.id === b.dataset.open))
        : list.slice().sort((a, b) => (secs(byId(a.dataset.open).dur) - secs(byId(b.dataset.open).dur)) * (order === "pendek" ? 1 : -1)),
      paint: (n, q) => { const v = byId(n.dataset.open); if (v) $(".video__title", n).innerHTML = q ? mark(v.title, q) : esc(v.title); },
      after: (shown, q) => {
        const total = shown.reduce((m, n) => m + secs(byId(n.dataset.open).dur), 0);
        count.textContent = shown.length ? (q ? shown.length + " hasil untuk " + LQ + q + RQ : shown.length + " video") + DOT + "total " + Math.round(total / 60) + " menit" : "";
      }
    });
    $(".seek__sort select", s.box).addEventListener("change", (e) => { order = e.target.value; apply(); });
    apply();
  }

  /* ---------- Articles: cari di semua tag dan isi artikel ---------- */
  const aList = $("#article-list");
  if (aList) {
    const bar = $("#tag-filter"), intro = $("#tag-intro");
    const TAG_TOPIC = { prompting: "Prompting", video: "Video", desain: "Desain", otomasi: "Otomasi", bisnis: "Bisnis" };
    const TONE = { Prompting: "#c6b9ea", Video: "#e6b9c1", Desain: "#e3cdb6", Otomasi: "#b9cdd0", Bisnis: "#d4ccb0" };
    const body = (a) => (window.ACL_BODY || {})[a.id] || {};
    const aText = (a) => { const B = body(a); return [a.title, a.excerpt, (D.tags.find((t) => t.id === a.tag) || {}).name, ...(B.p || []), ...(B.pts || []), B.act || ""].join(" "); };
    const snip = (a, q) => {
      const B = body(a), w = terms(q)[0] || "";
      if (norm(a.title + " " + a.excerpt).includes(w)) return a.excerpt;
      const para = [...(B.p || []), ...(B.pts || [])].map((x) => String(x).replace(ZW, "")).find((x) => norm(x).includes(w));
      if (!para) return a.excerpt;
      const i = Math.max(0, norm(para).indexOf(w) - 60);
      return (i ? "…" : "") + para.slice(i, i + 150) + (i + 150 < para.length ? "…" : "");
    };
    let lastTag = (bar.querySelector('[aria-pressed="true"]') || {}).dataset ? bar.querySelector('[aria-pressed="true"]').dataset.tag : D.tags[0].id;
    let searching = false;
    const run = () => {
      const q = s.q;
      if (!q) { if (searching) { searching = false; if (window.ACL_SET_TAG) window.ACL_SET_TAG(lastTag); } return; }
      if (!searching) { const p = bar.querySelector('[aria-pressed="true"]'); if (p) lastTag = p.dataset.tag; searching = true; }
      const items = D.articles.filter((x) => hit(aText(x), q));
      bar.querySelectorAll("[data-tag]").forEach((b) => { b.setAttribute("aria-pressed", "false"); const n = $(".chip__n", b); if (n) n.textContent = items.filter((x) => x.tag === b.dataset.tag).length; });
      document.documentElement.style.setProperty("--page-tone", "var(--brass)");
      intro.innerHTML = "<h2>Hasil <em>pencarian</em></h2><p>" + (items.length ? items.length + " artikel di semua tag untuk " + LQ + esc(q) + RQ + "." : "&nbsp;") + "</p>";
      aList.className = "hits"; aList.removeAttribute("style");
      aList.innerHTML = items.length ? items.map((x) => { const t = D.tags.find((y) => y.id === x.tag); return '<a class="hit" href="?tag=' + x.tag + "&open=" + x.id + '" data-open="' + x.id + '" style="--tone:' + (TONE[TAG_TOPIC[x.tag]] || "#dbb6bb") + '">'
        + '<span class="hit__tag">#' + esc(t.name) + '</span><h3 class="mag__title">' + mark(x.title, q) + '</h3><p class="mag__ex">' + mark(snip(x, q), q) + '</p><span class="mag__meta">' + esc(x.date) + ", " + esc(x.read) + " baca</span></a>"; }).join("") : emptyState(q, ["hook", "thumbnail", "harga"]);
    };
    const s = seek(bar, "Cari di semua artikel", run);
    /* Klik tag saat mencari: kosongkan pencarian dulu, lalu app.js menampilkan tag itu. */
    bar.addEventListener("click", (e) => { if (e.target.closest("[data-tag]") && s.q) { s.set(""); searching = false; } }, true);
    if (s.q) run();
  }
})();
