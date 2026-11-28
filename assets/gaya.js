/* (c) 2026 Muhammad Rafli Zakaria. Portal AI Creator Labs, karya lomba Monetin. Hak cipta tetap pada pembuat sampai ada kesepakatan tertulis. */
/* Pemilih palet di bilah atas. Pilihan tersimpan di perangkat dan berlaku di semua halaman. */
(() => {
  const KEY = "acl-gaya", root = document.documentElement;
  const P = [["3", "Malam", "#1f1828", "#dbb6bb"], ["1", "Grafit", "#111216", "#b9b1dd"], ["2", "Perak", "#0f1112", "#c9cfd8"]];
  let cur = root.dataset.gaya || "3";
  try { const s = localStorage.getItem(KEY); if (s && P.some((p) => p[0] === s)) cur = s; } catch (e) {}
  root.dataset.gaya = cur;
  /* app.js memasang palet bawaan saat dimuat; kembalikan ke pilihan pengunjung sebelum halaman tampil. */
  new MutationObserver(() => { if (root.dataset.gaya !== cur) root.dataset.gaya = cur; }).observe(root, { attributes: true, attributeFilter: ["data-gaya"] });
  const css = `.palet{display:flex;align-items:center;gap:.15rem;margin-left:auto;margin-right:.6rem;padding:.2rem;border:1px solid var(--rule-2);border-radius:999px;background:rgba(var(--base-rgb),.6)}
.palet__l{padding:0 .45rem 0 .6rem;color:var(--dim);font-size:.78rem}
.palet button{width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:50%;background:transparent;cursor:pointer;padding:0}
.palet button i{width:18px;height:18px;border-radius:50%;background:linear-gradient(135deg,var(--a) 50%,var(--b) 50%);box-shadow:0 0 0 1px rgba(255,255,255,.18)}
.palet button[aria-pressed="true"] i{box-shadow:0 0 0 2px var(--ink-0),0 0 0 3.5px var(--brass-hi)}
.palet button:focus-visible{outline:2px solid var(--brass-hi);outline-offset:1px}
@media (max-width:640px){.palet__l{display:none}.palet{margin-right:0}}
html{transition:background-color .3s}`;
  const st = document.createElement("style"); st.id = "acl-gaya-css"; st.textContent = css; document.head.appendChild(st);
  const build = () => {
  const bar = document.querySelector(".topbar"); if (!bar || bar.querySelector(".palet")) return;
  const box = document.createElement("div");
  box.className = "palet"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Pilih palet warna");
  box.innerHTML = '<span class="palet__l">Palet</span>' + P.map((p) => '<button type="button" data-g="' + p[0] + '" aria-pressed="' + (p[0] === cur) + '" aria-label="Palet ' + p[1] + '" title="' + p[1] + '"><i style="--a:' + p[2] + ";--b:" + p[3] + '"></i></button>').join("");
  const note = bar.querySelector(".topbar__note"); note ? note.before(box) : bar.appendChild(box);
  box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-g]"); if (!b) return;
    cur = b.dataset.g; root.dataset.gaya = cur;
    try { localStorage.setItem(KEY, cur); } catch (x) {}
    box.querySelectorAll("[data-g]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.g === cur));
    document.dispatchEvent(new Event("acl-gaya"));
    dispatchEvent(new Event("resize")); if (window.__aclMote) window.__aclMote();
  });
  };
  /* Dimuat di <head> agar palet terpasang sebelum halaman tampil; tombol dibuat setelah DOM siap. */
  const ready = () => { build(); if (cur !== "3") { dispatchEvent(new Event("resize")); if (window.__aclMote) window.__aclMote(); } };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ready) : ready();
})();
