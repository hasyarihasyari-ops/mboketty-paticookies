/* ==========================================================================
   APP.JS - MESIN PENGGERAK KATALOG MBOK ETTY PATI COOKIES (MEPC)
   ========================================================================== */

const WA_NUMBER = "6282136673773";

let currentTab = "cookies";
let currentFlavor = "all";
let searchQuery = "";

const productGrid = document.getElementById("productGrid");
const catalogWrapper = document.getElementById("catalogWrapper");
const subFilters = document.getElementById("subFilters");
const searchInput = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(".tab-btn");
const subButtons = document.querySelectorAll(".sub-btn");

function formatRupiah(angka) {
  if (!angka || angka <= 0) {
    return null;
  }
  return "Rp " + angka.toLocaleString("id-ID");
}

function buildWhatsAppLink(produk) {
  const teksHarga = produk.harga > 0 ? formatRupiah(produk.harga) : "Mohon info harga terbaru";
  const pesan = `Assalamualaikum Mbok Etty PATI COOKIES, saya tertarik memesan:\n\n` +
    `• Produk: *${produk.kode} - ${produk.nama}*\n` +
    `• Kemasan: ${produk.kemasan}\n` +
    `• Harga Acuan: ${teksHarga}\n\n` +
    `Mohon informasi ketersediaan dan detail pemesanannya. Terima kasih.`;
  return `https://wa.me{WA_NUMBER}?text=${encodeURIComponent(pesan)}`;
}

function renderProducts() {
  if (typeof DAFTAR_PRODUK === "undefined") {
    productGrid.innerHTML = "<p>Memuat daftar produk...</p>";
    return;
  }

  const filtered = DAFTAR_PRODUK.filter((item) => {
    const matchTab = item.kategori === currentTab;
    const matchFlavor = currentTab !== "cookies" || currentFlavor === "all" || item.rasa === currentFlavor;
    const keyword = searchQuery.toLowerCase().trim();
    const matchSearch =
      !keyword ||
      item.nama.toLowerCase().includes(keyword) ||
      item.kode.toLowerCase().includes(keyword) ||
      item.bahan.toLowerCase().includes(keyword);

    return matchTab && matchFlavor && matchSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:30px; color:#6b7280;">
      Produk tidak ditemukan untuk pencarian tersebut. Coba kata kunci lain atau pilih tab kategori lainnya.
    </div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map((item) => {
      const hargaFormatted = formatRupiah(item.harga);
      const stokClass = item.stok === "Ready Stock" ? "stock-ready" : "stock-po";
      const waUrl = buildWhatsAppLink(item);
      const fotoSrc = item.fotoLokal || item.fotoFallback;
      const pirtInfo = item.pirt ? `PIRT: ${item.pirt}` : "PIRT: Terdaftar Dinkes Kab. Pati";

      const hargaHtml = hargaFormatted
        ? `<div class="price-label">${hargaFormatted} <small style="font-size:0.7rem;font-weight:500;color:#6b7280;">(Acuan)</small></div>`
        : `<div class="price-label ask-price">Harga hubungi Mbok Etty, Yuk</div>`;

      return `
        <article class="product-card">
          <div>
            <div class="card-top-bar">
              <span class="kode-badge">${item.kode}</span>
              <span class="stock-badge ${stokClass}">${item.stok}</span>
            </div>

            <div class="photo-circle-frame">
              <div class="photo-circle-inner">
                <img src="${fotoSrc}" alt="${item.nama}" loading="lazy"
                     onerror="this.onerror=null; this.src='${item.fotoFallback}';" />
              </div>
            </div>

            <div class="title-art-box">
              <img src="${item.judulArt}" alt="${item.nama}" class="judul-art"
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
              <div class="fallback-title" style="display:none;">${item.nama}</div>
              <div class="kemasan-tag">${item.kemasan}</div>
            </div>

            <div class="ingredients-box">
              <strong>Bahan Dasar:</strong> ${item.bahan}
            </div>
            <div class="pirt-text">${pirtInfo}</div>
          </div>

          <div class="card-footer">
            ${hargaHtml}
            <a href="${waUrl}" target="_blank" rel="noopener" class="btn-order-card">
              Pesan via WhatsApp
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentTab = btn.dataset.tab;
    catalogWrapper.className = `catalog-wrapper theme-${currentTab}`;

    if (currentTab === "cookies") {
      subFilters.style.display = "flex";
    } else {
      subFilters.style.display = "none";
      currentFlavor = "all";
    }

    renderProducts();
  });
});

subButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    subButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFlavor = btn.dataset.flavor;
    renderProducts();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.addEventListener("DOMContentLoaded", renderProducts);
