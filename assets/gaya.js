/* (c) 2026 Muhammad Rafli Zakaria. Portal AI Creator Labs, karya lomba Monetin. Hak cipta tetap pada pembuat sampai ada kesepakatan tertulis. */
/* Pemilih palet di bilah atas: satu tombol, pilihan muncul saat diketuk lalu menutup sendiri. Pilihan tersimpan di perangkat. */
(() => {
  const KEY = "acl-gaya", root = document.documentElement;
  const P = [["3", "Malam", "#1f1828", "#dbb6bb"], ["1", "Grafit", "#111216", "#b9b1dd"], ["2", "Perak", "#0f1112", "#c9cfd8"]];
  let cur = root.dataset.gaya || "3";
  try { const s = localStorage.getItem(KEY); if (s && P.some((p) => p[0] === s)) cur = s; } catch (e) {}
  root.dataset.gaya = cur;
  /* app.js memasang palet bawaan saat dimuat; kembalikan ke pilihan pengunjung sebelum halaman tampil. */
  new MutationObserver(() => { if (root.dataset.gaya !== cur) root.dataset.gaya = cur; }).observe(root, { attributes: true, attributeFilter: ["data-gaya"] });
  /* HP: bilah alamat browser muncul/hilang saat digulir dan memicu "resize", sehingga latar dilukis ulang
     dan bintik cahaya dibuat ulang di tengah guliran. Resize yang hanya mengubah tinggi diabaikan. */
  const touch = matchMedia("(pointer:coarse)").matches;
  if (touch) {
    let lw = innerWidth;
    addEventListener("resize", (e) => { if (e.aclGaya) return; if (innerWidth === lw) { e.stopImmediatePropagation(); return; } lw = innerWidth; }, true);
  }
  /* Bintik cahaya versi ringan: kanvas #particles diambil alih sebelum app.js berjalan.
     Titik cahaya digambar sekali ke kanvas kecil lalu ditempel, bukan membuat gradien baru tiap frame. */
  const pv = new MutationObserver(() => {
    const sc = document.getElementById("scene"); if (sc) { sc.id = "scene-r"; window.__aclSc = sc; }
    const cv = document.getElementById("particles"); if (!cv) return;
    pv.disconnect(); cv.id = "particles-r"; cv.className = "pt"; window.__aclPt = cv;
  });
  pv.observe(document, { childList: true, subtree: true });
  const particles = () => {
    const cv = window.__aclPt; if (!cv) return;
    const ctx = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, pts = [], raf = 0, mote = "240,214,170", spr = null, sprFor = "", lw = -1;
    const sprite = () => {
      if (sprFor === mote) return spr;
      spr = spr || document.createElement("canvas"); spr.width = spr.height = 32; sprFor = mote;
      const x = spr.getContext("2d"), g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, "rgba(" + mote + ",1)"); g.addColorStop(1, "rgba(" + mote + ",0)");
      x.clearRect(0, 0, 32, 32); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return spr;
    };
    const make = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight; if (touch && w === lw && pts.length) return; lw = w;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (w * h) / 20000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() < .55 ? Math.random() * w * .45 : Math.random() * w, y: Math.random() * h, r: Math.random() * 1.1 + .3, vx: (Math.random() - .3) * .08, vy: (Math.random() - .6) * .07, a: Math.random() * .5 + .2, t: Math.random() * Math.PI * 2 }));
    };
    const draw = (move) => {
      ctx.clearRect(0, 0, w, h); const s0 = sprite();
      for (const p of pts) {
        if (move) { p.x += p.vx; p.y += p.vy; p.t += .008; if (p.y < -4) p.y = h + 4; else if (p.y > h + 4) p.y = -4; if (p.x < -4) p.x = w + 4; else if (p.x > w + 4) p.x = -4; }
        ctx.globalAlpha = p.a * (.65 + .35 * Math.sin(p.t)); const s = p.r * 8; ctx.drawImage(s0, p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };
    const read = () => { mote = getComputedStyle(root).getPropertyValue("--mote").trim() || mote; };
    window.__aclMote = () => { read(); if (still) draw(false); };
    const loop = () => { draw(true); raf = requestAnimationFrame(loop); };
    read(); make(); if (still) draw(false); else loop();
    addEventListener("resize", () => { make(); if (still) draw(false); });
    document.addEventListener("visibilitychange", () => { if (still) return; cancelAnimationFrame(raf); if (!document.hidden) loop(); });
  };
  /* Cahaya latar: isinya serba buram, jadi cukup dilukis di kanvas setengah ukuran lalu diperbesar browser.
     Hasilnya sama di mata, tapi kerja saat halaman dibuka jauh lebih ringan (tidak tersendat saat pindah halaman). */
  const scene = () => {
    const cv = window.__aclSc, T = window.ACL_TIME; if (!cv || !T) return;
    const ctx = cv.getContext("2d"), Q = .5;
    const rnd = ((seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296))(191120634);
    const discs = Array.from({ length: 13 }, () => ({ x: rnd(), y: rnd() * .75, r: 18 + rnd() * 46, k: rnd() }));
    let lw = -1, lh = -1;
    const draw = () => {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
      cv.width = Math.ceil(w * Q); cv.height = Math.ceil(h * Q); ctx.setTransform(Q, 0, 0, Q, 0, 0); lw = w; lh = h;
      ctx.fillStyle = getComputedStyle(root).getPropertyValue("--ink-0").trim() || "#141019"; ctx.fillRect(0, 0, w, h);
      const glow = (x, y, rx, ry, col, a) => {
        const m = Math.max(rx, ry), g = ctx.createRadialGradient(x, y, 0, x, y, m);
        g.addColorStop(0, col.replace("A", a)); g.addColorStop(1, col.replace("A", 0));
        ctx.save(); ctx.translate(x, y); ctx.scale(rx / m, ry / m); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.fillRect(x - m, y - m, m * 2, m * 2); ctx.restore();
      };
      const TP = T.p;
      glow(w * .72, h * .18, w * .42, h * .55, "rgba(" + TP.glow + ",A)", .42);
      glow(w * .5, h * .05, w * .3, h * .3, "rgba(" + TP.glow2 + ",A)", .22);
      glow(w * .14, h * .78, w * .32, h * .36, "rgba(232,190,160,A)", .26);
      glow(w * .9, h * .85, w * .25, h * .3, "rgba(120,100,170,A)", .18);
      ctx.save(); ctx.filter = "blur(" + 28 * Q + "px)"; ctx.fillStyle = "rgba(200,190,245,.10)";
      [[.6, .06], [.71, .06], [.82, .06]].forEach(([x, y]) => { ctx.beginPath(); ctx.roundRect(w * x, h * y, w * .085, h * .5, [w * .04, w * .04, 6, 6]); ctx.fill(); });
      ctx.restore();
      const cols = ["205,195,245", "230,190,200", "200,205,230", "235,210,190"];
      ctx.save(); ctx.filter = "blur(" + 4 * Q + "px)";
      discs.forEach((d) => {
        const x = d.x * w, y = d.y * h, r = d.r * Math.min(1.4, w / 1200 + .4), c = cols[Math.floor(d.k * 4)], a = .025 + d.k * .07;
        const g = ctx.createRadialGradient(x, y, r * .2, x, y, r);
        g.addColorStop(0, "rgba(" + c + "," + a * .6 + ")"); g.addColorStop(.85, "rgba(" + c + "," + a + ")"); g.addColorStop(1, "rgba(" + c + ",0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    };
    window.__aclScene = draw; draw(); T.on(draw);
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (cv.clientWidth !== lw || cv.clientHeight !== lh) draw(); }, 150); });
  };
  const redraw = () => { const ev = new Event("resize"); ev.aclGaya = true; dispatchEvent(ev); if (window.__aclScene) window.__aclScene(); if (window.__aclMote) window.__aclMote(); };
  const css = `.topbar{flex-wrap:nowrap;gap:.6rem}
.brand{white-space:nowrap;flex:0 0 auto}
.topbar__note.waktu{white-space:nowrap;flex:0 0 auto}
.palet{position:relative;margin-left:auto;flex:0 0 auto}
.palet__btn{width:40px;height:40px;display:grid;place-items:center;border:1px solid var(--rule-2);border-radius:50%;background:rgba(var(--base-rgb),.6);cursor:pointer;padding:0}
.palet__btn:hover,.palet--on .palet__btn{border-color:var(--brass)}
.palet i{display:block;width:18px;height:18px;border-radius:50%;background:linear-gradient(135deg,var(--a) 50%,var(--b) 50%);box-shadow:0 0 0 1px rgba(255,255,255,.18)}
.palet__pop{position:absolute;right:0;top:calc(100% + 8px);z-index:60;display:flex;gap:.2rem;padding:.3rem;border:1px solid var(--rule-2);border-radius:999px;background:var(--ink-0);box-shadow:0 10px 30px rgba(0,0,0,.45);opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .15s,transform .15s}
.palet--on .palet__pop{opacity:1;transform:none;pointer-events:auto}
.palet__pop button{width:40px;height:40px;display:grid;place-items:center;border:0;border-radius:50%;background:transparent;cursor:pointer;padding:0}
.palet__pop button[aria-pressed="true"] i{box-shadow:0 0 0 2px var(--ink-0),0 0 0 3.5px var(--brass-hi)}
.palet button:focus-visible{outline:2px solid var(--brass-hi);outline-offset:1px}
html{transition:background-color .3s}
@media (max-width:640px){.topbar{flex-wrap:wrap;row-gap:.55rem;padding-bottom:.6rem}.topbar__note.waktu{order:3;flex:1 0 100%;justify-content:center;margin:0}}
/* HP: lepas efek yang berat digambar ulang tiap gulir/frame */
.atmos .pt{position:absolute;inset:0;width:100%;height:100%}
#scene-r{position:absolute;inset:0;width:100%;height:100%;transition:opacity .6s ease}html.lamp-off #scene-r{filter:brightness(.6) saturate(.8)}
@media (pointer:coarse){.atmos{bottom:auto;height:100lvh}}
/* Pindah halaman: halaman lama memudar, halaman baru naik pelan. Latar dan bilah atas tetap diam. */
@view-transition{navigation:auto}
html{background:var(--ink-0)}
#main{view-transition-name:acl-isi}
.foot{view-transition-name:acl-kaki}
.topbar{view-transition-name:acl-atas}
::view-transition-old(root){display:none}
::view-transition-new(root){animation:none}
::view-transition-group(acl-isi),::view-transition-group(acl-kaki){animation:none}
::view-transition-old(acl-isi),::view-transition-old(acl-kaki){animation:acl-keluar .22s cubic-bezier(.4,0,.6,1) both}
::view-transition-new(acl-isi),::view-transition-new(acl-kaki){animation:acl-masuk .44s cubic-bezier(.2,.7,.2,1) both}
::view-transition-group(acl-atas){animation-duration:.25s}
.page>*:not(.topbar){transition:opacity .16s cubic-bezier(.4,0,.2,1)}
.acl-pergi .page>*:not(.topbar){opacity:.55}
@keyframes acl-keluar{to{opacity:0}}
@keyframes acl-masuk{from{opacity:0;transform:translateY(12px)}}
.acl-vt .enter>*{animation:none}
@media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}

@media (max-width:820px),(pointer:coarse){.grain{display:none}.seek{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.seek--stuck{background:var(--ink-0)!important}}`;
  const st = document.createElement("style"); st.id = "acl-gaya-css"; st.textContent = css; document.head.appendChild(st);
  /* Halaman yang mungkin dibuka berikutnya diambil lebih dulu; saat jari/kursor menekan tautan, halaman disiapkan di belakang. */
  if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
    const sr = document.createElement("script"); sr.type = "speculationrules";
    sr.textContent = JSON.stringify({ prefetch: [{ urls: ["index.html", "resources.html", "knowledges.html", "articles.html"], eagerness: "eager" }], prerender: [{ where: { and: [{ href_matches: "/*" }, { not: { selector_matches: "[download],[target=_blank]" } }] }, eagerness: "conservative" }] });
    document.head.appendChild(sr);
  }
  /* Begitu tautan diketuk, isi halaman langsung mulai meredup, jadi tidak ada jeda diam sebelum halaman baru tampil. */
  let pergiT;
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href); if (u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search) return;
    root.classList.add("acl-pergi"); clearTimeout(pergiT); pergiT = setTimeout(() => root.classList.remove("acl-pergi"), 2500);
    /* Browser membekukan tampilan halaman lama begitu pindah dimulai; jadi redup dimainkan dulu sesaat, baru pindah. */
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "onpagereveal" in window) { e.preventDefault(); setTimeout(() => location.assign(a.href), 120); }
  });
  addEventListener("pageshow", () => root.classList.remove("acl-pergi"));
  /* Saat transisi berjalan, animasi naik bawaan judul tidak diulang agar tidak dobel. */
  addEventListener("pagereveal", (e) => { if (!e.viewTransition) return; root.classList.add("acl-vt"); });
  const dot = (p) => '<i style="--a:' + p[2] + ";--b:" + p[3] + '"></i>';
  const build = () => {
    const bar = document.querySelector(".topbar"); if (!bar || bar.querySelector(".palet")) return;
    const box = document.createElement("div");
    box.className = "palet";
    const now = () => P.find((p) => p[0] === cur);
    box.innerHTML = '<button type="button" class="palet__btn" aria-expanded="false" aria-haspopup="true" aria-label="Ganti palet warna, sekarang ' + now()[1] + '" title="Ganti palet">' + dot(now()) + '</button>'
      + '<div class="palet__pop" role="group" aria-label="Pilih palet warna">' + P.map((p) => '<button type="button" data-g="' + p[0] + '" aria-pressed="' + (p[0] === cur) + '" aria-label="Palet ' + p[1] + '" title="' + p[1] + '" tabindex="-1">' + dot(p) + '</button>').join("") + '</div>';
    const brand = bar.querySelector(".brand"); brand ? brand.after(box) : bar.prepend(box);
    const btn = box.querySelector(".palet__btn");
    const open = (on) => {
      box.classList.toggle("palet--on", on); btn.setAttribute("aria-expanded", on);
      box.querySelectorAll("[data-g]").forEach((x) => (x.tabIndex = on ? 0 : -1));
      if (on) { clearTimeout(box._t); box._t = setTimeout(() => open(false), 6000); }
    };
    btn.addEventListener("click", () => open(!box.classList.contains("palet--on")));
    box.querySelector(".palet__pop").addEventListener("click", (e) => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      cur = b.dataset.g; root.dataset.gaya = cur;
      try { localStorage.setItem(KEY, cur); } catch (x) {}
      box.querySelectorAll("[data-g]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.g === cur));
      btn.innerHTML = dot(now()); btn.setAttribute("aria-label", "Ganti palet warna, sekarang " + now()[1]);
      open(false); btn.focus({ preventScroll: true });
      document.dispatchEvent(new Event("acl-gaya"));
      redraw();
    });
    /* Menutup sendiri: ketuk di luar, Esc, atau gulir. */
    document.addEventListener("pointerdown", (e) => { if (!box.contains(e.target)) open(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("palet--on")) { open(false); btn.focus(); } });
    addEventListener("scroll", () => { if (box.classList.contains("palet--on")) open(false); }, { passive: true });
  };
  /* Dimuat di <head> agar palet terpasang sebelum halaman tampil; tombol dibuat setelah DOM siap. */
  /* Jika huruf HP diperbesar dan bilah atas tidak muat, sembunyikan jam agar merek tetap satu baris. */
  const fit = () => { const bar = document.querySelector(".topbar"); if (!bar) return; bar.classList.remove("topbar--sempit"); if (bar.scrollWidth > bar.clientWidth + 1) bar.classList.add("topbar--sempit"); };
  st.textContent += "\n.topbar--sempit .waktu span{display:none!important}.topbar--sempit{gap:.4rem}.topbar--sempit .waktu{padding-inline:.6rem!important}.topbar--sempit .brand{font-size:.95rem}.topbar--sempit .brand b{letter-spacing:-.01em}";
  const ready = () => { scene(); particles(); build(); fit(); setTimeout(fit, 300); addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit); if (cur !== "3") redraw(); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ready) : ready();
})();