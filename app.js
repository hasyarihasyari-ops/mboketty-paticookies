(function () {
  var sl = String.fromCharCode(47);
  var waLayanan = "6282136673773";
  var waAdmin = "62811304851";
  var mapUrl = "https:" + sl + sl + "maps.app.goo.gl" + sl + "ejvzwo9HcNH4m2cA9";

  function goWA(no, msg) {
    return "https:" + sl + sl + "wa.me" + sl + no + "?text=" + encodeURIComponent(msg);
  }

  function buatJalurLogoProduk(item) {
    var foto = item.fotoLokal || "";
    var matchNo = foto.match(/(\d{2})-/);
    var duaDigit = matchNo ? matchNo[1] : "01";
    var namaSlug = (item.nama || "produk")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    return "aset" + sl + "logo-produk" + sl + duaDigit + "_" + namaSlug + ".png";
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

        var flavorMap = {
      cookies: [
        { k: "all", t: "Semua Rasa" },
        { k: "coklat-keju", t: "Serba Coklat & Keju" },
        { k: "klasik", t: "Klasik, Buah & Kacang" }
      ],
      gurih: [
        { k: "all", t: "Semua Rasa" },
        { k: "keju-bawang", t: "Gurih Keju & Bawang" },
        { k: "kacang-emping", t: "Kacang, Emping & Krispi" }
      ]
    };

    function renderSub() {
      if (!subBox) return;
      var list = flavorMap[tab];
      if (!list) { subBox.style.display = "none"; return; }
      subBox.style.display = "flex";
      subBox.innerHTML = list.map(function (f) {
        var act = flavor === f.k ? " active" : "";
        return '<button class="sub-chip' + act + '" data-flv="' + f.k + '">' + f.t + '</button>';
      }).join("");
      subBox.querySelectorAll(".sub-chip").forEach(function (b) {
        b.onclick = function () {
          flavor = b.getAttribute("data-flv");
          renderSub();
          render();
        };
      });
    }

    function render() {
      if (!grid) return;
      var hasil = db.filter(function (item) {
        var cOk = (tab === "all") || (item.kategori === tab);
        var fOk = (flavor === "all") || !flavorMap[tab] || (item.subRasa === flavor);
        var qOk = !q || item.nama.toLowerCase().indexOf(q) !== -1 || (item.bahan && item.bahan.toLowerCase().indexOf(q) !== -1);
        return cOk && fOk && qOk;
      });
      if (!hasil.length) {
        grid.innerHTML = '<div class="empty-msg">Produk tidak ditemukan. Silakan pilih kategori lain.</div>';
        return;
      }
      grid.innerHTML = hasil.map(function (item) {
        var idx = db.indexOf(item);
        var hrg = item.harga > 0 ? "Rp " + item.harga.toLocaleString("id-ID") : "Harga Tanya WA";
        var stokBadge = item.stok === "Ready"
          ? '<span class="badge-stok badge-ready">Ready</span>'
          : '<span class="badge-stok badge-po">PO</span>';
        var teksPesan = "Halo Mbok Etty PATI COOKIES, saya ingin pesan *" + item.nama + "* (" + item.kemasan + ").";
        return '<div class="prod-row">' +
          '<button class="prod-name-btn" onclick="bukaDetailProduk(' + idx + ')">' +
            '<span class="prod-title">' + item.nama + '</span>' +
            '<span class="prod-sub">' + item.kemasan + ' &bull; ' + hrg + '</span>' +
          '</button>' +
          '<div class="prod-right">' +
            stokBadge +
            '<a class="btn-row-wa" href="' + goWA(waLayanan, teksPesan) + '" target="_blank" rel="noopener">Pesan</a>' +
          '</div>' +
        '</div>';
      }).join("");
    }

    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.onclick = function () {
        document.querySelectorAll(".tab-btn").forEach(function (x) { x.classList.remove("active"); });
        btn.classList.add("active");
        tab = btn.getAttribute("data-cat");
        flavor = "all";
        if (wrap) wrap.setAttribute("data-theme", tab);
        renderSub();
        render();
      };
    });

    var inp = document.getElementById("search-input");
    if (inp) {
      inp.oninput = function () {
        q = inp.value.trim().toLowerCase();
        render();
      };
    }

    window.bukaDetailProduk = function (idx) {
      var item = db[idx];
      if (!item) return;
      var modal = document.getElementById("detail-modal");
      var body = document.getElementById("detail-modal-body");
      if (!modal || !body) return;

      var hrg = item.harga > 0 ? "Rp " + item.harga.toLocaleString("id-ID") : "Harga Hubungi WhatsApp";
      var pirtTxt = item.pirt ? "PIRT No. " + item.pirt : "Izin Edar Resmi Terdaftar (NIB & Halal)";
      var teksPesan = "Halo Mbok Etty PATI COOKIES, saya ingin pesan *" + item.nama + "* (" + item.kemasan + ").";
      var logoProdukSrc = buatJalurLogoProduk(item);

      body.innerHTML =
        '<div class="mepc-square-canvas">' +
          '<img class="mepc-corner-brand" src="aset/logo-mepc.png" alt="Mbok Etty PATI COOKIES" onerror="this.style.display=\'none\'">' +
          '<img class="mepc-canvas-photo" src="' + item.fotoLokal + '" alt="' + item.nama + '" onerror="this.src=\'aset/logo-mepc.png\'">' +
          '<img class="mepc-corner-prodlogo" src="' + logoProdukSrc + '" alt="Logo ' + item.nama + '" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'inline-block\';">' +
          '<span class="mepc-corner-fallback" style="display:none;">' + item.nama + '</span>' +
        '</div>' +
        '<h3 class="detail-title">' + item.nama + '</h3>' +
        '<p class="detail-pack">' + item.kemasan + ' &bull; Status: <strong>' + item.stok + '</strong></p>' +
        '<div class="detail-info-box">' +
          '<p><strong>Bahan Dasar:</strong><br>' + (item.bahan || "Bahan pilihan berkualitas, higienis, dan halal.") + '</p>' +
          '<p class="detail-pirt">' + pirtTxt + '</p>' +
        '</div>' +
        '<div class="detail-price">' + hrg + '</div>' +
        '<a class="btn btn-wa detail-wa-btn" href="' + goWA(waLayanan, teksPesan) + '" target="_blank" rel="noopener">Pesan via WhatsApp</a>';

      modal.classList.add("open");
    };

    window.tutupDetailProduk = function () {
      var modal = document.getElementById("detail-modal");
      if (modal) modal.classList.remove("open");
    };

    var modalEl = document.getElementById("detail-modal");
    if (modalEl) {
      modalEl.onclick = function (e) {
        if (e.target === modalEl) window.tutupDetailProduk();
      };
    }

    renderSub();
    render();
  });
})();
