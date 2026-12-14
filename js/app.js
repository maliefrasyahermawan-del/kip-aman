(function () {
  "use strict";
  var D = window.KIP, KURSUS = window.KIPKURSUS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- util ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c == null) return; e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function rp(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
  /* Mode Demo (?demo=1): data contoh fiktif disimpan di ruang terpisah, tidak menimpa data asli pengguna. */
  var DEMO = /[?&]demo=1(&|$)/.test(location.search);
  function store(key, val) {
    if (DEMO) key = key.replace(/^kipaman\./, "kipaman.demo.");
    try {
      if (val === undefined) { var r = localStorage.getItem(key); return r ? JSON.parse(r) : null; }
      if (val === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  var toastEl;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
  }
  function copy(text) {
    var done = function () { toast("Tersalin"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var t = h("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Salin manual ya"); }
      t.remove();
    }
  }
  function badge(lv) {
    var m = { pri: ["b-pri", "Dokumen resmi"], sek: ["b-sek", "Sumber sekunder"], unv: ["b-unv", "Belum terverifikasi"] }[lv];
    return h("span", { class: "badge " + m[0], text: m[1] });
  }
  /* Rute lama (hash) tiap bagian. Dipakai tombol di dalam alat dan peta redirect halaman lama. */
  var ROUTE_OF = { "cek-hak": "cek/cek", kuis: "kursus", hitung: "cek/hitung", bukti: "bukti", jalur: "lapor/jalur", templat: "lapor/templat", pelacak: "lapor/pelacak", alur: "pelajari/alur", data: "pelajari/data", hukum: "pelajari/hukum", pakta: "pelajari/pakta", sosialisasi: "pelajari/sosialisasi", index: "", kursus: "kursus" };
  function go(id) { var r = ROUTE_OF[id]; if (r == null) r = id; location.hash = "#/" + r; }
  var cekApi = {};

  /* ---------- progres 3 alat: Cek, Bukti, Lapor ---------- */
  var STEPS = [["cek", "Cek", "cek/cek"], ["bukti", "Bukti", "bukti"], ["lapor", "Lapor", "lapor/jalur"]];
  function markStep(k) { var s = store("kipaman.langkah") || {}; if (!s[k]) { s[k] = true; store("kipaman.langkah", s); } renderSteppers(); }
  function renderSteppers() {
    var s = store("kipaman.langkah") || {};
    var firstOpen = STEPS.filter(function (x) { return !s[x[0]]; })[0];
    $$(".stepper-slot").forEach(function (slot) {
      slot.textContent = "";
      var ol = h("ol", { class: "stepper", "aria-label": "Alat yang sudah kamu pakai" });
      STEPS.forEach(function (x, i) {
        var done = !!s[x[0]], cur = firstOpen && firstOpen[0] === x[0];
        var circle = h("span", { class: "sn", "aria-hidden": "true" });
        if (done) circle.innerHTML = '<svg class="ic"><use href="#i-check"/></svg>'; else circle.textContent = String(i + 1);
        var a = h("a", { href: "#/" + x[2], class: "st " + (done ? "done" : cur ? "cur" : "") }, [circle, h("span", { class: "sl" }, [h("b", { text: x[1] }), h("small", { text: done ? "sudah" : cur ? "alat berikutnya" : "belum" })])]);
        ol.appendChild(h("li", {}, [a]));
      });
      slot.appendChild(ol);
    });
  }
  function clearAll() {
    if (!confirm("Hapus semua catatan KIP Aman dari perangkat ini (progres, draf bukti, pelacak, hasil tes)?")) return;
    try { Object.keys(localStorage).filter(function (k) { return k.indexOf("kipaman.") === 0; }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
    images = []; toast("Data dihapus"); setTimeout(function () { location.reload(); }, 400);
  }

  /* ---------- cetak kartu (Kartu Hakmu) lewat #print-root ---------- */
  function printCard(build) {
    var root = $("#print-root"); root.textContent = ""; build(root);
    setTimeout(function () { window.print(); }, 150);
  }
  function siteUrl() { return (D.situs && D.situs.url) || (location.protocol === "file:" ? "" : location.href.split("#")[0].split("?")[0]); }
  function kartuHak() {
    var K = D.kartu;
    printCard(function (root) {
      root.appendChild(h("h1", { text: K.judul }));
      root.appendChild(h("div", { text: "Ringkasan dari SE LLDIKTI Wilayah IV No. 14257/LL4/BP/2026 dan Permendiktisaintek 2/2026. Diperiksa " + D.verified + ". Alat bantu mahasiswa, bukan situs resmi dan bukan nasihat hukum." }));
      root.appendChild(h("h2", { text: "Hak utamamu" }));
      var ul = h("ul"); K.hak.forEach(function (t) { ul.appendChild(h("li", { text: t })); }); root.appendChild(ul);
      root.appendChild(h("h2", { text: "Tiga langkah" }));
      var ol = h("ol"); K.langkah.forEach(function (t) { ol.appendChild(h("li", { text: t })); }); root.appendChild(ol);
      root.appendChild(h("h2", { text: "Kanal lapor (LLDIKTI Wilayah IV)" }));
      var ul2 = h("ul"); D.kanal.lldikti4.items.forEach(function (it) { ul2.appendChild(h("li", { text: it.l + ": " + it.v })); }); root.appendChild(ul2);
      root.appendChild(h("div", { text: "Kontak bisa berubah, cek ulang sebelum dipakai." + (siteUrl() ? " Info lengkap: " + siteUrl() : "") }));
    });
  }
  function shareText() { return D.situs.ajakan + (siteUrl() ? " " + siteUrl() : "") + " " + D.situs.tagar; }

  /* ---------- 1. Cek Hak (wizard) ---------- */
  function initCek() {
    var box = $("#cek-box"); if (!box) return;
    var st = { i: 0, a: {} }, note = "";
    function firstOpen() { for (var i = 0; i < D.cek.length; i++) if (!st.a[D.cek[i].id]) return i; return D.cek.length; }
    // dipakai wizard beranda dan Mode Demo: isi jawaban awal lalu lompat ke pertanyaan pertama yang belum dijawab
    cekApi.prefill = function (answers, msg) { st = { i: 0, a: {} }; for (var k in answers) st.a[k] = answers[k]; st.i = firstOpen(); note = msg || ""; render(); };
    function render() {
      box.textContent = "";
      if (st.i >= D.cek.length) return result();
      if (note) box.appendChild(h("div", { class: "res small" }, [h("div", { text: note })]));
      var q = D.cek[st.i], name = "cek" + st.i;
      box.appendChild(h("div", { class: "row sp" }, [h("span", { class: "muted small", text: "Pertanyaan " + (st.i + 1) + " dari " + D.cek.length })]));
      var p = h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(D.cek.length), "aria-valuenow": String(st.i) }, [h("i")]);
      p.firstChild.style.width = (st.i / D.cek.length * 100) + "%";
      box.appendChild(p);
      var fs = h("fieldset", {}, [h("legend", { text: q.q })]);
      var ch = h("div", { class: "choices" });
      [["ya", "Ya, ini terjadi padaku"], ["tidak", "Tidak"], ["ragu", "Tidak yakin"]].forEach(function (o) {
        var inp = h("input", { type: "radio", name: name, value: o[0] });
        if (st.a[q.id] === o[0]) inp.checked = true;
        var lab = h("label", { class: "choice" + (st.a[q.id] === o[0] ? " sel" : "") }, [inp, h("span", { text: o[1] })]);
        inp.addEventListener("change", function () {
          st.a[q.id] = o[0]; st.i++; render();
          box.scrollIntoView({ block: "nearest" });
        });
        ch.appendChild(lab);
      });
      fs.appendChild(ch); box.appendChild(fs);
      var back = h("button", { class: "btn ghost sm", type: "button", text: "Kembali", onclick: function () { if (st.i > 0) { st.i--; render(); } } });
      if (st.i === 0) back.disabled = true;
      box.appendChild(h("div", { class: "row", style: "margin-top:14px" }, [back]));
      var first = $("input", box); if (first) first.focus({ preventScroll: true });
    }
    function result() {
      var yes = D.cek.filter(function (q) { return st.a[q.id] === "ya"; });
      var unsure = D.cek.filter(function (q) { return st.a[q.id] === "ragu"; });
      var bad = yes.filter(function (q) { return q.sev === "bad"; });
      var warn = yes.filter(function (q) { return q.sev === "warn"; });
      var live = h("div", { "aria-live": "polite" });
      var lv = bad.length ? ["bad", "Kemungkinan pelanggaran", "alert"] : (warn.length || unsure.length) ? ["warn", "Perlu dicek", "quiz"] : ["ok", "Aman untuk saat ini", "check"];
      var lvc = h("div", { class: "level " + lv[0] + " enter" }, [h("span", { class: "lvi", "aria-hidden": "true" }), h("div", {}, [h("div", { class: "small", text: "Hasil Cek Hak" }), h("div", { class: "lv-t", text: lv[1] })])]);
      lvc.firstChild.innerHTML = '<svg class="ic"><use href="#i-' + lv[2] + '"/></svg>';
      live.appendChild(lvc);
      markStep("cek");
      if (bad.length) live.appendChild(h("div", { class: "res bad" }, [h("h4", { text: "Ada " + bad.length + " hal yang tidak sesuai ketentuan" }), h("div", { text: "Ini bukan vonis tentang siapa pun. Artinya, menurut aturan yang kami baca, hal-hal di bawah ini seharusnya tidak dibebankan kepadamu." })]));
      else if (warn.length) live.appendChild(h("div", { class: "res warn" }, [h("h4", { text: "Ada hal di wilayah abu-abu" }), h("div", { text: "Tidak ada pelanggaran yang jelas, tapi ada biaya yang boleh ditagih dengan syarat." })]));
      else live.appendChild(h("div", { class: "res ok" }, [h("h4", { text: "Belum terlihat masalah dari jawabanmu" }), h("div", { text: "Tetap simpan bukti transaksi dan cek ulang bila ada permintaan baru. Hasil ini hanya berdasar 8 pertanyaan." })]));
      yes.concat([]).sort(function (a, b) { return (a.sev === "bad" ? 0 : 1) - (b.sev === "bad" ? 0 : 1); }).forEach(function (q) {
        live.appendChild(h("div", { class: "res " + (q.sev === "bad" ? "bad" : "warn") }, [h("h4", { text: q.q }), h("div", { text: q.why }), h("div", { class: "ref", text: "Dasar: " + q.ref })]));
      });
      if (unsure.length) live.appendChild(h("div", { class: "res" }, [h("h4", { text: "Kamu belum yakin tentang " + unsure.length + " hal" }), h("div", { text: "Tanyakan rincian dan dasar aturannya secara tertulis ke kampus: " + unsure.map(function (q) { return "(" + q.ref.split(";")[0] + ")"; }).join(", ") + ". Jawaban tertulis adalah bukti yang berguna." })]));
      box.appendChild(live);
      var acts = h("div", { class: "row", style: "margin-top:12px" });
      if (yes.length) {
        acts.appendChild(h("button", { class: "btn primary", type: "button", text: "Langkah berikutnya: susun bukti", onclick: function () { prefillBukti(yes); go("bukti"); } }));
        acts.appendChild(h("button", { class: "btn", type: "button", text: "Langsung ke jalur lapor", onclick: function () { go("jalur"); } }));
      }
      acts.appendChild(h("button", { class: "btn", type: "button", text: "Kartu Hakmu", onclick: kartuHak }));
      acts.appendChild(h("button", { class: "btn ghost", type: "button", text: "Ulangi", onclick: function () { st = { i: 0, a: {} }; note = ""; render(); } }));
      box.appendChild(acts);
      box.appendChild(h("p", { class: "small muted", text: "Jawaban Cek Hak tidak dikirim ke mana pun dan tetap di perangkatmu. Ini alat bantu pemahaman, bukan nasihat hukum." }));
    }
    render();
  }

  /* ---------- 3. Kalkulator ---------- */
  function initHitung() {
    var sel = $("#k-klaster"); if (!sel) return;
    var bulan = $("#k-bulan"), terima = $("#k-terima"), pungut = $("#k-pungut"), out = $("#k-out");
    D.klaster.forEach(function (k) { sel.appendChild(h("option", { value: String(k.id), text: "Klaster " + k.id + " (" + rp(k.bulan) + "/bulan)" })); });
    sel.value = "";
    function calc() {
      out.textContent = "";
      var k = D.klaster.filter(function (x) { return String(x.id) === sel.value; })[0];
      var b = parseInt(bulan.value, 10) || 6, t = parseFloat(terima.value), pg = parseFloat(pungut.value) || 0;
      if (!k) { out.appendChild(h("p", { class: "muted", text: "Pilih klaster biaya hidupmu untuk melihat hitungannya." })); return; }
      var seharusnya = k.bulan * b;
      out.appendChild(h("div", { class: "res" }, [h("div", { class: "small muted", text: "Biaya hidup seharusnya per periode (" + b + " bulan)" }), h("div", { class: "bignum", text: rp(seharusnya) })]));
      if (!isNaN(t)) {
        var mx = Math.max(seharusnya, t, 1);
        var row = function (lab, v, cls) { var i = h("i", { class: cls }); i.style.width = (v / mx * 100) + "%"; return h("div", { class: "cmp-row" }, [h("span", { text: lab }), h("div", { class: "cmp-t" }, [i]), h("b", { text: rp(v) })]); };
        out.appendChild(h("div", { class: "cmp", role: "img", "aria-label": "Perbandingan: seharusnya " + rp(seharusnya) + ", diterima " + rp(t) }, [row("Seharusnya", seharusnya, "c-ok"), row("Diterima", t, t < seharusnya ? "c-bad" : "c-ok")]));
        var sel2 = seharusnya - t;
        if (sel2 > 0) out.appendChild(h("div", { class: "res bad" }, [h("h4", { text: "Selisih: " + rp(sel2) + " lebih kecil dari yang seharusnya" }), h("div", { text: "Cek dulu penyebab lain yang wajar: klaster yang berbeda, jumlah bulan yang dicairkan, atau pencairan tahap kedua yang belum masuk. Jika tidak ada penjelasan, lakukan Cek Hak dan kumpulkan bukti." })]));
        else if (sel2 < 0) out.appendChild(h("div", { class: "res warn" }, [h("h4", { text: "Dana yang kamu terima lebih besar dari hitungan" }), h("div", { text: "Kemungkinan klaster atau jumlah bulannya berbeda dari yang kamu pilih. Cek di SK penetapan atau akun KIP Kuliah-mu." })]));
        else out.appendChild(h("div", { class: "res ok" }, [h("h4", { text: "Sesuai hitungan" }), h("div", { text: "Nominal yang kamu terima sama dengan hitungan klaster yang dipilih." })]));
      }
      if (pg > 0) out.appendChild(h("div", { class: "res warn" }, [h("h4", { text: "Pungutan yang sudah kamu bayar: " + rp(pg) }), h("div", { text: "Untuk biaya operasional pendidikan, penerima berhak meminta pengembalian dari perguruan tinggi (SE LLDIKTI IV poin 5). Simpan bukti pembayaran dan permintaanmu." })]));
      out.appendChild(h("p", { class: "small muted", text: "Besaran klaster diambil dari kajian KPK 2025 dan FAQ resmi. Klaster tiap kampus ditetapkan berdasarkan indeks harga wilayah, jadi pastikan klastermu di SK penetapan. Hitungan ini bukan keputusan resmi." }));
    }
    [sel, bulan, terima, pungut].forEach(function (e) { e.addEventListener("input", calc); });
    calc();
  }

  /* ---------- 4. Berkas bukti ---------- */
  var images = [];
  function prefillBukti(items) {
    var text = "Hal yang terjadi (isi fakta, tanggal, dan nominal):\n" + items.map(function (q, i) { return (i + 1) + ". " + q.q.replace(/\?$/, "") + "\n   Tanggal:\n   Nominal:\n   Pihak yang meminta (jabatan):\n   Bentuk permintaan (lisan/tulisan/transfer):"; }).join("\n");
    var k = $("#b-kron");
    if (k) { if (!k.value.trim()) { k.value = text; saveDraft(); } return; }
    // halaman bukti belum terbuka: simpan sebentar, dipakai saat halaman itu dimuat
    store("kipaman.draf.pending", text);
  }
  function draftFields() { return ["b-tgl", "b-pihak", "b-nominal", "b-kampus", "b-kron", "b-harap"]; }
  function saveDraft() { var o = {}; draftFields().forEach(function (id) { o[id] = $("#" + id).value; }); store("kipaman.draf", o); }
  function initBukti() {
    if (!$("#b-kron")) return;
    var d = store("kipaman.draf");
    if (d) draftFields().forEach(function (id) { if (d[id] != null) $("#" + id).value = d[id]; });
    var pending = store("kipaman.draf.pending");
    if (pending) { if (!$("#b-kron").value.trim()) { $("#b-kron").value = pending; saveDraft(); } store("kipaman.draf.pending", null); }
    draftFields().forEach(function (id) { $("#" + id).addEventListener("input", saveDraft); });
    $("#b-hapus").addEventListener("click", function () {
      if (!confirm("Hapus draf dan semua lampiran dari perangkat ini?")) return;
      draftFields().forEach(function (id) { $("#" + id).value = ""; }); images = []; store("kipaman.draf", null); renderThumbs(); toast("Draf dihapus");
    });
    $("#b-file").addEventListener("change", function (ev) {
      var files = Array.prototype.slice.call(ev.target.files).slice(0, 8 - images.length);
      files.forEach(function (f) {
        if (!/^image\//.test(f.type)) { toast("Hanya gambar yang didukung"); return; }
        var fr = new FileReader();
        fr.onload = function () {
          var img = new Image();
          img.onload = function () {
            var max = 1280, s = Math.min(1, max / Math.max(img.width, img.height));
            var c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            var url = c.toDataURL("image/jpeg", 0.72);
            images.push({ url: url, cap: "", bytes: Math.round(url.length * 0.75), name: f.name });
            renderThumbs();
          };
          img.src = fr.result;
        };
        fr.readAsDataURL(f);
      });
      ev.target.value = "";
    });
    $("#b-buat").addEventListener("click", buildPrint);
    $("#b-cetak").addEventListener("click", function () { buildPrint(true); });
    renderThumbs();
  }
  function renderThumbs() {
    var t = $("#b-thumbs"); t.textContent = "";
    images.forEach(function (im, i) {
      var cap = h("input", { type: "text", placeholder: "Keterangan (mis. chat 12 Okt)", "aria-label": "Keterangan lampiran " + (i + 1), value: im.cap });
      cap.addEventListener("input", function () { im.cap = cap.value; });
      var fig = h("figure", { style: "width:150px" }, [h("img", { src: im.url, alt: "Lampiran " + (i + 1), style: "width:150px;height:100px;object-fit:cover;border-radius:8px;border:1px solid var(--line)" }), cap, h("button", { type: "button", class: "btn sm ghost", text: "Hapus", onclick: function () { images.splice(i, 1); renderThumbs(); } })]);
      t.appendChild(fig);
    });
    var total = images.reduce(function (a, b) { return a + b.bytes; }, 0);
    $("#b-size").textContent = images.length ? images.length + " lampiran, sekitar " + (total / 1048576).toFixed(2) + " MB setelah dikompres (batas form LLDIKTI IV: 10 MB per file PDF)." : "Belum ada lampiran. Tangkapan layar chat, bukti transfer, atau foto surat bisa dilampirkan (maks. 8).";
  }
  function buildPrint(doPrint) {
    var root = $("#print-root"); root.textContent = "";
    var v = function (id) { return $("#" + id).value.trim(); };
    if (!v("b-kron")) { toast("Isi kronologi dulu"); $("#b-kron").focus(); return; }
    root.appendChild(h("h1", { text: "Berkas Bukti Pengaduan Penerima KIP Kuliah" }));
    root.appendChild(h("div", { text: "Dibuat dengan alat bantu KIP Aman pada " + new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) + ". Bukan dokumen resmi pemerintah atau kampus." }));
    var rows = [["Tanggal kejadian", v("b-tgl") || "-"], ["Perguruan tinggi", v("b-kampus") || "-"], ["Pihak yang terlibat (jabatan)", v("b-pihak") || "-"], ["Nominal terkait", v("b-nominal") || "-"]];
    var tb = h("table"); rows.forEach(function (r) { tb.appendChild(h("tr", {}, [h("th", { text: r[0], style: "width:32%" }), h("td", { text: r[1] })])); }); root.appendChild(tb);
    root.appendChild(h("h2", { text: "Kronologi" })); root.appendChild(h("div", { text: v("b-kron"), style: "white-space:pre-wrap" }));
    root.appendChild(h("h2", { text: "Harapan penyelesaian" })); root.appendChild(h("div", { text: v("b-harap") || "Pengembalian dana yang dipungut dan penghentian pungutan." }));
    if (images.length) {
      root.appendChild(h("h2", { text: "Lampiran" }));
      images.forEach(function (im, i) { root.appendChild(h("figure", {}, [h("img", { src: im.url, alt: "Lampiran " + (i + 1) }), h("figcaption", { text: "Lampiran " + (i + 1) + (im.cap ? ": " + im.cap : "") })])); });
    }
    root.appendChild(h("h2", { text: "Pernyataan" }));
    root.appendChild(h("div", { text: "Informasi di atas saya sampaikan berdasarkan pengalaman dan bukti yang saya miliki.\n\nNama: ....................................   Tanda tangan: ..............................", style: "white-space:pre-wrap" }));
    $("#b-prev").textContent = "";
    $("#b-prev").appendChild(h("div", { class: "res ok" }, [h("h4", { text: "Berkas siap" }), h("div", { text: "Tekan 'Cetak / Simpan PDF', lalu pilih 'Simpan sebagai PDF' sebagai printer. Periksa ukuran file sebelum mengunggah (maks. 10 MB di form LLDIKTI IV)." })]));
    markStep("bukti");
    if (doPrint === true) setTimeout(function () { window.print(); }, 150);
    else toast("Berkas dibuat");
  }

  /* ---------- 5. Jalur lapor ---------- */
  function renderKanal(k) {
    var c = h("div", { class: "item" }, [h("div", { class: "row sp" }, [h("strong", { text: k.nama }), badge(k.level)])]);
    var ul = h("ul", { class: "clean" });
    k.items.forEach(function (it) {
      ul.appendChild(h("li", {}, [h("span", { text: it.l + ": " }), h("a", { href: it.href, target: "_blank", rel: "noopener", text: it.v }), h("div", { class: "ref", text: it.src })]));
    });
    c.appendChild(ul);
    c.appendChild(h("div", { class: "small", text: "Kelebihan: " + k.plus }));
    c.appendChild(h("div", { class: "small", text: "Perlu diperhatikan: " + k.minus }));
    return c;
  }
  function initJalur() {
    var out = $("#j-out"); if (!out) return;
    function pick(name) { var r = $("input[name=" + name + "]:checked"); return r ? r.value : null; }
    function calc() {
      var a = pick("j-tujuan"), b = pick("j-anon"), c = pick("j-sudah");
      out.textContent = "";
      if (!a || !b || !c) { out.appendChild(h("p", { class: "muted", text: "Jawab tiga pertanyaan di atas untuk melihat urutan jalur yang disarankan." })); return; }
      var steps = [];
      if (c === "belum") steps.push(["Langkah 1: tolak dan minta dasar tertulis ke kampus", "Gunakan templat Surat Keberatan. Surat edaran menyatakan kamu berhak menolak pungutan di luar poin 4 dan meminta pengembalian. Simpan balasan kampus."]);
      if (a === "uang") steps.push(["LLDIKTI Wilayah IV (jalur utama)", "Hubungi Humas/Tim Pembiayaan via WhatsApp dan isi formulir khusus KIP atau tiket. Sertakan satu PDF bukti (gunakan Penyusun Berkas Bukti). Catat nomor tiket di Pelacak."]);
      if (a === "pidana") steps.push(["KPK dan LLDIKTI IV", "Untuk dugaan suap, jual-beli kuota, atau pungutan terorganisasi, laporkan juga ke KPK (198 atau kws.kpk.go.id, cek ulang kanalnya). Laporkan ke LLDIKTI IV agar penanganan administratif berjalan."]);
      if (a === "tekanan") steps.push(["LLDIKTI Wilayah IV dan Ombudsman", "Catat tiap bentuk tekanan (tanggal, pihak, kalimat). Surat edaran menyebut tekanan dalam bentuk apa pun bisa dilaporkan. Ombudsman dapat menerima pengaduan maladministrasi."]);
      if (b === "ya") steps.push(["Soal kerahasiaan identitas", "Tiga kanal LLDIKTI IV meminta atau menyediakan kolom identitas, dan tidak ada yang menyatakan anonimitas penuh secara tertulis. Surat edaran menyatakan identitas pelapor dijaga. LAPOR! menyediakan opsi anonim dan rahasia (sumber sekunder, cek langsung) dan Ombudsman perwakilan daerah menyatakan identitas dapat dirahasiakan. Tulis di laporanmu: 'mohon identitas saya dirahasiakan'. Pertimbangkan melapor bersama teman atau lewat organisasi mahasiswa."]);
      if (c === "sudah") steps.unshift(["Eskalasi karena belum ada tanggapan", "Pakai templat Eskalasi, sebut nomor tiket dan tanggal laporan awal. Tidak ada batas waktu tanggapan resmi yang tertulis di kanal LLDIKTI IV. Kami menyarankan menunggu sekitar 14 hari sebagai patokan sendiri, lalu tanyakan. Jika tetap tidak ada kabar, ajukan ke Ombudsman (137 atau formulir online)."]);
      else steps.push(["Jika setelah sekitar 14 hari belum ada kabar", "Patokan 14 hari adalah saran kami, bukan batas resmi. Tanyakan status, lalu eskalasi ke Ombudsman."]);
      var ol = h("ol");
      steps.forEach(function (s) { ol.appendChild(h("li", {}, [h("strong", { text: s[0] }), h("div", { text: s[1], class: "small" })])); });
      out.appendChild(h("div", { class: "res ok" }, [h("h4", { text: "Urutan yang kami sarankan" }), ol]));
    }
    $$("input[name^=j-]").forEach(function (i) { i.addEventListener("change", calc); });
    calc();
    var list = $("#kanal-list");
    ["lldikti4", "ombudsman", "kpk", "lapor", "helpdesk"].forEach(function (id) { list.appendChild(renderKanal(D.kanal[id])); });
  }

  /* ---------- 6. Templat ---------- */
  function initTemplat() {
    if (!$("#t-nama")) return;
    var f = { nama: $("#t-nama"), npm: $("#t-npm"), kampus: $("#t-kampus"), ringkas: $("#t-ringkas"), tiket: $("#t-tiket"), tgl: $("#t-tgl") };
    var out = $("#t-out");
    function val(k, ph) { return f[k].value.trim() || ph; }
    function tpls() {
      var n = val("nama", "[nama]"), npm = val("npm", "[NPM]"), kam = val("kampus", "[nama perguruan tinggi]"), r = val("ringkas", "[ringkasan singkat: apa yang diminta, kapan, berapa]"), tk = val("tiket", "[nomor tiket]"), tg = val("tgl", "[tanggal laporan awal]");
      return [
        { t: "Pesan WhatsApp ke LLDIKTI Wilayah IV", b: "Selamat siang. Saya " + n + " (NPM " + npm + "), penerima KIP Kuliah di " + kam + ".\n\nSaya ingin melaporkan: " + r + ".\n\nSaya memiliki bukti berupa tangkapan layar/dokumen. Mohon identitas saya dirahasiakan sesuai surat edaran LLDIKTI IV No. 14257/LL4/BP/2026. Mohon arahan langkah berikutnya dan nomor tiket pelacakan.\n\nTerima kasih." },
        { t: "Surat keberatan ke perguruan tinggi", b: "Kepada Yth. Pimpinan " + kam + "\n\nPerihal: Keberatan atas pungutan terhadap penerima KIP Kuliah\n\nSaya " + n + " (NPM " + npm + ") penerima KIP Kuliah. Saya menyampaikan keberatan atas hal berikut: " + r + ".\n\nBerdasarkan Surat Edaran LLDIKTI Wilayah IV No. 14257/LL4/BP/2026 poin 3 dan 5, penerima berhak menerima biaya hidup secara utuh tanpa pemotongan, serta berhak menolak pungutan di luar komponen yang dikecualikan dan meminta pengembalian jika telah dipungut. Permendiktisaintek No. 2 Tahun 2026 Pasal 25 juga mewajibkan perguruan tinggi memastikan tidak ada pungutan biaya pendidikan dan pemotongan biaya hidup.\n\nMohon penjelasan dasar aturan tertulis atas permintaan tersebut dan, bila sudah terlanjur dipungut, pengembalian dana. Mohon tanggapan tertulis.\n\nHormat saya,\n" + n },
        { t: "Pesan eskalasi (belum ada tanggapan)", b: "Selamat siang. Saya " + n + " (NPM " + npm + "). Pada " + tg + " saya melaporkan dugaan pungutan terhadap penerima KIP Kuliah di " + kam + ", dengan nomor tiket " + tk + ".\n\nHingga kini saya belum menerima kabar tindak lanjut. Mohon informasi status laporan dan perkiraan waktu penanganannya. Jika belum dapat diproses, mohon dijelaskan alasan dan langkah yang bisa saya tempuh.\n\nTerima kasih." }
      ];
    }
    function render() {
      out.textContent = "";
      tpls().forEach(function (t) {
        out.appendChild(h("div", { class: "item" }, [h("div", { class: "row sp" }, [h("strong", { text: t.t }), h("button", { class: "btn sm", type: "button", text: "Salin", onclick: function () { copy(t.b); markStep("lapor"); } })]), h("pre", { class: "tpl", text: t.b })]));
      });
    }
    Object.keys(f).forEach(function (k) { f[k].addEventListener("input", render); });
    render();
  }

  /* ---------- 7. Pelacak ---------- */
  function initPelacak() {
    var list = $("#p-list"); if (!list) return;
    var KEY = "kipaman.pelacak";
    function load() { return store(KEY) || []; }
    function render() {
      list.textContent = "";
      var items = load();
      if (!items.length) { list.appendChild(h("p", { class: "muted", text: "Belum ada catatan. Tersimpan hanya di perangkat ini." })); return; }
      items.forEach(function (it, i) {
        var days = Math.floor((Date.now() - new Date(it.tgl).getTime()) / 86400000);
        var late = days >= 14 && it.status !== "Selesai";
        list.appendChild(h("div", { class: "item" }, [
          h("div", { class: "row sp" }, [h("strong", { text: it.kanal + (it.tiket ? " • " + it.tiket : "") }), h("span", { class: "badge " + (it.status === "Selesai" ? "b-pri" : late ? "b-unv" : "b-sek"), text: it.status })]),
          h("div", { class: "small muted", text: "Dilapor " + it.tgl + " (" + (isNaN(days) ? "?" : days) + " hari lalu)" + (it.cat ? " • " + it.cat : "") }),
          late ? h("div", { class: "res warn small" }, [h("div", { text: "Sudah 14 hari lebih. Ini patokan saran kami, bukan batas resmi. Pertimbangkan menanyakan status atau eskalasi." })]) : null,
          h("div", { class: "row" }, [
            h("button", { class: "btn sm", type: "button", text: "Tandai selesai", onclick: function () { var a = load(); a[i].status = "Selesai"; store(KEY, a); render(); } }),
            h("button", { class: "btn sm ghost", type: "button", text: "Hapus", onclick: function () { var a = load(); a.splice(i, 1); store(KEY, a); render(); } })
          ])
        ]));
      });
    }
    $("#p-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var a = load();
      a.push({ kanal: $("#p-kanal").value, tiket: $("#p-tiket").value.trim(), tgl: $("#p-tgl").value || new Date().toISOString().slice(0, 10), status: "Menunggu", cat: $("#p-cat").value.trim() });
      store(KEY, a); $("#p-tiket").value = ""; $("#p-cat").value = ""; render(); toast("Tersimpan di perangkat ini"); markStep("lapor");
    });
    $("#p-tgl").value = new Date().toISOString().slice(0, 10);
    render();
  }

  /* ---------- 8. Pakta, Data, Hukum ---------- */
  function initStatis() {
    var p = $("#pakta-list");
    if (p) D.pakta.forEach(function (t, i) { p.appendChild(h("li", { class: "item" }, [h("strong", { text: (i + 1) + ". " }), t])); });
    var bars = $("#bars");
    if (bars) {
      var max = Math.max.apply(null, D.laporan2025.map(function (x) { return x.v; }));
      D.laporan2025.forEach(function (x) {
        var i = h("i"); i.style.width = (x.v / max * 100) + "%";
        bars.appendChild(h("div", { class: "bar" }, [h("span", { text: x.k }), h("div", { class: "t" }, [i]), h("b", { text: x.v + "%" })]));
      });
    }
    var f = $("#fakta");
    if (f) D.fakta.forEach(function (x) {
      f.appendChild(h("div", { class: "card" }, [h("div", { class: "bignum", text: x.n }), h("div", { text: x.t }), h("div", { class: "row small" }, [badge(x.lv), h("a", { href: x.href, target: "_blank", rel: "noopener", text: x.src })])]));
    });
    var hk = $("#hukum-list");
    if (hk) D.hukum.forEach(function (x) {
      var d = h("details", {}, [h("summary", { text: x.t })]);
      d.appendChild(h("div", { class: "row small" }, [badge(x.lv), h("span", { class: "muted", text: x.meta })]));
      var ul = h("ul", { class: "clean" }); x.pts.forEach(function (t) { ul.appendChild(h("li", { text: t })); }); d.appendChild(ul);
      if (x.gap) d.appendChild(h("div", { class: "res warn small" }, [h("div", { text: "Catatan: " + x.gap })]));
      d.appendChild(h("p", { class: "small" }, [h("a", { href: x.href, target: "_blank", rel: "noopener", text: "Buka sumber" })]));
      hk.appendChild(d);
    });
    $$(".ver").forEach(function (e) { e.textContent = D.verified; });
  }

  /* ---------- 9. Mode sosialisasi ---------- */
  function initSos() {
    var box = $("#sos-box"); if (!box) return;
    var KEY = "kipaman.sos", sum = $("#sos-sum"), mode = "pra", kode = "";
    function all() { return store(KEY) || []; }
    function renderSum() {
      sum.textContent = "";
      var a = all(), g = function (m) { return a.filter(function (x) { return x.mode === m; }); };
      var avg = function (l) { return l.length ? (l.reduce(function (s, x) { return s + x.skor; }, 0) / l.length) : null; };
      var pa = avg(g("pra")), po = avg(g("pasca"));
      sum.appendChild(h("table", {}, [
        h("tr", {}, [h("th", { text: "" }), h("th", { text: "Jumlah peserta" }), h("th", { text: "Rata-rata skor (0-" + D.tes.length + ")" })]),
        h("tr", {}, [h("td", { text: "Pra-tes" }), h("td", { text: String(g("pra").length) }), h("td", { text: pa == null ? "-" : pa.toFixed(2) })]),
        h("tr", {}, [h("td", { text: "Pasca-tes" }), h("td", { text: String(g("pasca").length) }), h("td", { text: po == null ? "-" : po.toFixed(2) })])
      ]));
      if (pa != null && po != null) sum.appendChild(h("p", { class: "small", text: "Selisih rata-rata: " + (po - pa >= 0 ? "+" : "") + (po - pa).toFixed(2) + " poin. Perhatikan jumlah pesertanya (n kecil = kesimpulan lemah) dan jangan menyebutnya sebagai bukti dampak jangka panjang." }));
    }
    function start() {
      box.textContent = "";
      var res = [];
      var f = h("form");
      D.tes.forEach(function (q, qi) {
        var fs = h("fieldset", { style: "margin-bottom:14px" }, [h("legend", { text: (qi + 1) + ". " + q.q })]);
        var ch = h("div", { class: "choices" });
        q.o.forEach(function (o, oi) { ch.appendChild(h("label", { class: "choice" }, [h("input", { type: "radio", name: "s" + qi, value: String(oi) }), h("span", { text: o })])); });
        fs.appendChild(ch); f.appendChild(fs);
      });
      f.appendChild(h("button", { class: "btn primary", type: "submit", text: "Kirim jawaban" }));
      f.addEventListener("submit", function (e) {
        e.preventDefault(); var skor = 0, answered = 0;
        D.tes.forEach(function (q, qi) { var r = $("input[name=s" + qi + "]:checked", f); if (r) { answered++; if (parseInt(r.value, 10) === q.a) skor++; } });
        if (answered < D.tes.length) { toast("Jawab semua pertanyaan"); return; }
        var a = all(); a.push({ mode: mode, kode: kode, skor: skor, waktu: new Date().toISOString() }); store(KEY, a);
        box.textContent = ""; box.appendChild(h("div", { class: "res ok" }, [h("h4", { text: "Terima kasih" }), h("div", { text: "Jawabanmu tercatat di perangkat ini. Skor: " + skor + "/" + D.tes.length + "." }), h("button", { class: "btn", type: "button", text: "Peserta berikutnya", onclick: setup })]));
        renderSum();
      });
      box.appendChild(f);
    }
    function setup() {
      box.textContent = "";
      var sel = h("select", { id: "sos-mode" }, [h("option", { value: "pra", text: "Pra-tes (sebelum sosialisasi)" }), h("option", { value: "pasca", text: "Pasca-tes (setelah sosialisasi)" })]);
      sel.value = mode;
      var kd = h("input", { type: "text", id: "sos-kode", placeholder: "Kode peserta, mis. A07 (bukan nama)", maxlength: "10", value: kode });
      box.appendChild(h("label", { for: "sos-mode", text: "Jenis tes" })); box.appendChild(sel);
      box.appendChild(h("label", { for: "sos-kode", text: "Kode peserta (agar pra dan pasca bisa dipasangkan tanpa nama)" })); box.appendChild(kd);
      box.appendChild(h("div", { class: "row", style: "margin-top:12px" }, [h("button", { class: "btn primary", type: "button", text: "Mulai tes", onclick: function () { mode = sel.value; kode = kd.value.trim(); start(); } })]));
    }
    $("#sos-csv").addEventListener("click", function () {
      var a = all(); if (!a.length) { toast("Belum ada data"); return; }
      var csv = "mode,kode,skor,waktu\n" + a.map(function (x) { return [x.mode, x.kode, x.skor, x.waktu].join(","); }).join("\n");
      var u = URL.createObjectURL(new Blob([csv], { type: "text/csv" })), l = h("a", { href: u, download: "hasil-tes-kip-aman.csv" }); document.body.appendChild(l); l.click(); l.remove(); URL.revokeObjectURL(u);
    });
    $("#sos-reset").addEventListener("click", function () { if (confirm("Hapus semua hasil tes di perangkat ini?")) { store(KEY, null); renderSum(); toast("Dihapus"); } });
    setup(); renderSum();
  }

  /* ---------- Alur interaktif ---------- */
  function initAlur() {
    var root = $("#alur-flow"); if (!root) return;
    var A = D.alur, rail = $("#alur-rail"), path = [];   // path: [{id, ans}]
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function cur() { return A.nodes[path.length ? nextId() : A.start]; }
    function nextId() {
      var last = path[path.length - 1], n = A.nodes[last.id];
      return n.type === "q" ? (last.ans === "ya" ? n.yes : n.no) : n.next;
    }
    function phaseNow() { var c = cur(); return c ? c.phase : 0; }

    function renderRail() {
      rail.textContent = "";
      var p = phaseNow();
      A.phases.forEach(function (name, i) {
        var cls = "chip" + (i < p ? " done" : i === p ? " now" : "");
        rail.appendChild(h("li", { class: cls, "aria-current": i === p ? "step" : null }, [h("span", { class: "n", text: i < p ? "✓" : String(i + 1) }), h("span", { text: name })]));
      });
    }
    function laneChip(n) { return h("span", { class: "lane " + n.lane, text: A.lanes[n.lane] }); }
    function toolBtn(n) {
      return n.tool ? h("a", { class: "btn sm", href: n.tool.href, text: n.tool.label + " →" }) : null;
    }
    function render(focusNew) {
      root.textContent = "";
      // simpul yang sudah dilewati
      path.forEach(function (st, i) {
        var n = A.nodes[st.id];
        var d = h("details", { class: "node done" }, [
          h("summary", {}, [h("span", { class: "dot " + n.lane, text: String(i + 1) }), h("span", { class: "tt", text: n.title }),
            n.type === "q" ? h("span", { class: "ans " + (st.ans === "ya" ? "y" : "t"), text: st.ans === "ya" ? n.yesLabel : n.noLabel }) : null])
        ]);
        var body = h("div", { class: "nb" }, [laneChip(n)]);
        if (n.body) body.appendChild(h("p", { text: n.body }));
        if (n.ref) body.appendChild(h("div", { class: "ref", text: "Dasar: " + n.ref }));
        var row = h("div", { class: "row" }, [toolBtn(n)]);
        if (n.type === "q") row.appendChild(h("button", { class: "btn sm ghost", type: "button", text: "Ubah jawaban", onclick: function () { path = path.slice(0, i); render(true); } }));
        body.appendChild(row); d.appendChild(body); root.appendChild(d);
      });
      // simpul sekarang
      var n = cur(), idx = path.length;
      var card = h("div", { class: "node now " + (n.type === "end" ? "end " + (n.tone || "ok") : "") + (reduce ? "" : " enter"), tabindex: "-1", id: "alur-now" });
      card.appendChild(h("span", { class: "dot " + n.lane + " pulse", text: n.type === "end" ? "★" : String(idx + 1) }));
      card.appendChild(h("div", { class: "row sp" }, [laneChip(n), h("span", { class: "muted small", text: n.type === "q" ? "Pertanyaan" : n.type === "end" ? "Hasil" : "Langkah" })]));
      card.appendChild(h("h3", { text: n.title }));
      if (n.body) card.appendChild(h("p", { text: n.body }));
      if (n.ref) card.appendChild(h("div", { class: "ref", text: "Dasar: " + n.ref }));
      var acts = h("div", { class: "row", style: "margin-top:12px" });
      if (n.type === "q") {
        acts.appendChild(h("button", { class: "btn primary", type: "button", text: n.yesLabel, onclick: function () { path.push({ id: idOf(n), ans: "ya" }); render(true); } }));
        acts.appendChild(h("button", { class: "btn", type: "button", text: n.noLabel, onclick: function () { path.push({ id: idOf(n), ans: "tidak" }); render(true); } }));
      } else if (n.type === "step") {
        acts.appendChild(h("button", { class: "btn primary", type: "button", text: "Lanjut", onclick: function () { path.push({ id: idOf(n), ans: "ok" }); render(true); } }));
      }
      var tb = toolBtn(n); if (tb) acts.appendChild(tb);
      if (path.length) acts.appendChild(h("button", { class: "btn ghost sm", type: "button", text: "Kembali satu langkah", onclick: function () { path.pop(); render(true); } }));
      card.appendChild(acts);
      if (n.type === "end") card.appendChild(summary());
      root.appendChild(card);
      renderRail();
      if (focusNew && path.length) { card.focus({ preventScroll: true }); card.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }); }
    }
    function idOf(node) { for (var k in A.nodes) if (A.nodes[k] === node) return k; }
    function summary() {
      var steps = path.filter(function (s) { return A.nodes[s.id].type === "step" && A.nodes[s.id].lane === "kamu"; }).map(function (s) { return A.nodes[s.id]; });
      var box = h("div", { class: "plan" }, [h("h4", { text: "Rencana tindakanmu" })]);
      if (!steps.length) { box.appendChild(h("p", { class: "small muted", text: "Tidak ada langkah yang perlu dilakukan sekarang." })); }
      else {
        var ol = h("ol", { class: "checks" });
        steps.forEach(function (s, i) { ol.appendChild(h("li", {}, [h("label", {}, [h("input", { type: "checkbox" }), h("span", { text: s.title })])])); });
        box.appendChild(ol);
      }
      var text = "Rencana KIP Aman:\n" + steps.map(function (s, i) { return (i + 1) + ". " + s.title; }).join("\n") + "\nHasil: " + cur().title;
      box.appendChild(h("div", { class: "row" }, [
        h("button", { class: "btn sm", type: "button", text: "Salin rencana", onclick: function () { copy(text); } }),
        h("button", { class: "btn sm ghost", type: "button", text: "Mulai ulang", onclick: function () { path = []; render(true); $("#alur").scrollIntoView(); } })
      ]));
      return box;
    }
    render(false);
  }

  /* ---------- butir belum terverifikasi, survei, pengelola ---------- */
  function initMeta() {
    var bv = $("#belum-verif");
    if (bv) {
      var ul = h("ul", { class: "list" });
      D.belumVerifikasi.filter(function (x) { return x.tampil; }).forEach(function (x) {
        ul.appendChild(h("li", { class: "item" }, [h("div", { class: "row sp" }, [h("strong", { text: x.butir }), badge(x.status)]), h("div", { class: "small", text: x.catatan })]));
      });
      bv.appendChild(ul);
    }
    var sv = $("#survei-box");
    if (sv) {
      if (D.survei.url) sv.appendChild(h("a", { class: "btn primary", href: D.survei.url, target: "_blank", rel: "noopener", text: "Isi survei (Google Form)" }));
      else sv.appendChild(h("div", { class: "res warn" }, [h("h4", { text: "Tautan survei belum diisi" }), h("div", { text: "Pengelola: isi `survei.url` di js/data.js dengan tautan Google Form kelompok." })]));
      sv.appendChild(h("p", { class: "small muted", text: D.survei.catatan }));
    }
    var pg = $("#pengelola");
    if (pg) {
      var P = D.pengelola, ph = function (v, lab) { return v ? h("span", { text: v }) : h("span", { class: "badge b-unv", text: "[isi " + lab + "]" }); };
      pg.appendChild(h("p", {}, ["Dikelola oleh: ", ph(P.kelompok, "nama kelompok"), ", Penanggung jawab: ", ph(P.penanggungJawab, "nama penanggung jawab"), P.kontak ? ", " + P.kontak : ""]));
    }
    var yr = $("#thn"); if (yr) yr.textContent = D.pengelola.tahunMulai;
    var hs = $("#hero-stats");
    if (hs) [[String(KURSUS.modul.length), "modul kursus singkat"], [String(D.cek.length), "pertanyaan Cek Hak"], [String(KURSUS.menit), "menit sampai selesai"]].forEach(function (x) { hs.appendChild(h("div", { class: "stat" }, [h("b", { text: x[0] }), h("span", { text: x[1] })])); });
    var wz = $("#wizard");
    if (wz) D.wizard.forEach(function (w) {
      var b = h("button", { type: "button", class: "wz", onclick: function () {
        if (w.isi.length) { var a = {}; w.isi.forEach(function (id) { a[id] = "ya"; }); cekApi.prefill(a, "Jawaban pertama sudah diisi dari pilihanmu di beranda. Cek jawabannya, lalu lanjutkan."); }
        go(w.ke);
      } }, [h("span", { class: "wi", "aria-hidden": "true" }), h("span", {}, [h("b", { text: w.t }), h("small", { text: w.d })])]);
      b.firstChild.innerHTML = '<svg class="ic"><use href="#i-' + w.ikon + '"/></svg>';
      wz.appendChild(b);
    });
  }

  /* ---------- Mode demo: isi data fiktif ke ruang penyimpanan terpisah ---------- */
  function seedDemo() {
    if (!DEMO) return;
    var d = D.demo;
    if (!store("kipaman.draf")) { var o = {}; o["b-kampus"] = d.bukti.kampus; o["b-tgl"] = d.bukti.tgl; o["b-pihak"] = d.bukti.pihak; o["b-nominal"] = d.bukti.nominal; o["b-kron"] = d.bukti.kron; o["b-harap"] = d.bukti.harap; store("kipaman.draf", o); }
    if (!store("kipaman.pelacak")) store("kipaman.pelacak", d.pelacak.map(function (x) { return { kanal: x.kanal, tiket: x.tiket, tgl: new Date(Date.now() - x.daysAgo * 86400000).toISOString().slice(0, 10), status: x.status, cat: x.cat }; }));
    var bar = $("#demo-bar"); if (bar) bar.classList.remove("hidden");
  }
  function applyDemoUI() {
    if (!DEMO) return;
    var d = D.demo;
    var a = {}; for (var k in d.cek) a[k] = d.cek[k];
    cekApi.prefill(a, "Mode demo: jawaban contoh fiktif sudah terisi sampai pertanyaan ke-" + Object.keys(a).length + ".");
    var set = function (id, v) { var e = $("#" + id); if (e) { e.value = v; e.dispatchEvent(new Event("input")); } };
    set("k-klaster", d.hitung.klaster); set("k-bulan", d.hitung.bulan); set("k-terima", d.hitung.terima); set("k-pungut", d.hitung.pungut);
    set("t-nama", d.templat.nama); set("t-npm", d.templat.npm); set("t-kampus", d.templat.kampus); set("t-ringkas", d.templat.ringkas);
  }

  /* ---------- router hash dan tab ---------- */
  var TITLES = { "": "KIP Aman: kenali hak, kumpulkan bukti, lapor", kursus: "Kursus Singkat", cek: "Cek Hak", bukti: "Susun Bukti", lapor: "Lapor", pelajari: "Pelajari" };
  var SUBS = { kursus: [], cek: ["cek", "hitung"], lapor: ["jalur", "templat", "pelacak"], pelajari: ["alur", "data", "hukum", "pakta", "sosialisasi", "dampak"], bukti: [], "": [] };
  function parseHash() {
    var p = (location.hash || "").replace(/^#\/?/, "").split("/");
    var v = SUBS.hasOwnProperty(p[0]) ? p[0] : "";
    var sub = SUBS[v].indexOf(p[1]) >= 0 ? p[1] : SUBS[v][0];
    return { v: v, sub: sub };
  }
  var lastView = null;
  function route(focus) {
    var r = parseHash(), changed = r.v !== lastView; lastView = r.v;
    $$(".view").forEach(function (e) { e.hidden = e.getAttribute("data-view") !== r.v; });
    $$("[data-nav]").forEach(function (a) { if (a.getAttribute("data-nav") === r.v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (r.v && r.sub) {
      $$("#view-" + r.v + " [role=tab]").forEach(function (t) { var on = t.getAttribute("data-sub") === r.sub; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
      $$("#view-" + r.v + " [role=tabpanel]").forEach(function (p) { p.hidden = p.getAttribute("data-sub") !== r.sub; });
    }
    var t = TITLES[r.v]; document.title = r.v ? t + " - KIP Aman" : t;
    if (focus && changed) { window.scrollTo(0, 0); var hd = $("#view-" + (r.v || "home") + " h1"); if (hd) hd.focus({ preventScroll: true }); }
  }
  function initTabs() {
    $$("[role=tablist]").forEach(function (list) {
      list.addEventListener("keydown", function (e) {
        var tabs = $$("[role=tab]", list), i = tabs.indexOf(document.activeElement); if (i < 0) return;
        var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
        if (n == null) return; e.preventDefault(); n = (n + tabs.length) % tabs.length;
        tabs[n].focus(); tabs[n].click();
      });
    });
    $$("[role=tab]").forEach(function (t) { t.addEventListener("click", function () { location.hash = "#/" + t.getAttribute("data-view") + "/" + t.getAttribute("data-sub"); }); });
    // link ke halaman lama (mis. dari alur) dan tombol dengan data-go diarahkan ke bagian baru
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a[href]") : null, g = e.target.closest ? e.target.closest("[data-go]") : null;
      if (g) { e.preventDefault(); go(g.getAttribute("data-go")); return; }
      if (!a) return;
      var m = /^([a-z-]+)\.html$/.exec(a.getAttribute("href") || "");
      if (m && ROUTE_OF.hasOwnProperty(m[1])) { e.preventDefault(); go(m[1]); }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    toastEl = $("#toast");
    seedDemo();
    initAlur(); initCek(); initHitung(); initBukti(); initJalur(); initTemplat(); initPelacak(); initStatis(); initSos(); initMeta();
    initTabs(); renderSteppers();
    $$("[data-act=kartu]").forEach(function (b) { b.addEventListener("click", kartuHak); });
    $$("[data-act=bagikan]").forEach(function (b) { b.addEventListener("click", function () {
      copy(shareText());
    }); });
    $$("[data-act=hapus]").forEach(function (b) { b.addEventListener("click", clearAll); });
    $$("[data-act=demo]").forEach(function (b) { b.addEventListener("click", function () { location.href = (location.pathname.split("/").pop() || "index.html") + (DEMO ? "" : "?demo=1") + "#/" + (location.hash.replace(/^#\/?/, "")); }); });
    window.addEventListener("hashchange", function () { route(true); });
    route(false); applyDemoUI();
    if (DEMO) { var db = $("#demo-toggle"); if (db) db.textContent = "Keluar dari mode demo"; }
  });
})();
