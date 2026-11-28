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
@media (max-width:820px),(pointer:coarse){.grain{display:none}.seek{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.seek--stuck{background:var(--ink-0)!important}}`;
  const st = document.createElement("style"); st.id = "acl-gaya-css"; st.textContent = css; document.head.appendChild(st);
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
      dispatchEvent(new Event("resize")); if (window.__aclMote) window.__aclMote();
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
  const ready = () => { build(); fit(); setTimeout(fit, 300); addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit); if (cur !== "3") { dispatchEvent(new Event("resize")); if (window.__aclMote) window.__aclMote(); } };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ready) : ready();
})();
