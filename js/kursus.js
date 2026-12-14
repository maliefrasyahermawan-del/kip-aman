/* Mesin Kursus Singkat KIP Aman: daftar, tes awal, lima modul, tes akhir, umpan balik, sertifikat.
   Hanya layar daftar, tes, dan umpan balik yang mengirim data. Latihan di dalam modul tetap di perangkat. */
(function () {
  "use strict";
  var D = window.KIPKURSUS, KIP = window.KIP, C = window.KIPDB || {};
  var KEY = "kipaman.kursus", ANTRI = "kipaman.kursus.antrian";
  

  /* ---------- util ---------- */
  function h(tag, a, kids) {
    var e = document.createElement(tag);
    for (var k in (a || {})) {
      if (k === "text") e.textContent = a[k];
      else if (k === "html") e.innerHTML = a[k];
      else if (k.slice(0, 2) === "on") e[k] = a[k];
      else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k] === true ? "" : a[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function uuid() {
    try { if (crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16);
    });
  }
  function load(k, def) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s); }

  /* ---------- status ---------- */
  var S = load(KEY, null);
  function segar() {
    return { sesi: uuid(), mulai: new Date().toISOString(), daftar: null, pre: null, post: null, umpan: null,
             modul: {}, latihan: { benar: 0, total: 0 }, pos: { tahap: "pre", m: 0, l: 0 } };
  }
  if (!S || !S.sesi) S = segar();
  function simpan() { save(KEY, S); }

  /* ---------- kirim ke database ---------- */
  function aktif() { return !!(C.url && C.key); }
  function kirim(tabel, body) {
    if (!aktif()) return Promise.resolve(false);
    return fetch(C.url.replace(/\/$/, "") + "/rest/v1/" + tabel, {
      method: "POST",
      headers: { apikey: C.key, Authorization: "Bearer " + C.key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(body)
    }).then(function (r) { if (!r.ok) throw new Error(r.status); return true; });
  }
  /* Gagal kirim tidak boleh menghentikan belajar: simpan, coba lagi nanti. */
  function kirimAman(tabel, body) {
    if (S.daftar && S.daftar.uji) return Promise.resolve(false); /* identitas uji tidak dikirim */
    return kirim(tabel, body).then(function (ok) { if (ok) flush(); return ok; }).catch(function () {
      var q = load(ANTRI, []); q.push({ tabel: tabel, body: body }); save(ANTRI, q); return false;
    });
  }
  function flush() {
    var q = load(ANTRI, []); if (!q.length || !aktif()) return;
    save(ANTRI, []);
    q.forEach(function (it) { kirim(it.tabel, it.body).catch(function () { var r = load(ANTRI, []); r.push(it); save(ANTRI, r); }); });
  }

  /* ---------- kerangka ---------- */
  var root;
  function ikon(id) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "ic"); s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#i-" + id); s.appendChild(u); return s;
  }
  var NAMA = { pre: "Tes awal", post: "Tes akhir", umpan: "Umpan balik", selesai: "Selesai" };
  function daftarLangkah() {
    var l = [{ k: "pre", n: NAMA.pre }];
    D.modul.forEach(function (m, i) { l.push({ k: "modul", m: i, n: m.judul }); });
    l.push({ k: "post", n: NAMA.post }, { k: "umpan", n: NAMA.umpan }, { k: "selesai", n: NAMA.selesai });
    return l;
  }
  function langkahKe() {
    var L = daftarLangkah(), t = S.pos.tahap;
    for (var i = 0; i < L.length; i++) if (L[i].k === t && (t !== "modul" || L[i].m === S.pos.m)) return i;
    return 0;
  }
  function bar() {
    var L = daftarLangkah(), cur = langkahKe(), pct = Math.round((cur + 1) / L.length * 100);
    var ol = h("ol", { class: "ks-steps", "aria-label": "Urutan kursus" });
    L.forEach(function (x, i) {
      var c = h("span", { class: "ks-sn", "aria-hidden": "true" });
      if (i < cur) c.innerHTML = '<svg class="ic"><use href="#i-check"/></svg>'; else c.textContent = String(i + 1);
      var li = h("li", { class: i < cur ? "done" : i === cur ? "on" : "", "aria-current": i === cur ? "step" : null }, [c, h("span", { class: "ks-sl", text: x.n })]);
      ol.appendChild(li);
    });
    return h("div", { class: "ks-bar" }, [
      h("div", { class: "ks-barhead" }, [
        h("span", { class: "small muted", text: "Langkah " + (cur + 1) + " dari " + L.length }),
        h("strong", { text: L[cur].n })
      ]),
      ol,
      h("div", { class: "ks-track", role: "progressbar", "aria-valuenow": pct, "aria-valuemin": "0", "aria-valuemax": "100", "aria-label": "Kemajuan kursus" }, [h("i", { style: "width:" + pct + "%" })])
    ]);
  }

  function render() {
    if (!root) return;
    root.textContent = "";
    root.appendChild(bar());
    var box = h("div", { class: "ks-stage" });
    root.appendChild(box);
    ({ pre: vTes, modul: vModul, post: vTes, umpan: vUmpan, selesai: vSelesai }[S.pos.tahap] || vTes)(box);
    var hd = box.querySelector("h2, h3"); if (hd) { hd.tabIndex = -1; hd.focus({ preventScroll: true }); }
    simpan();
  }
  function ke(tahap, m, l) { S.pos = { tahap: tahap, m: m || 0, l: l || 0 }; render(); window.scrollTo({ top: root.offsetTop - 70, behavior: "smooth" }); }

  /* ---------- gerbang masuk: layar pertama sebelum situs terbuka ---------- */
  function masuk() {
    document.documentElement.classList.remove("gerbang-on");
    var w = document.querySelector(".top .wrap"), lama = document.getElementById("ks-akun");
    if (lama) lama.remove();
    if (w && S.daftar) {
      w.appendChild(h("button", { id: "ks-akun", class: "btn sm ks-akun", type: "button", title: "Keluar dan ganti identitas",
        text: (S.daftar.uji ? "Uji: " : "") + S.daftar.nama.split(" ")[0] + " (keluar)", onclick: function () {
          if (confirm("Keluar? Progres kursus di perangkat ini dikosongkan. Data yang sudah terkirim tetap tersimpan.")) keluar(true);
        } }));
    }
  }
  function keluar() {
    S = segar(); simpan();
    var a = document.getElementById("ks-akun"); if (a) a.remove();
    document.documentElement.classList.add("gerbang-on");
    gerbang(); render(); location.hash = "#/"; window.scrollTo(0, 0);
  }
  function selesaiDaftar() {
    simpan();
    var tutup = function () { masuk(); render(); location.hash = "#/"; window.scrollTo(0, 0); };
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return tutup();
    var NS = "http://www.w3.org/2000/svg", ov = h("div", { class: "mt", role: "status" });
    var inner = h("div", { class: "mt-in" });
    ["", "r2", "r3"].forEach(function (c) { inner.appendChild(h("span", { class: "mt-ring " + c })); });
    for (var i = 0; i < 10; i++) {
      var a = i / 10 * Math.PI * 2, d = 120 + (i % 3) * 30;
      inner.appendChild(h("span", { class: "mt-dot", style: "--dx:" + Math.round(Math.cos(a) * d) + "px;--dy:" + Math.round(Math.sin(a) * d) + "px" }));
    }
    var svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "mt-shield"); svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
    [["mt-sh", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"], ["mt-ck", "M8.5 12.5l2.5 2.5 4.5-5"]].forEach(function (x) {
      var p = document.createElementNS(NS, "path"); p.setAttribute("class", x[0]); p.setAttribute("d", x[1]); svg.appendChild(p);
    });
    inner.appendChild(svg);
    inner.appendChild(h("h2", { text: "Selamat datang, " + S.daftar.nama.split(" ")[0] }));
    inner.appendChild(h("p", { text: "Kursus dimulai dari langkah 1." }));
    ov.appendChild(inner); document.body.appendChild(ov);
    setTimeout(tutup, 1700);
    setTimeout(function () { ov.classList.add("out"); }, 1850);
    setTimeout(function () { ov.remove(); }, 2600);
  }

  function visual() {
    var ns = "http://www.w3.org/2000/svg", w = document.createElement("div");
    w.className = "gb-vis"; w.setAttribute("role", "img");
    w.setAttribute("aria-label", "Gambar alur: dana dari negara mengalir ke rekening mahasiswa, sementara pungutan yang tidak sah ditahan.");
    w.innerHTML = '<svg viewBox="0 0 420 190" aria-hidden="true">'
      + '<rect class="gv-box" x="8" y="62" width="104" height="66" rx="14"/><text class="gv-t" x="60" y="92" text-anchor="middle">Dana</text><text class="gv-s" x="60" y="110" text-anchor="middle">KIP Kuliah</text>'
      + '<rect class="gv-box on" x="308" y="62" width="104" height="66" rx="14"/><text class="gv-t" x="360" y="92" text-anchor="middle">Rekeningmu</text><text class="gv-s" x="360" y="110" text-anchor="middle">utuh</text>'
      + '<path class="gv-line" d="M112 95 H308"/>'
      + '<circle class="gv-coin c1" cx="112" cy="95" r="9"/><circle class="gv-coin c2" cx="112" cy="95" r="9"/><circle class="gv-coin c3" cx="112" cy="95" r="9"/>'
      + '<path class="gv-stop" d="M210 95 V152"/><rect class="gv-box warn" x="150" y="152" width="120" height="30" rx="10"/><text class="gv-s" x="210" y="172" text-anchor="middle">Pungutan tidak sah</text>'
      + '<circle class="gv-x" cx="210" cy="95" r="14"/><path class="gv-xm" d="M204 89 L216 101 M216 89 L204 101"/>'
      + '</svg>';
    return w;
  }

  /* ikon piksel: tiap "#" menjadi satu kotak, warna mengikuti teks */
  function pix(rows) {
    var NS = "http://www.w3.org/2000/svg", w = rows[0].length, s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 " + w + " " + rows.length); s.setAttribute("class", "pix"); s.setAttribute("aria-hidden", "true");
    s.setAttribute("shape-rendering", "crispEdges");
    rows.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (r[x] === "#") {
      var e = document.createElementNS(NS, "rect"); e.setAttribute("x", x); e.setAttribute("y", y); e.setAttribute("width", 1); e.setAttribute("height", 1); s.appendChild(e);
    } });
    return s;
  }
  function pixTarget() {
    var rows = [], n = 13, c = 6;
    for (var y = 0; y < n; y++) { var r = ""; for (var x = 0; x < n; x++) {
      var d = Math.sqrt((x - c) * (x - c) + (y - c) * (y - c));
      r += (d >= 5.2 && d <= 6.4) || (d >= 2.6 && d <= 3.6) || d < 1.5 ? "#" : "."; } rows.push(r); }
    return pix(rows);
  }
  function poin(ic, judul, isi) {
    return h("li", { class: "nb" }, [h("span", { class: "nb-ic" }, [ic]), h("div", {}, [h("h3", { text: judul }), h("p", { text: isi })])]);
  }

  function gerbang() {
    var g = document.getElementById("gerbang"); if (!g) return;
    g.textContent = "";
    var info = h("section", { class: "gb-info" }, [
      h("div", { class: "gb-brand" }, [h("span", { class: "gb-logo" }, [h("img", { src: "img/logo-kartu.webp", alt: "", width: "38", height: "38" })]), h("strong", { text: "KIP Aman" })]),
      h("span", { class: "tag", text: "Tugas Kelompok 4, Kewarganegaraan, SDG 16" }),
      h("h1", { text: "Dana KIP Kuliah harus sampai utuh ke rekeningmu" }),
      h("p", { class: "lead", text: "KIP Aman mengajak penerima beasiswa dan masyarakat mengenali hak, mengenali pungutan yang tidak sah, dan tahu cara melapor dengan aman. Ini proyek mahasiswa untuk tugas Civic Integrity, bukan situs resmi pemerintah atau kampus." }),
      visual(),
      h("ul", { class: "gb-poin" }, [
        poin(pixTarget(), "Tujuan", "Menambah pemahaman tentang hak penerima KIP Kuliah dan cara menolak serta melaporkan pungutan."),
        poin(pix(["###.........", "###.#######.", "###.........", "............", "###.........", "###.#######.", "###.........", "............", "###.........", "###.#####...", "###........."]), "Yang kamu kerjakan", "Tes awal, lima modul interaktif (sekitar " + D.menit + " menit), tes akhir, lalu umpan balik."),
        poin(pix([".....#.....", ".....#.....", "....###....", "###########", ".#########.", "..#######..", "..#######..", ".####.####.", ".###...###.", "##.......##"]), "Yang kamu dapat", "Sertifikat penyelesaian dan seluruh alat: cek hak, susun bukti, peta jalur lapor.")
      ])
    ]);

    var f = h("form", { novalidate: true, class: "gb-form" }), msg = h("div", { class: "ks-msg small", role: "alert" });
    function fld(id, label, node, hint) {
      var w = h("div", { class: "ks-f" }, [h("label", { for: id, text: label }), node]);
      if (hint) w.appendChild(h("div", { class: "small muted", text: hint }));
      return w;
    }
    function sel(id, list) { return h("select", { id: id }, list.map(function (o) { return h("option", { value: o[0], text: o[1] }); })); }
    var nama = h("input", { id: "ks-nama", type: "text", maxlength: "100", autocomplete: "name" });
    var latar = sel("ks-latar", [["", "Pilih salah satu"], ["mahasiswa", "Mahasiswa"], ["masyarakat", "Masyarakat umum"], ["lainnya", "Lainnya"]]);
    var asal = h("input", { id: "ks-asal", type: "text", maxlength: "120", autocomplete: "organization" });
    var jur = h("input", { id: "ks-jur", type: "text", maxlength: "120", autocomplete: "off" });
    var kip = sel("ks-kip", [["", "Pilih salah satu"], ["aktif", "Penerima KIP Kuliah aktif"], ["pernah", "Pernah menerima, sekarang tidak"], ["bukan", "Bukan penerima"], ["tidak_tahu", "Tidak tahu"]]);
    var jebak = h("input", { type: "text", name: "alamat-web", tabindex: "-1", autocomplete: "off", "aria-hidden": "true", style: "position:absolute;left:-9999px;opacity:0" });
    var setuju = h("input", { id: "ks-setuju", type: "checkbox" });
    var fAsal = fld("ks-asal", "Asal kampus", asal), fJur = fld("ks-jur", "Jurusan atau program studi", jur);
    function sync() {
      var m = latar.value === "mahasiswa";
      fJur.hidden = !m;
      fAsal.querySelector("label").textContent = m ? "Asal kampus" : "Asal instansi atau kota";
    }
    latar.onchange = sync;

    f.appendChild(h("h2", { text: "Masuk dan mulai kursus" }));
    f.appendChild(h("p", { class: "muted small", text: "Isi data singkat dulu. Setelah masuk, kamu langsung mulai dari langkah 1." }));
    [fld("ks-nama", "Nama lengkap", nama), fld("ks-latar", "Latar belakang", latar), fAsal, fJur,
     fld("ks-kip", "Status KIP Kuliah", kip, "Bukan penerima tetap boleh ikut.")].forEach(function (n) { f.appendChild(n); });
    f.appendChild(jebak);
    f.appendChild(h("label", { class: "choice ks-setuju" }, [setuju,
      h("span", { text: "Saya mengisi data ini dengan sukarela dan setuju dipakai untuk laporan tugas kuliah kelompok. Nama tidak ditampilkan di video maupun presentasi. Jangan isi NIK, nomor rekening, atau nomor KIP." })]));
    var btn = h("button", { class: "btn primary big", type: "submit", text: "Daftar dan mulai" });
    f.appendChild(h("div", { class: "row", style: "margin-top:16px" }, [btn]));
    f.appendChild(msg);
    if (!aktif()) f.appendChild(h("p", { class: "small muted", text: "Catatan pengelola: pengiriman ke database belum diaktifkan, jadi data hanya tersimpan di perangkat ini." }));
    f.appendChild(h("div", { class: "gb-uji" }, [
      h("a", { class: "small", href: "admin.html", text: "Masuk admin" }),
      h("span", { class: "small muted", text: "Hanya untuk menguji situs:" }),
      h("button", { class: "btn ghost sm", type: "button", text: "Masuk dengan identitas uji", onclick: function () {
        S.daftar = { nama: "Peserta Uji", latar: "mahasiswa", asal: "Kampus Uji", jurusan: "Jurusan Uji", status_kip: "aktif", uji: true };
        selesaiDaftar();
      } })
    ]));

    f.onsubmit = function (e) {
      e.preventDefault();
      if (jebak.value) return;
      var n = nama.value.trim();
      if (n.length < 2) { msg.textContent = "Isi nama lengkapmu dulu."; nama.focus(); return; }
      if (!latar.value) { msg.textContent = "Pilih latar belakangmu."; latar.focus(); return; }
      if (!asal.value.trim()) { msg.textContent = "Isi asal kampus atau instansi."; asal.focus(); return; }
      if (!kip.value) { msg.textContent = "Pilih status KIP Kuliah."; kip.focus(); return; }
      if (!setuju.checked) { msg.textContent = "Centang persetujuan dulu."; setuju.focus(); return; }
      var m = latar.value === "mahasiswa";
      S.daftar = { nama: n, latar: latar.value, asal: asal.value.trim(),
                   jurusan: m && jur.value.trim() ? jur.value.trim() : null, status_kip: kip.value };
      btn.disabled = true; msg.textContent = "Menyimpan...";
      kirimAman("peserta", {
        sesi: S.sesi, nama: S.daftar.nama, latar: S.daftar.latar, asal: S.daftar.asal,
        jurusan: S.daftar.jurusan, status_kip: S.daftar.status_kip, setuju: true, versi: D.versi
      }).then(selesaiDaftar);
    };
    g.appendChild(h("div", { class: "gb" }, [info, h("div", { class: "gb-side" }, [f])]));
    sync();
  }

  /* ---------- 2 dan 4. tes awal dan akhir ---------- */
  function vTes(box) {
    var pre = S.pos.tahap === "pre", sudah = pre ? S.pre : S.post;
    var c = h("div", { class: "card ks-card" }); box.appendChild(c);
    c.appendChild(h("span", { class: "tag", text: pre ? "Tes awal" : "Tes akhir" }));
    c.appendChild(h("h2", { text: pre ? "Sebelum mulai, tiga pertanyaan singkat" : "Tiga pertanyaan yang sama" }));
    c.appendChild(h("p", { class: "lead", text: pre
      ? "Ini bukan ujian dan tidak ada nilai minimum. Jawabanmu dipakai untuk membandingkan pemahaman sebelum dan sesudah kursus. Jawab apa adanya, termasuk kalau kamu menebak."
      : "Pertanyaannya persis sama dengan di awal. Selisih skormu adalah bukti paling jujur apakah kursus ini berguna." }));

    if (sudah) { hasilTes(c, sudah, pre); return; }

    var jwb = {}, wrap = h("div");
    D.tes.forEach(function (q, i) {
      var g = h("fieldset", { class: "ks-q" }, [h("legend", {}, [h("span", { class: "ks-no", text: String(i + 1) }), h("span", { text: q.q })])]);
      q.o.forEach(function (o, j) {
        var r = h("input", { type: "radio", name: "t" + i, value: String(j) });
        r.onchange = function () { jwb[i] = j; kirimBtn.disabled = Object.keys(jwb).length < D.tes.length; };
        g.appendChild(h("label", { class: "choice" }, [r, h("span", { text: o })]));
      });
      wrap.appendChild(g);
    });
    c.appendChild(wrap);
    var kirimBtn = h("button", { class: "btn primary big", type: "button", text: "Kirim jawaban", disabled: true, onclick: function () {
      var skor = 0, arr = [];
      D.tes.forEach(function (q, i) { arr.push(jwb[i]); if (jwb[i] === q.a) skor++; });
      var hasil = { skor: skor, total: D.tes.length, jawaban: arr };
      if (pre) S.pre = hasil; else S.post = hasil;
      simpan();
      kirimAman("hasil", { sesi: S.sesi, tahap: pre ? "pre" : "post", skor: skor, total: D.tes.length, jawaban: arr });
      render();
    } });
    c.appendChild(h("div", { class: "row", style: "margin-top:16px" }, [kirimBtn,
      h("span", { class: "small muted", text: "Jawab semua pertanyaan untuk melanjutkan." })]));
  }

  function hasilTes(c, hasil, pre) {
    var pct = Math.round(hasil.skor / hasil.total * 100);
    c.appendChild(h("div", { class: "scorecard enter" }, [
      h("div", { class: "ring", style: "--p:" + pct }, [h("b", { text: hasil.skor + "/" + hasil.total })]),
      h("div", {}, [
        h("div", { class: "small muted", text: pre ? "Hasil tes awal" : "Hasil tes akhir" }),
        h("div", { class: "lv-t", text: pct + "% tepat" }),
        h("div", { text: pre ? "Jangan berkecil hati kalau rendah. Justru di sinilah kursusnya mulai berguna." : "Bandingkan dengan tes awalmu di layar berikutnya." })
      ])
    ]));
    if (!pre && S.pre) {
      var naik = hasil.skor - S.pre.skor;
      c.appendChild(h("div", { class: "res " + (naik > 0 ? "ok" : naik === 0 ? "warn" : "bad") }, [
        h("h4", { text: naik > 0 ? "Naik " + naik + " poin dari tes awal" : naik === 0 ? "Skormu tetap" : "Turun " + Math.abs(naik) + " poin" }),
        h("div", { text: "Tes awal " + S.pre.skor + " dari " + S.pre.total + ", tes akhir " + hasil.skor + " dari " + hasil.total + "." })
      ]));
    }
    c.appendChild(h("div", { class: "row", style: "margin-top:16px" }, [
      h("button", { class: "btn primary big", type: "button", text: pre ? "Mulai modul 1" : "Lanjut ke umpan balik",
        onclick: function () { ke(pre ? "modul" : "umpan", 0, 0); } })
    ]));
  }

  /* ---------- 3. modul ---------- */
  function vModul(box) {
    var m = D.modul[S.pos.m], i = S.pos.l, n = m.layar.length;
    var c = h("div", { class: "card ks-card" }); box.appendChild(c);
    c.className = "card ks-card ks-modulcard";
    c.appendChild(h("div", { class: "ks-mhead" }, [
      h("span", { class: "ks-mi" }, [ikon(m.ikon)]),
      h("div", {}, [
        h("span", { class: "ks-mtag", text: "Modul " + (S.pos.m + 1) + " dari " + D.modul.length + ", sekitar " + m.menit + " menit" }),
        h("h2", { text: m.judul })
      ])
    ]));
    c.appendChild(h("div", { class: "ks-dotswrap" }, [
      h("div", { class: "ks-dots", "aria-hidden": "true" }, m.layar.map(function (_, j) { return h("i", { class: j === i ? "on" : j < i ? "done" : "" }); })),
      h("span", { class: "ks-dn small muted", text: "Bagian " + (i + 1) + " dari " + n })
    ]));

    var pane = h("div", { class: "ks-pane enter" });
    c.appendChild(pane);
    var L = m.layar[i], selesai = { v: false };
    ({ teks: bTeks, poin: bPoin, kartu: bKartu, pilah: bPilah, cocok: bCocok, cek: bCek, cerita: bCerita, catat: bCatat }[L.k] || bTeks)(pane, L, selesai, lanjutAktif);

    var maju = h("button", { class: "btn primary big", type: "button", text: i + 1 < n ? "Lanjut" : (S.pos.m + 1 < D.modul.length ? "Selesaikan modul" : "Selesai, ke tes akhir"), onclick: function () {
      if (i + 1 < n) return ke("modul", S.pos.m, i + 1);
      S.modul[m.id] = true; simpan();
      kirimAman("progres", { sesi: S.sesi, modul: m.id });
      if (S.pos.m + 1 < D.modul.length) ke("modul", S.pos.m + 1, 0); else ke("post", 0, 0);
    } });
    var perlu = ["pilah", "cocok", "cek", "cerita"].indexOf(L.k) >= 0;
    if (perlu) maju.disabled = true;
    function lanjutAktif() { maju.disabled = false; }

    var nav = h("div", { class: "ks-nav" }, [
      h("button", { class: "btn ghost", type: "button", text: "Kembali", onclick: function () {
        if (i > 0) return ke("modul", S.pos.m, i - 1);
        if (S.pos.m > 0) return ke("modul", S.pos.m - 1, D.modul[S.pos.m - 1].layar.length - 1);
        ke("pre", 0, 0);
      } }),
      maju
    ]);
    c.appendChild(nav);
    if (perlu) c.appendChild(h("p", { class: "small muted", style: "margin:8px 0 0", text: "Selesaikan latihan di atas untuk membuka tombol lanjut." }));
  }

  function sumber(ref) { return ref ? h("div", { class: "ref", text: "Dasar: " + ref }) : null; }
  function skor(benar) { S.latihan.total++; if (benar) S.latihan.benar++; simpan(); }

  function bTeks(p, L) {
    if (L.t) p.appendChild(h("h3", { text: L.t }));
    p.appendChild(h("p", { class: "ks-body", text: L.d }));
    var r = sumber(L.ref); if (r) p.appendChild(r);
  }
  function bPoin(p, L) {
    if (L.t) p.appendChild(h("h3", { text: L.t }));
    p.appendChild(h("ul", { class: "ks-li" }, L.li.map(function (x) { return h("li", { text: x }); })));
    var r = sumber(L.ref); if (r) p.appendChild(r);
  }
  function bCatat(p, L) {
    p.appendChild(h("div", { class: "ks-catat" }, [
      h("h4", { text: L.t }), h("p", { text: L.d }), sumber(L.ref)
    ]));
  }
  function bKartu(p, L) {
    if (L.t) p.appendChild(h("h3", { text: L.t }));
    if (L.d) p.appendChild(h("p", { class: "ks-body", text: L.d }));
    var g = h("div", { class: "ks-kartu" });
    L.items.forEach(function (it, i) {
      g.appendChild(h("details", { class: "ks-k" }, [
        h("summary", {}, [h("span", { class: "ks-kn", text: String(i + 1) }), h("strong", { text: it.t })]),
        h("div", { class: "ks-kb" }, [h("p", { text: it.d }), sumber(it.ref)])
      ]));
    });
    p.appendChild(g);
  }

  function bPilah(p, L, st, done) {
    p.appendChild(h("h3", { text: L.t }));
    if (L.d) p.appendChild(h("p", { class: "ks-body", text: L.d }));
    var items = L.dariCek ? KIP.cek.map(function (q) { return { t: q.q, kel: q.sev, fb: q.why, ref: q.ref }; }) : L.items;
    var sisa = items.length, benar = 0;
    var hitung = h("div", { class: "ks-hit small muted", role: "status", text: "0 dari " + items.length + " sudah dipilah" });
    p.appendChild(hitung);
    items.forEach(function (it) {
      var row = h("div", { class: "ks-pil" }, [h("p", { class: "ks-pt", text: it.t })]);
      var btns = h("div", { class: "ks-pb" });
      L.kel.forEach(function (g) {
        btns.appendChild(h("button", { class: "btn sm ks-g" + (g.gaya ? " " + g.gaya : ""), type: "button", text: g.nama, onclick: function () {
          var ok = g.id === it.kel;
          skor(ok); if (ok) benar++;
          btns.remove();
          row.classList.add(ok ? "ok" : "no");
          row.appendChild(h("div", { class: "res " + (ok ? "ok" : "bad") + " small" }, [
            h("h4", { text: ok ? "Tepat" : "Belum tepat, jawabannya: " + (L.kel.filter(function (x) { return x.id === it.kel; })[0] || {}).nama }),
            h("div", { text: it.fb }), sumber(it.ref)
          ]));
          sisa--; hitung.textContent = (items.length - sisa) + " dari " + items.length + " sudah dipilah";
          if (!sisa) { hitung.textContent = "Selesai. " + benar + " dari " + items.length + " tepat."; st.v = true; done(); }
        } }));
      });
      row.appendChild(btns);
      p.appendChild(row);
    });
    var r = sumber(L.ref); if (r) p.appendChild(r);
  }

  function bCocok(p, L, st, done) {
    p.appendChild(h("h3", { text: L.t }));
    if (L.d) p.appendChild(h("p", { class: "ks-body", text: L.d }));
    var pilih = null, sisa = L.kiri.length, benar = 0;
    var grid = h("div", { class: "ks-cocok" });
    var kolKiri = h("div", { class: "ks-kol" }, [h("h4", { text: "Kasus" })]);
    var kolKanan = h("div", { class: "ks-kol" }, [h("h4", { text: "Kanal" })]);
    var hasil = h("div");
    var tomKiri = {}, tomKanan = {};
    L.kiri.forEach(function (it) {
      var b = h("button", { class: "ks-c", type: "button", "aria-pressed": "false", text: it.t, onclick: function () {
        if (b.disabled) return;
        Object.keys(tomKiri).forEach(function (k) { tomKiri[k].classList.remove("sel"); tomKiri[k].setAttribute("aria-pressed", "false"); });
        pilih = it; b.classList.add("sel"); b.setAttribute("aria-pressed", "true");
      } });
      tomKiri[it.id] = b; kolKiri.appendChild(b);
    });
    L.kanan.forEach(function (it) {
      var b = h("button", { class: "ks-c kanan", type: "button", text: it.t, onclick: function () {
        if (!pilih) { b.animate([{ transform: "translateX(0)" }, { transform: "translateX(-4px)" }, { transform: "translateX(0)" }], 180); return; }
        var ok = it.id === pilih.id, kiri = pilih;
        skor(ok); if (ok) benar++;
        if (ok) {
          tomKiri[kiri.id].disabled = true; tomKiri[kiri.id].classList.remove("sel"); tomKiri[kiri.id].classList.add("mati");
          b.disabled = true; b.classList.add("mati");
          sisa--;
        }
        var benarnya = L.kanan.filter(function (x) { return x.id === kiri.id; })[0];
        hasil.textContent = "";
        hasil.appendChild(h("div", { class: "res " + (ok ? "ok" : "bad") }, [
          h("h4", { text: ok ? "Cocok" : "Belum cocok" }),
          h("div", { text: ok ? benarnya.d : "Untuk kasus itu, kanal yang lebih tepat adalah " + benarnya.t + ". " + benarnya.d })
        ]));
        pilih = null;
        Object.keys(tomKiri).forEach(function (k) { tomKiri[k].setAttribute("aria-pressed", "false"); });
        if (!sisa) { st.v = true; done(); hasil.appendChild(h("p", { class: "small muted", text: "Semua kasus sudah cocok." })); }
      } });
      tomKanan[it.id] = b; kolKanan.appendChild(b);
    });
    grid.appendChild(kolKiri); grid.appendChild(kolKanan);
    p.appendChild(grid); p.appendChild(hasil);
  }

  function bCek(p, L, st, done) {
    p.appendChild(h("div", { class: "ks-tanya" }, [h("span", { class: "tag", text: "Cek sebentar" }), h("h3", { text: L.q })]));
    var box = h("div", { class: "ks-opt" });
    L.o.forEach(function (o) {
      var b = h("button", { class: "ks-o", type: "button", text: o.t, onclick: function () {
        if (st.v) return;
        st.v = true; skor(o.ok);
        box.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        b.classList.add(o.ok ? "ok" : "no");
        p.appendChild(h("div", { class: "res " + (o.ok ? "ok" : "bad") }, [
          h("h4", { text: o.ok ? "Tepat" : "Belum tepat" }), h("div", { text: o.fb }), sumber(L.ref)
        ]));
        done();
      } });
      box.appendChild(b);
    });
    p.appendChild(box);
  }

  function bCerita(p, L, st, done) {
    p.appendChild(h("div", { class: "ks-cerita-h" }, [ikon("quiz"), h("h3", { text: L.judul })]));
    var panggung = h("div"); p.appendChild(panggung);
    main(0);
    function main(idx) {
      var b = L.babak[idx];
      var blok = h("div", { class: "ks-babak enter" }, [h("p", { class: "ks-s", text: b.s })]);
      var opt = h("div", { class: "ks-opt" });
      b.o.forEach(function (o) {
        opt.appendChild(h("button", { class: "ks-o", type: "button", text: o.t, onclick: function () {
          opt.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          this.classList.add(o.ok ? "ok" : "no");
          skor(o.ok);
          blok.appendChild(h("div", { class: "res " + (o.ok ? "ok" : "warn") }, [
            h("h4", { text: o.ok ? "Pilihan yang kuat" : "Akibatnya" }), h("div", { text: o.fb }), sumber(b.ref)
          ]));
          if (o.ke != null) {
            blok.appendChild(h("div", { class: "row", style: "margin-top:10px" }, [
              h("button", { class: "btn", type: "button", text: "Lihat kelanjutannya", onclick: function () { this.parentNode.remove(); main(o.ke); } })
            ]));
          } else { st.v = true; done(); blok.appendChild(h("p", { class: "small muted", text: "Cerita selesai." })); }
        } }));
      });
      blok.appendChild(opt);
      panggung.appendChild(blok);
    }
  }

  /* ---------- 5. umpan balik ---------- */
  function vUmpan(box) {
    var c = h("div", { class: "card ks-card" }); box.appendChild(c);
    c.appendChild(h("span", { class: "tag", text: "Langkah terakhir" }));
    c.appendChild(h("h2", { text: "Menurutmu, kursus ini berguna?" }));
    c.appendChild(h("p", { class: "lead", text: "Jawaban di bawah inilah yang kami pakai sebagai bukti dampak di presentasi dan video tugas kuliah. Jawab jujur, termasuk kalau menurutmu kurang berguna." }));
    if (S.umpan) {
      c.appendChild(h("div", { class: "res ok" }, [h("h4", { text: "Umpan balikmu sudah tersimpan" }), h("div", { text: "Terima kasih. Kamu bisa langsung ke halaman penutup." })]));
      c.appendChild(h("div", { class: "row", style: "margin-top:14px" }, [h("button", { class: "btn primary big", type: "button", text: "Lihat penutup", onclick: function () { ke("selesai", 0, 0); } })]));
      return;
    }
    var nilai = {}, teks = {}, lapor = { v: null };
    var f = h("form", { novalidate: true }), msg = h("div", { class: "ks-msg small", role: "status" });

    D.umpan.skala.forEach(function (q) {
      var g = h("fieldset", { class: "ks-q" }, [h("legend", { text: q.t })]);
      var sk = h("div", { class: "ks-skala" });
      for (var i = 1; i <= 5; i++) (function (n) {
        var id = "u-" + q.id + "-" + n;
        var r = h("input", { type: "radio", name: "u-" + q.id, id: id, value: String(n) });
        r.onchange = function () { nilai[q.id] = n; cekSiap(); };
        sk.appendChild(h("div", { class: "ks-sk" }, [r, h("label", { for: id, text: String(n) })]));
      })(i);
      g.appendChild(h("div", { class: "ks-skalawrap" }, [h("span", { class: "small muted", text: q.lo }), sk, h("span", { class: "small muted", text: q.hi })]));
      f.appendChild(g);
    });

    var gl = h("fieldset", { class: "ks-q" }, [h("legend", { text: D.umpan.akanLapor.t })]);
    D.umpan.akanLapor.o.forEach(function (o, i) {
      var r = h("input", { type: "radio", name: "u-lapor", value: o });
      r.onchange = function () { lapor.v = o; cekSiap(); };
      gl.appendChild(h("label", { class: "choice" }, [r, h("span", { text: o })]));
    });
    f.appendChild(gl);

    D.umpan.teks.forEach(function (q) {
      var ta = h("textarea", { id: "u-" + q.id, maxlength: String(q.max), rows: "3", placeholder: q.ph });
      var sisa = h("div", { class: "small muted", text: q.max + " karakter tersisa" });
      ta.oninput = function () { teks[q.id] = ta.value; sisa.textContent = (q.max - ta.value.length) + " karakter tersisa"; cekSiap(); };
      f.appendChild(h("div", { class: "ks-f" }, [h("label", { for: "u-" + q.id, text: q.t }), ta, sisa]));
    });

    var kutip = h("input", { id: "u-kutip", type: "checkbox" });
    f.appendChild(h("label", { class: "choice ks-setuju" }, [kutip, h("span", { text: D.umpan.izinKutip })]));

    var btn = h("button", { class: "btn primary big", type: "submit", text: "Kirim umpan balik", disabled: true });
    function cekSiap() {
      btn.disabled = !(D.umpan.skala.every(function (q) { return nilai[q.id]; }) && lapor.v &&
        (teks.paling_berguna || "").trim().length >= 3 && (teks.komitmen || "").trim().length >= 3);
    }
    f.appendChild(h("div", { class: "row", style: "margin-top:16px" }, [btn,
      h("span", { class: "small muted", text: "Isi semua skala, pilihan, dan dua isian pertama." })]));
    f.appendChild(msg);
    c.appendChild(f);

    f.onsubmit = function (e) {
      e.preventDefault();
      btn.disabled = true; msg.textContent = "Menyimpan...";
      S.umpan = { nilai: nilai, lapor: lapor.v, teks: teks, kutip: kutip.checked };
      simpan();
      var body = { sesi: S.sesi, akan_lapor: lapor.v, izin_kutip: kutip.checked,
        paling_berguna: (teks.paling_berguna || "").trim() || null,
        komitmen: (teks.komitmen || "").trim() || null,
        saran: (teks.saran || "").trim() || null,
        latihan_benar: S.latihan.benar, latihan_total: S.latihan.total };
      D.umpan.skala.forEach(function (q) { body[q.id] = nilai[q.id]; });
      kirimAman("umpan_balik", body).then(function () { ke("selesai", 0, 0); });
    };
  }

  /* ---------- 6. penutup ---------- */
  function vSelesai(box) {
    var c = h("div", { class: "card ks-card ks-selesai" }); box.appendChild(c);
    var naik = (S.post && S.pre) ? S.post.skor - S.pre.skor : null;
    c.appendChild(h("div", { class: "ks-piala" }, [ikon("shield")]));
    c.appendChild(h("h2", { text: "Kursus selesai. Terima kasih, " + ((S.daftar && S.daftar.nama) || "teman") + "." }));
    c.appendChild(h("p", { class: "lead", text: "Kamu sudah melewati lima modul, dua tes, dan memberi umpan balik. Satu hal terakhir: simpan sertifikatmu, lalu bantu sebarkan." }));

    var g = h("div", { class: "ks-ring3" });
    [["Tes awal", S.pre], ["Tes akhir", S.post]].forEach(function (x) {
      if (!x[1]) return;
      var pct = Math.round(x[1].skor / x[1].total * 100);
      g.appendChild(h("div", { class: "ks-r" }, [
        h("div", { class: "ring", style: "--p:" + pct }, [h("b", { text: x[1].skor + "/" + x[1].total })]),
        h("span", { class: "small muted", text: x[0] })
      ]));
    });
    if (S.latihan.total) {
      var lp = Math.round(S.latihan.benar / S.latihan.total * 100);
      g.appendChild(h("div", { class: "ks-r" }, [
        h("div", { class: "ring", style: "--p:" + lp }, [h("b", { text: S.latihan.benar + "/" + S.latihan.total })]),
        h("span", { class: "small muted", text: "Latihan modul" })
      ]));
    }
    c.appendChild(g);
    if (naik != null) c.appendChild(h("div", { class: "res " + (naik > 0 ? "ok" : "warn") }, [
      h("h4", { text: naik > 0 ? "Pemahamanmu naik " + naik + " poin" : naik === 0 ? "Skormu sama seperti di awal" : "Skormu turun " + Math.abs(naik) + " poin" }),
      h("div", { text: naik > 0 ? "Itulah yang kami cari. Selisih inilah yang kami laporkan sebagai dampak." : "Tidak apa-apa. Materinya tetap bisa kamu buka ulang kapan saja lewat tombol di bawah." })
    ]));

    var dd = S.daftar || {};
    var kertas = h("button", { class: "kertas", type: "button", "aria-label": "Buka sertifikat untuk dicetak", onclick: function () {
      kertas.classList.remove("terbang"); void kertas.offsetWidth; kertas.classList.add("terbang");
      setTimeout(sertifikat, 520);
    } }, [
      h("small", { text: "Sertifikat penyelesaian" }), h("strong", { text: "Kursus Singkat KIP Aman" }),
      h("em", { text: dd.nama || "Peserta" }),
      h("span", { text: "Tes awal " + (S.pre ? S.pre.skor + "/" + S.pre.total : "-") + ", tes akhir " + (S.post ? S.post.skor + "/" + S.post.total : "-") })
    ]);
    var cap = h("span", { class: "cap", "aria-hidden": "true" }, [ikon("check")]); kertas.appendChild(cap);
    c.appendChild(h("div", { class: "kertas-w" }, [kertas, h("p", { class: "small muted", text: "Sentuh kertasnya untuk membuka dan mencetak." })]));

    var row = h("div", { class: "row", style: "margin-top:18px" });
    row.appendChild(h("button", { class: "btn primary", type: "button", text: "Cetak sertifikat", onclick: sertifikat }));
    row.appendChild(h("button", { class: "btn", type: "button", text: "Salin ajakan untuk teman", onclick: function () {
      var t = "Aku baru menyelesaikan kursus singkat KIP Aman soal hak penerima KIP Kuliah. "
        + (naik > 0 ? "Skor pemahamanku naik " + naik + " poin. " : "") + alamat() + " " + KIP.situs.tagar;
      salin(t, this);
    } }));
    row.appendChild(h("a", { class: "btn ghost", href: "#/cek/cek", text: "Pakai alat Cek Hak" }));
    row.appendChild(h("a", { class: "btn ghost", href: "#/bukti", text: "Susun bukti" }));
    c.appendChild(row);

    if (KIP.survei && KIP.survei.url) {
      c.appendChild(h("div", { class: "ks-survei" }, [
        h("h3", { text: "Satu langkah tambahan" }),
        h("p", { text: "Kelompok kami juga menyebar survei terpisah untuk tugas kuliah. Mengisinya bersifat sukarela dan terpisah dari kursus ini." }),
        h("a", { class: "btn primary", href: KIP.survei.url, target: "_blank", rel: "noopener noreferrer", text: "Buka survei kelompok" })
      ]));
    }
    c.appendChild(h("p", { class: "notice", html: "<strong>Bukan situs resmi.</strong> Sertifikat ini tanda kamu menyelesaikan kursus buatan mahasiswa, bukan dokumen resmi pemerintah atau kampus." }));
    c.appendChild(h("div", { class: "row", style: "margin-top:10px" }, [
      h("button", { class: "btn sm ghost", type: "button", text: "Ulangi kursus dari awal", onclick: function () {
        if (confirm("Mulai ulang dari awal? Progres di perangkat ini dikosongkan, data yang sudah terkirim tetap tersimpan.")) { keluar(true); }
      } })
    ]));
  }

  function alamat() { return (KIP.situs && KIP.situs.url) || location.origin + location.pathname; }
  function salin(t, btn) {
    var ok = function () { var s = btn.textContent; btn.textContent = "Tersalin"; setTimeout(function () { btn.textContent = s; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { prompt("Salin teks ini:", t); });
    else prompt("Salin teks ini:", t);
  }

  function sertifikat() {
    var w = window.open("", "_blank");
    if (!w) { alert("Pop-up diblokir. Izinkan pop-up untuk mencetak sertifikat."); return; }
    var d = S.daftar || {}, naik = (S.post && S.pre) ? S.post.skor - S.pre.skor : 0;
    var tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    var e = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); };
    w.document.write('<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Sertifikat Kursus KIP Aman</title>'
      + '<style>@page{size:A4 landscape;margin:14mm}body{font-family:Georgia,"Times New Roman",serif;color:#10231f;text-align:center;padding:30px}'
      + '.f{border:3px solid #0f766e;border-radius:10px;padding:40px 30px}.t{letter-spacing:.3em;text-transform:uppercase;font-size:13px;color:#4a5f59}'
      + 'h1{font-size:34px;margin:14px 0 6px}h2{font-size:30px;margin:22px 0 4px;border-bottom:2px solid #0f766e;display:inline-block;padding:0 24px 6px}'
      + 'p{font-size:15px;line-height:1.7;margin:10px auto;max-width:640px}.m{display:flex;justify-content:center;gap:40px;margin:22px 0}'
      + '.m div{font-size:13px;color:#4a5f59}.m b{display:block;font-size:24px;color:#0f766e}.k{font-size:11px;color:#4a5f59;margin-top:24px}'
      + '@media print{button{display:none}}</style></head><body><div class="f">'
      + '<div class="t">Sertifikat Penyelesaian</div><h1>Kursus Singkat KIP Aman</h1>'
      + '<p>Diberikan kepada</p><h2>' + e(d.nama) + '</h2>'
      + '<p>' + e([d.asal, d.jurusan].filter(Boolean).join(", ")) + '</p>'
      + '<p>yang telah menyelesaikan lima modul tentang hak penerima KIP Kuliah, cara mengenali pungutan yang tidak sah, menyusun bukti, dan memilih jalur lapor yang tepat.</p>'
      + '<div class="m"><div>Tes awal<b>' + (S.pre ? S.pre.skor + "/" + S.pre.total : "-") + '</b></div>'
      + '<div>Tes akhir<b>' + (S.post ? S.post.skor + "/" + S.post.total : "-") + '</b></div>'
      + '<div>Perubahan<b>' + (naik > 0 ? "+" + naik : String(naik)) + '</b></div></div>'
      + '<p>' + e(tgl) + '</p>'
      + '<div class="k">KIP Aman adalah alat bantu edukasi buatan mahasiswa untuk tugas Kewarganegaraan. Sertifikat ini bukan dokumen resmi pemerintah maupun kampus, dan bukan nasihat hukum.</div>'
      + '</div><p style="margin-top:18px"><button onclick="window.print()">Cetak</button></p></body></html>');
    w.document.close();
  }

  /* ---------- awal ---------- */
  document.addEventListener("click", function (e) {
    var lg = e.target.closest && e.target.closest(".brand, .gb-brand");
    if (lg) { var t = lg.querySelector("svg, img, .gb-logo") || lg; if (lg.classList.contains("gb-brand")) t = lg.querySelector(".gb-logo"); t.classList.remove("logo-pop"); void t.getBoundingClientRect(); t.classList.add("logo-pop"); setTimeout(function () { t.classList.remove("logo-pop"); }, 900); }
    var b = e.target.closest && e.target.closest(".btn");
    if (b && !b.disabled) {
      var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, k = h("span", { class: "riak", style: "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px" });
      b.appendChild(k); setTimeout(function () { k.remove(); }, 650);
    }
  });
  document.addEventListener("DOMContentLoaded", function () {
    root = document.getElementById("kursus-app");
    if (!root) return;
    flush();
    if (S.pos.tahap === "modul" && !D.modul[S.pos.m]) S.pos = { tahap: "pre", m: 0, l: 0 };
    if (["pre", "modul", "post", "umpan", "selesai"].indexOf(S.pos.tahap) < 0) S.pos = { tahap: "pre", m: 0, l: 0 };
    if (S.daftar) masuk(); else gerbang();
    render();
    var r = document.getElementById("kursus-ringkas");
    if (r) {
      var n = Object.keys(S.modul).length;
      r.textContent = S.daftar ? (S.umpan ? "Kursusmu sudah selesai." : "Kamu sedang di tengah kursus, " + n + " dari " + D.modul.length + " modul selesai.")
        : "Lima modul, sekitar " + D.menit + " menit, dengan tes sebelum dan sesudah.";
    }
  });
})();
