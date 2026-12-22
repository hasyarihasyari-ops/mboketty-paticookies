/* APP.JS - LOGIKA KATALOG & REVISI UTAMA MEPC */
const WA_MBOK_ETTY = "6282136673773";
let activeTab = "cookies";
let activeFlavor = "all";
let searchQuery = "";

const gridEl = document.getElementById("product-grid");
const wrapperEl = document.getElementById("catalog-wrapper");
const subFiltersEl = document.getElementById("sub-filters");
const searchInputEl = document.getElementById("search-input");

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function buatLinkWA(teksPesan) {
  return "https://wa.me" + WA_MBOK_ETTY + "?text=" + encodeURIComponent(teksPesan);
}

function bukaPratinjauFoto(src, nama, kemasan, kode) {
  const modal = document.getElementById("img-modal");
  const img = document.getElementById("modal-img");
  const title = document.getElementById("modal-title");
  const sub = document.getElementById("modal-sub");
  if (!modal || !img) return;
  img.src = src;
  title.textContent = nama;
  sub.textContent = "Kode: " + kode + " | Kemasan: " + kemasan;
  modal.classList.add("open");
}

function renderProducts() {
  if (!gridEl || typeof DATA_PRODUK_MEPC === "undefined") return;

  const hasil = DATA_PRODUK_MEPC.filter((item) => {
    if (item.kategori !== activeTab) return false;
    if (activeTab === "cookies" && activeFlavor !== "all" && item.subRasa !== activeFlavor) return false;
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      return (
        item.nama.toLowerCase().includes(q) ||
        item.kode.toLowerCase().includes(q) ||
        item.bahan.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (hasil.length === 0) {
    gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px;color:#6b7280;">Produk tidak ditemukan. Silakan hapus kata kunci pencarian atau pilih kategori lain.</div>`;
    return;
  }
  gridEl.innerHTML = hasil.map((item) => {
    const isReady = item.stok === "Ready Stock";
    const stockClass = isReady ? "stock-ready" : "stock-po";
    const fotoAsli = item.foto ? item.foto : "logo-mepc.png";

    const pesanOrder = `Halo Mbok Etty PATI COOKIES, saya ingin pesan:\n• Produk: *${item.nama}* (${item.kode})\n• Kemasan: ${item.kemasan}\n• Jumlah: ... toples/pak`;
    const linkWAOrder = buatLinkWA(pesanOrder);

    const pesanHarga = `Halo Mbok Etty PATI COOKIES, boleh info harga terbaru untuk *${item.nama}* (${item.kode} - ${item.kemasan})?`;
    const linkWAHarga = buatLinkWA(pesanHarga);

    const blokHarga = item.harga > 0
      ? `<div class="price-label">${formatRupiah(item.harga)} <span style="font-size:0.74rem;color:#6b7280;font-weight:400;">(Acuan)</span></div>`
      : `<a class="price-link-wa" href="${linkWAHarga}" target="_blank" rel="noopener">Harga hubungi Mbok Etty, Yuk &rarr;</a>`;

    return `
      <article class="product-card">
        <div>
          <div class="card-top-bar">
            <span class="kode-badge">${item.kode}</span>
            <span class="stock-badge ${stockClass}">${item.stok}</span>
          </div>

          <div class="photo-circle-frame" onclick="bukaPratinjauFoto('${fotoAsli}', '${item.nama.replace(/'/g, "\\'")}', '${item.kemasan}', '${item.kode}')" title="Klik untuk memperbesar foto">
            <div class="photo-circle-inner">
              <img src="${fotoAsli}" alt="${item.nama}" onerror="this.onerror=null;this.src='logo-mepc.png';" />
            </div>
          </div>

          <div class="title-art-box" onclick="bukaPratinjauFoto('${fotoAsli}', '${item.nama.replace(/'/g, "\\'")}', '${item.kemasan}', '${item.kode}')" title="Klik untuk lihat foto kue">
            <div class="fallback-title">${item.nama}</div>
            <div class="kemasan-tag">${item.kemasan}</div>
          </div>

          <div class="ingredients-box">
            <strong>Bahan Dasar:</strong> ${item.bahan}
          </div>
          <div class="pirt-text">PIRT: ${item.pirt}</div>
        </div>

        <div class="card-footer">
          ${blokHarga}
          <a class="btn-order-card" href="${linkWAOrder}" target="_blank" rel="noopener">Pesan via WhatsApp</a>
        </div>
      </article>
    `;
  }).join("");
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    if (wrapperEl) wrapperEl.className = "catalog-wrapper theme-" + activeTab;
    if (subFiltersEl) subFiltersEl.style.display = activeTab === "cookies" ? "flex" : "none";
    renderProducts();
  });
});

document.querySelectorAll(".sub-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sub-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFlavor = btn.dataset.flavor;
    renderProducts();
  });
});

if (searchInputEl) {
  searchInputEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

document.addEventListener("DOMContentLoaded", renderProducts);
