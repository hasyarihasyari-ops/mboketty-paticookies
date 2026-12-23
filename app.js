(function () {
  var sl = String.fromCharCode(47);
  var waLayanan = "6282136673773";
  var waAdmin = "62811304851";
  var mapUrl = "https:" + sl + sl + "maps.app.goo.gl" + sl + "ejvzwo9HcNH4m2cA9";

  function goWA(no, msg) {
    return "https:" + sl + sl + "wa.me" + sl + no + "?text=" + encodeURIComponent(msg);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("a.btn-wa, #wa-layanan-pill").forEach(function (el) {
      el.href = goWA(waLayanan, "Halo Mbok Etty PATI COOKIES, saya ingin pesan / konsultasi kue.");
    });
    var adm = document.getElementById("wa-admin-pill");
    if (adm) adm.href = goWA(waAdmin, "Halo Admin Mbok Etty PATI COOKIES.");
    document.querySelectorAll("a.btn-blue").forEach(function (el) {
      el.href = mapUrl;
    });

    var arabEl = document.getElementById("arabic-motto");
    if (arabEl) {
      arabEl.textContent = "\u0628\u0650\u064A \u0643\u064E\u0627\u0646\u064E \u0645\u064E\u0627 \u0643\u064E\u0627\u0646\u064E \u0648\u064E\u0628\u0650\u064A \u064A\u064E\u0643\u064F\u0648\u0646\u064F \u0645\u064E\u0627 \u064A\u064E\u0643\u064F\u0648\u0646\u064F";
    }

    var db = (typeof DAFTAR_PRODUK !== "undefined") ? DAFTAR_PRODUK : [];
    var grid = document.getElementById("product-grid");
    var wrap = document.getElementById("catalog-wrapper");
    var subBox = document.getElementById("sub-filters");
    var tab = "cookies", flavor = "all", q = "";

    document.querySelectorAll(".tab-btn").forEach(function (x) { x.classList.remove("active"); });
    if (wrap) wrap.style.display = "none";

    window.bukaDetailProduk = function (idx) {
      var item = db[idx];
      var m = document.getElementById("img-modal");
      var box = document.getElementById("detail-modal-content");
      if (!item || !m || !box) return;

      var foto = item.fotoLokal || "logo-mepc.png";
      var kodeSplit = (item.kode || "01-nas").toLowerCase().trim().split(/\s+/);
      var judulSrc = item.judulArt || ("aset" + sl + "judul" + sl + kodeSplit[0] + "-" + (kodeSplit[1] || "produk") + "-judul.png");
      var linkOrder = goWA(waLayanan, "Halo Mbok Etty PATI COOKIES, saya ingin pesan *" + item.nama + "* (" + item.kode + " - " + item.kemasan + ").");
      var linkHarga = goWA(waLayanan, "Halo Mbok Etty PATI COOKIES, mohon info harga terbaru *" + item.nama + "* (" + item.kode + " - " + item.kemasan + ").");
      var blokHrg = item.harga > 0
        ? '<div class="price-label">Rp ' + Number(item.harga).toLocaleString("id-ID") + ' <span style="font-size:0.74rem;color:#6b7280;font-weight:400;">(Acuan)</span></div>'
        : '<a class="price-link-wa" href="' + linkHarga + '" target="_blank" rel="noopener">Harga hubungi Mbok Etty, Yuk &rarr;</a>';

      box.innerHTML =
        '<button class="img-modal-close" type="button" onclick="document.getElementById(\'img-modal\').classList.remove(\'open\')">X</button>' +
        '<div class="card-top-bar"><span class="kode-badge">' + item.kode + '</span><span class="stock-badge ' + (item.stok === "Ready Stock" ? "stock-ready" : "stock-po") + '">' + item.stok + '</span></div>' +
        '<div class="mepc-square-canvas">' +
          '<img class="mepc-corner-brand" src="logo-mepc.png" alt="Mbok Etty PATI COOKIES" onerror="this.style.display=\'none\'"/>' +
          '<img class="mepc-canvas-photo" src="' + foto + '" alt="' + item.nama + '" onerror="this.onerror=null;this.src=\'logo-mepc.png\';"/>' +
          '<img class="mepc-corner-prodlogo" src="' + judulSrc + '" alt="Logo ' + item.nama + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-block\';"/>' +
          '<span class="mepc-corner-fallback" style="display:none;">' + item.nama + '</span>' +
        '</div>' +
        '<div class="title-art-box" style="cursor:default;"><div class="fallback-title">' + item.nama + '</div><div class="kemasan-tag">' + item.kemasan + '</div></div>' +
        '<div class="ingredients-box"><strong>Bahan Dasar:</strong> ' + item.bahan + '</div>' +
        '<div class="pirt-text">PIRT: ' + item.pirt + '</div>' +
        '<div class="card-footer">' + blokHrg + '<a class="btn-order-card" href="' + linkOrder + '" target="_blank" rel="noopener">Pesan via WhatsApp</a></div>';

      m.classList.add("open");
    };

        function render() {
      if (!grid) return;
      var hasil = [];
      db.forEach(function (x, i) {
        if (x.kategori !== tab) return;
        if (tab === "cookies" && flavor !== "all" && x.rasa !== flavor) return;
        if (q && (x.nama + " " + x.kode + " " + x.bahan).toLowerCase().indexOf(q) === -1) return;
        hasil.push({ item: x, idx: i });
      });

      if (!hasil.length) {
        grid.innerHTML = '<div style="text-align:center;padding:24px;color:#6b7280;">Produk tidak ditemukan. Coba kata kunci lain atau pilih kelompok di atas.</div>';
        return;
      }

      grid.innerHTML = hasil.map(function (row) {
        var x = row.item;
        var hrg = x.harga > 0
          ? '<span class="row-price">Rp ' + Number(x.harga).toLocaleString("id-ID") + '</span>'
          : '<span class="row-price-ask">Harga hubungi Mbok Etty, Yuk</span>';
        return '<div class="product-row-item" onclick="bukaDetailProduk(' + row.idx + ')">' +
          '<div class="row-left"><div class="row-top-meta"><span class="kode-badge">' + x.kode + '</span><span class="row-kemasan">' + x.kemasan + '</span></div>' +
          '<div class="row-name">' + x.nama + '</div></div>' +
          '<div class="row-right">' + hrg + '<span class="row-detail-pill">Lihat Foto &amp; Detail &rarr;</span></div></div>';
      }).join("");
    }

    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".tab-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        tab = b.dataset.tab;
        if (wrap) {
          wrap.style.display = "block";
          wrap.className = "catalog-wrapper theme-" + tab;
        }
        if (subBox) subBox.style.display = tab === "cookies" ? "flex" : "none";
        render();
      });
    });

    document.querySelectorAll(".sub-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".sub-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        flavor = b.dataset.flavor;
        render();
      });
    });

    var inp = document.getElementById("search-input");
    if (inp) inp.addEventListener("input", function (e) { q = e.target.value.toLowerCase().trim(); render(); });
    render();
  });
})();
