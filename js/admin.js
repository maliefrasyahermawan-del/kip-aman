/* Dashboard admin KIP Aman. Data asli dibaca dari server lokal (server.js, PostgreSQL) setelah login.
   Tiga peserta CONTOH (mockup) tetap tersedia untuk uji tampilan, bisa disembunyikan. */
(function () {
  "use strict";
  var D = window.KIPKURSUS, root = document.getElementById("adm"), SES = "kipaman.admin";
  var NM = D.modul.length;
  function h(t, a, k) {
    var e = document.createElement(t);
    for (var x in (a || {})) { if (x === "text") e.textContent = a[x]; else if (x.slice(0, 2) === "on") e[x] = a[x]; else if (a[x] != null && a[x] !== false) e.setAttribute(x, a[x] === true ? "" : a[x]); }
    (k || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  var ids = D.modul.map(function (m) { return m.id; });
  function mod(n) { var o = {}; ids.slice(0, n).forEach(function (i) { o[i] = true; }); return o; }

  /* Tiga peserta contoh. Semua isi di sini rekayasa untuk uji tampilan, bukan data orang sungguhan. */
  var MOCK = [
    { mock: true, daftar: { nama: "User Mockup 1", latar: "mahasiswa", asal: "Kampus Contoh A", jurusan: "Jurusan Contoh", status_kip: "aktif" },
      pre: { skor: 1, total: 3 }, post: { skor: 3, total: 3 }, modul: mod(NM), latihan: { benar: 17, total: 20 },
      umpan: { nilai: { paham_sebelum: 2, paham_sesudah: 5, kejelasan: 5, manfaat: 5 }, lapor: "Melapor lewat kanal resmi", kutip: true,
        teks: { paling_berguna: "(contoh) Simulasi cerita, karena aku jadi tahu harus bilang apa.", komitmen: "(contoh) Menyimpan Kartu Hakmu dan memberi tahu dua teman.", saran: "" } } },
    { mock: true, daftar: { nama: "User Mockup 2", latar: "masyarakat", asal: "Kota Contoh", jurusan: null, status_kip: "bukan" },
      pre: { skor: 2, total: 3 }, post: { skor: 3, total: 3 }, modul: mod(NM), latihan: { benar: 14, total: 20 },
      umpan: { nilai: { paham_sebelum: 3, paham_sesudah: 4, kejelasan: 4, manfaat: 4 }, lapor: "Menolak dan mengumpulkan bukti dulu", kutip: false,
        teks: { paling_berguna: "(contoh) Modul bukti.", komitmen: "(contoh) Menceritakan ke keponakan yang kuliah.", saran: "(contoh) Tambah contoh kasus." } } },
    { mock: true, daftar: { nama: "User Mockup 3", latar: "mahasiswa", asal: "Kampus Contoh B", jurusan: "Jurusan Contoh", status_kip: "pernah" },
      pre: { skor: 0, total: 3 }, post: null, modul: mod(2), latihan: { benar: 5, total: 8 }, umpan: null }
  ];
  var REAL = null; /* null = server tidak tersedia */
  function dariBaris(r) {
    var ada = r.paham_sebelum != null;
    var mo = {}; (r.modul || []).forEach(function (m) { mo[m] = true; });
    return { real: true, daftar: { nama: r.nama, latar: r.latar, asal: r.asal, jurusan: r.jurusan, status_kip: r.status_kip },
      pre: r.skor_awal != null ? { skor: r.skor_awal, total: r.soal_awal } : null,
      post: r.skor_akhir != null ? { skor: r.skor_akhir, total: r.soal_akhir } : null,
      modul: mo, latihan: ada ? { benar: r.latihan_benar || 0, total: r.latihan_total || 0 } : null,
      umpan: ada ? { nilai: { paham_sebelum: r.paham_sebelum, paham_sesudah: r.paham_sesudah, kejelasan: r.kejelasan, manfaat: r.manfaat }, lapor: r.akan_lapor || "Belum tahu", kutip: !!r.izin_kutip,
        teks: { paling_berguna: r.paling_berguna, komitmen: r.komitmen, saran: r.saran } } : null };
  }
  /* Dua mode: server lokal (cookie) atau Supabase (fungsi admin_data, password dicek di database). */
  var C = window.KIPDB || {}, HOSTED = !!C.url && C.url !== location.origin;
  function cred() { try { return JSON.parse(sessionStorage.getItem(SES)); } catch (e) { return null; } }
  function muatHosted() {
    var c = cred(); if (!c) return Promise.resolve("login");
    return fetch(C.url + "/rest/v1/rpc/admin_data", { method: "POST", headers: { apikey: C.key, Authorization: "Bearer " + C.key, "Content-Type": "application/json" }, body: JSON.stringify({ p_user: c.u, p_pass: c.p }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { if (!j) { sessionStorage.removeItem(SES); return "login"; } REAL = j.peserta.map(dariBaris); return "ok"; })
      .catch(function () { REAL = null; return "mati"; });
  }
  function muat() {
    if (HOSTED) return muatHosted();
    return fetch("/api/admin/data", { credentials: "same-origin" }).then(function (r) {
      if (r.status === 401) return "login";
      if (!r.ok) throw new Error(r.status);
      return r.json().then(function (j) { REAL = j.peserta.map(dariBaris); return "ok"; });
    }).catch(function () { REAL = null; return "mati"; });
  }

  function info(p) {
    var m = Object.keys(p.modul || {}).length;
    var sel = (p.pre ? 1 : 0) + m + (p.post ? 1 : 0) + (p.umpan ? 1 : 0), tot = NM + 3;
    var tahap = p.umpan ? "Selesai" : p.post ? "Mengisi umpan balik" : m === NM ? "Tes akhir" : p.pre ? "Modul " + Math.min(m + 1, NM) + " dari " + NM : "Tes awal";
    return { m: m, pct: Math.round(sel / tot * 100), tahap: tahap, naik: (p.pre && p.post) ? p.post.skor - p.pre.skor : null };
  }
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function f1(n) { return n == null ? "-" : (Math.round(n * 10) / 10).toString().replace(".", ","); }
  var LATAR = { mahasiswa: "Mahasiswa", masyarakat: "Masyarakat umum", lainnya: "Lainnya" };
  var KIPS = { aktif: "Penerima aktif", pernah: "Pernah menerima", bukan: "Bukan penerima", tidak_tahu: "Tidak tahu" };

  /* ---------- login ---------- */
  function login() {
    root.textContent = "";
    var msg = h("div", { class: "ks-msg small", role: "alert" });
    var u = h("input", { id: "au", type: "text", autocomplete: "username" }), p = h("input", { id: "ap", type: "password", autocomplete: "current-password" });
    var f = h("form", { class: "card ks-card ad-login" }, [
      h("h1", { text: "Masuk admin" }),
      h("p", { class: "muted small", text: "Dashboard untuk melihat peserta dan progres kursus KIP Aman." }),
      h("div", { class: "ks-f" }, [h("label", { for: "au", text: "Username" }), u]),
      h("div", { class: "ks-f" }, [h("label", { for: "ap", text: "Password" }), p]),
      h("div", { class: "row" }, [h("button", { class: "btn primary big", type: "submit", text: "Masuk" }), h("a", { class: "btn ghost", href: "index.html", text: "Ke situs" })]),
      msg
    ]);
    f.onsubmit = function (e) {
      e.preventDefault();
      if (HOSTED) {
        msg.textContent = "Memeriksa...";
        sessionStorage.setItem(SES, JSON.stringify({ u: u.value, p: p.value }));
        return muat().then(function (st) { if (st === "ok") dash(); else msg.textContent = st === "login" ? "Username atau password salah." : "Database tidak terjangkau. Coba lagi sebentar."; });
      }
      fetch("/api/admin/login", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: u.value, password: p.value }) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return muat(); }).then(function () { dash(); })
        .catch(function (er) { msg.textContent = String(er.message) === "401" ? "Username atau password salah." : "Server lokal tidak terjangkau. Jalankan npm start."; });
    };
    root.appendChild(f); u.focus();
  }

  /* ---------- grafik (SVG buatan sendiri, warna dari palet situs) ---------- */
  var NS = "http://www.w3.org/2000/svg";
  function sv(tag, at, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in (at || {})) e.setAttribute(k, at[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  var WARNA = ["var(--brand)", "color-mix(in srgb,var(--brand) 60%,var(--surface))", "color-mix(in srgb,var(--brand) 32%,var(--surface))", "var(--muted)"];

  function donut(judul, data, catatan) {
    var tot = data.reduce(function (a, d) { return a + d.n; }, 0);
    var box = h("figure", { class: "ad-fig" }, [h("figcaption", { text: judul })]);
    if (!tot) { box.appendChild(h("p", { class: "muted small", text: "Belum ada data." })); return box; }
    var svg = sv("svg", { viewBox: "0 0 42 42", class: "ad-donut", role: "img", "aria-label": judul + ": " + data.map(function (d) { return d.k + " " + d.n; }).join(", ") });
    svg.appendChild(sv("circle", { cx: 21, cy: 21, r: 15.9155, fill: "none", class: "ad-dtrack", "stroke-width": 6 }));
    var big = sv("text", { x: 21, y: 21.5, "text-anchor": "middle", class: "ad-dbig" }, String(tot));
    var small = sv("text", { x: 21, y: 26.5, "text-anchor": "middle", class: "ad-dsmall" }, "total");
    var acc = 0, segs = [];
    data.forEach(function (d, i) {
      if (!d.n) return;
      var pc = d.n / tot * 100, gap = data.filter(function (x) { return x.n; }).length > 1 ? 0.8 : 0;
      var c = sv("circle", { cx: 21, cy: 21, r: 15.9155, fill: "none", "stroke-width": 6, class: "ad-seg", style: "stroke:" + WARNA[i % WARNA.length],
        "stroke-dasharray": "0 100", "stroke-dashoffset": String(25 - acc), tabindex: "0" });
      c.appendChild(sv("title", {}, d.k + ": " + d.n + " (" + Math.round(pc) + " persen)"));
      var show = function () { big.textContent = String(d.n); small.textContent = d.k.length > 14 ? d.k.slice(0, 13) + "..." : d.k; };
      var hide = function () { big.textContent = String(tot); small.textContent = "total"; };
      c.onmouseenter = c.onfocus = show; c.onmouseleave = c.onblur = hide;
      svg.appendChild(c); segs.push([c, Math.max(pc - gap, 0)]);
      acc += pc;
    });
    svg.appendChild(big); svg.appendChild(small);
    requestAnimationFrame(function () { requestAnimationFrame(function () { segs.forEach(function (x) { x[0].setAttribute("stroke-dasharray", x[1] + " " + (100 - x[1])); }); }); });
    var lg = h("ul", { class: "ad-leg" }, data.map(function (d, i) {
      return h("li", {}, [h("i", { style: "background:" + WARNA[i % WARNA.length] }), h("span", { text: d.k }), h("b", { text: d.n + " (" + Math.round(d.n / tot * 100) + "%)" })]);
    }));
    var wrap = h("div", { class: "ad-dw" }); wrap.appendChild(svg); wrap.appendChild(lg);
    box.appendChild(wrap);
    if (catatan) box.appendChild(h("p", { class: "small muted", text: catatan }));
    return box;
  }

  /* kolom berkelompok: items [{l, v:[a,b]}], seri nama, maks skala */
  function kolom(judul, items, seri, maks, sat) {
    var box = h("figure", { class: "ad-fig" }, [h("figcaption", { text: judul })]);
    if (!items.length) { box.appendChild(h("p", { class: "muted small", text: "Belum ada data." })); return box; }
    var gw = Math.max(54, Math.min(110, 420 / items.length)), W = 36 + gw * items.length, H = 190, t = 14, bt = 150, tinggi = bt - t;
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, class: "ad-col", role: "img", "aria-label": judul });
    [0, .5, 1].forEach(function (f) {
      var y = bt - tinggi * f;
      svg.appendChild(sv("line", { x1: 30, x2: W, y1: y, y2: y, class: "ad-grid" }));
      svg.appendChild(sv("text", { x: 24, y: y + 3, "text-anchor": "end", class: "ad-ax" }, String(Math.round(maks * f * 10) / 10) + (sat || "")));
    });
    var bw = Math.min(26, (gw - 14) / seri.length);
    items.forEach(function (it, i) {
      var gx = 36 + gw * i + (gw - bw * seri.length - 4 * (seri.length - 1)) / 2;
      it.v.forEach(function (v, j) {
        var hh = Math.max(0, Math.min(v, maks) / maks * tinggi), x = gx + j * (bw + 4);
        var r = sv("rect", { x: x, y: bt, width: bw, height: 0, rx: 4, class: "ad-bar", style: "fill:" + WARNA[j] }); 
        r.appendChild(sv("title", {}, it.l + ", " + seri[j] + ": " + (Math.round(v * 10) / 10) + (sat || "")));
        svg.appendChild(r);
        svg.appendChild(sv("text", { x: x + bw / 2, y: bt - hh - 4, "text-anchor": "middle", class: "ad-val" }, String(Math.round(v * 10) / 10)));
        requestAnimationFrame(function () { requestAnimationFrame(function () { r.setAttribute("y", bt - hh); r.setAttribute("height", hh); }); });
      });
      svg.appendChild(sv("text", { x: 36 + gw * i + gw / 2, y: bt + 16, "text-anchor": "middle", class: "ad-ax" }, it.l.length > 12 ? it.l.slice(0, 11) + "..." : it.l));
    });
    box.appendChild(svg);
    if (seri.length > 1) box.appendChild(h("ul", { class: "ad-leg ad-leg-h" }, seri.map(function (n, j) { return h("li", {}, [h("i", { style: "background:" + WARNA[j] }), h("span", { text: n })]); })));
    return box;
  }
  function cincin(pct) {
    var svg = sv("svg", { viewBox: "0 0 36 36", class: "ad-mini", role: "img", "aria-label": pct + " persen" });
    svg.appendChild(sv("circle", { cx: 18, cy: 18, r: 14, fill: "none", class: "ad-dtrack", "stroke-width": 5 }));
    svg.appendChild(sv("circle", { cx: 18, cy: 18, r: 14, fill: "none", "stroke-width": 5, style: "stroke:var(--brand);stroke-linecap:round", "stroke-dasharray": (pct * 0.88) + " 88", transform: "rotate(-90 18 18)" }));
    svg.appendChild(sv("text", { x: 18, y: 21, "text-anchor": "middle", class: "ad-mt" }, String(pct)));
    return svg;
  }

  /* ---------- dashboard ---------- */
  var tampilMock = null;
  function dash() {
    if (tampilMock === null) tampilMock = !(REAL && REAL.length);
    root.textContent = "";
    var semua = (tampilMock ? MOCK : []).concat(REAL || []);
    var wrap = h("div", { class: "ad" }); root.appendChild(wrap);
    var cb = h("input", { type: "checkbox", id: "tm" }); cb.checked = tampilMock; cb.onchange = function () { tampilMock = cb.checked; dash(); };
    wrap.appendChild(h("div", { class: "ad-top" }, [
      h("h1", { text: "Dashboard admin" }),
      h("label", { class: "choice ad-cb" }, [cb, h("span", { text: "Tampilkan peserta contoh" })]),
      h("a", { class: "btn sm", href: "index.html", text: "Ke situs" }),
      h("button", { class: "btn sm", type: "button", text: "Keluar", onclick: function () { sessionStorage.removeItem(SES); (HOSTED ? Promise.resolve() : fetch("/api/admin/keluar", { credentials: "same-origin" })).then(function () { REAL = null; tampilMock = null; login(); }); } })
    ]));
    wrap.appendChild(h("p", { class: "ad-note", text: REAL ? "Sumber: database " + (HOSTED ? "Supabase" : "PostgreSQL lokal") + ", " + REAL.length + " peserta sungguhan. Peserta berlabel mockup hanya contoh untuk uji tampilan. Dashboard ini hanya membaca data dan tidak bisa mengubahnya." : "Database tidak terjangkau, jadi hanya tiga peserta contoh yang tampil." }));

    var I = semua.map(info), n = semua.length;
    var nPre = semua.filter(function (p) { return p.pre; }).length;
    var nMod = semua.filter(function (p) { return Object.keys(p.modul || {}).length === NM; }).length;
    var nPost = semua.filter(function (p) { return p.post; }).length;
    var nUm = semua.filter(function (p) { return p.umpan; }).length;

    /* angka ringkas dalam satu kotak */
    wrap.appendChild(h("section", { class: "ad-card ad-stat" }, [[n, "Peserta terdaftar"], [nPre, "Sudah tes awal"], [nMod, "Selesai semua modul"], [nPost, "Sudah tes akhir"], [nUm, "Kirim umpan balik"]]
      .map(function (t) { return h("div", {}, [h("b", { text: String(t[0]) }), h("span", { text: t[1] })]); })));

    /* pie chart */
    function hitung(fn, urut, nama) {
      var c = {}; semua.forEach(function (p) { var k = fn(p); if (k != null) c[k] = (c[k] || 0) + 1; });
      return urut.filter(function (k) { return c[k]; }).map(function (k) { return { k: nama ? nama[k] || k : k, n: c[k] }; });
    }
    var statusSel = [{ k: "Selesai", n: 0 }, { k: "Sedang belajar", n: 0 }, { k: "Baru daftar", n: 0 }];
    semua.forEach(function (p, i) { var x = I[i]; if (p.umpan) statusSel[0].n++; else if (x.m > 0 || p.pre) statusSel[1].n++; else statusSel[2].n++; });
    var pies = h("section", { class: "ad-card" }, [h("h2", { text: "Komposisi peserta" }), h("div", { class: "ad-pies" }, [
      donut("Status kursus", statusSel),
      donut("Latar belakang", hitung(function (p) { return p.daftar.latar; }, ["mahasiswa", "masyarakat", "lainnya"], LATAR)),
      donut("Status KIP Kuliah", hitung(function (p) { return p.daftar.status_kip; }, ["aktif", "pernah", "bukan", "tidak_tahu"], KIPS)),
      donut("Rencana tindakan setelah kursus", hitung(function (p) { return p.umpan ? p.umpan.lapor : null; }, D.umpan.akanLapor.o.concat(["Belum tahu"]).filter(function (v, i, a) { return a.indexOf(v) === i; })))
    ])]);
    wrap.appendChild(pies);

    /* grafik batang insight */
    var sel = semua.filter(function (p) { return p.pre && p.post; });
    var um = semua.filter(function (p) { return p.umpan; });
    var avgN = function (k) { return avg(um.map(function (p) { return p.umpan.nilai[k]; })); };
    var modSel = D.modul.map(function (m, i) { return { l: "Modul " + (i + 1), v: [semua.filter(function (p) { return p.modul && p.modul[m.id]; }).length] }; });
    var grafik = h("section", { class: "ad-card" }, [h("h2", { text: "Grafik insight" }), h("div", { class: "ad-grafik" }, [
      kolom("Skor tes per peserta (persen benar)", sel.slice(-8).map(function (p) { return { l: p.daftar.nama.replace("User ", ""), v: [p.pre.skor / p.pre.total * 100, p.post.skor / p.post.total * 100] }; }), ["Tes awal", "Tes akhir"], 100, ""),
      kolom("Penilaian peserta sendiri (skala 1 sampai 5)", um.length ? [{ l: "Paham awal", v: [avgN("paham_sebelum")] }, { l: "Paham akhir", v: [avgN("paham_sesudah")] }, { l: "Jelas", v: [avgN("kejelasan")] }, { l: "Berguna", v: [avgN("manfaat")] }] : [], ["Rata-rata"], 5, ""),
      kolom("Peserta yang menyelesaikan tiap modul", modSel, ["Peserta"], Math.max(n, 1), "")
    ])]);
    wrap.appendChild(grafik);

    /* insight otomatis: satu kotak */
    var li = [];
    if (sel.length) {
      var a = avg(sel.map(function (p) { return p.pre.skor / p.pre.total * 100; })), b = avg(sel.map(function (p) { return p.post.skor / p.post.total * 100; }));
      li.push("Rata-rata skor naik dari " + Math.round(a) + " persen di tes awal menjadi " + Math.round(b) + " persen di tes akhir, selisih " + Math.round(b - a) + " poin persentase (" + sel.length + " peserta menyelesaikan kedua tes).");
      var naikN = sel.filter(function (p) { return p.post.skor > p.pre.skor; }).length;
      li.push(naikN + " dari " + sel.length + " peserta skornya naik, " + (sel.length - naikN) + " tetap atau turun.");
    }
    if (n) {
      var belum = I.filter(function (x) { return x.pct < 100; });
      if (belum.length) li.push(belum.length + " peserta belum selesai. Yang paling tertinggal ada di tahap: " + belum.sort(function (x, y) { return x.pct - y.pct; })[0].tahap + ".");
      var tm = modSel.slice().sort(function (x, y) { return x.v[0] - y.v[0]; })[0];
      if (n > 1 && tm && tm.v[0] < n) li.push("Modul yang paling sedikit diselesaikan: " + tm.l + " (" + tm.v[0] + " dari " + n + " peserta).");
    }
    if (um.length) {
      li.push("Pemahaman menurut penilaian peserta sendiri naik dari " + f1(avgN("paham_sebelum")) + " ke " + f1(avgN("paham_sesudah")) + " (skala 1 sampai 5). Kejelasan materi " + f1(avgN("kejelasan")) + ", kegunaan " + f1(avgN("manfaat")) + ".");
      var cnt = {}; um.forEach(function (p) { cnt[p.umpan.lapor] = (cnt[p.umpan.lapor] || 0) + 1; });
      li.push("Rencana tindakan: " + Object.keys(cnt).map(function (k) { return k + " (" + cnt[k] + ")"; }).join(", ") + ".");
    }
    var lt = semua.reduce(function (z, p) { return [z[0] + (p.latihan ? p.latihan.benar : 0), z[1] + (p.latihan ? p.latihan.total : 0)]; }, [0, 0]);
    if (lt[1]) li.push("Ketepatan jawaban latihan di dalam modul " + Math.round(lt[0] / lt[1] * 100) + " persen (" + lt[0] + " dari " + lt[1] + ").");
    if (tampilMock) li.push("Angka di atas ikut menghitung peserta contoh. Matikan opsi di kanan atas untuk melihat data sungguhan saja.");
    wrap.appendChild(h("section", { class: "ad-card" }, [h("h2", { text: "Insight otomatis" }),
      li.length ? h("ol", { class: "ad-ins" }, li.map(function (t) { return h("li", { text: t }); })) : h("p", { class: "muted", text: "Belum cukup data untuk insight." })]));

    /* tabel progres */
    var tb = h("tbody");
    semua.forEach(function (p, i) {
      var x = I[i], d = p.daftar;
      tb.appendChild(h("tr", {}, [
        h("td", {}, [h("strong", { text: d.nama }), p.mock ? h("span", { class: "ad-lbl", text: "mockup" }) : null]),
        h("td", { text: (LATAR[d.latar] || d.latar) + ", " + (KIPS[d.status_kip] || d.status_kip) }),
        h("td", { class: "ad-pg" }, [cincin(x.pct), h("span", { class: "small", text: x.tahap })]),
        h("td", { text: x.m + " dari " + NM }),
        h("td", { text: p.pre ? p.pre.skor + "/" + p.pre.total : "-" }),
        h("td", { text: p.post ? p.post.skor + "/" + p.post.total : "-" }),
        h("td", { text: x.naik == null ? "-" : (x.naik > 0 ? "+" : "") + x.naik })
      ]));
    });
    if (!n) tb.appendChild(h("tr", {}, [h("td", { colspan: "7", text: "Belum ada peserta." })]));
    wrap.appendChild(h("section", { class: "ad-card" }, [h("h2", { text: "Progres tiap peserta" }), h("div", { class: "ad-tw" }, [h("table", { class: "ad-t" }, [
      h("thead", {}, [h("tr", {}, ["Peserta", "Latar belakang", "Progres (persen)", "Modul", "Tes awal", "Tes akhir", "Naik"].map(function (c) { return h("th", { text: c }); }))]), tb])])]));

    var kq = [];
    um.forEach(function (p) { if (p.umpan.kutip) ["paling_berguna", "komitmen", "saran"].forEach(function (k) { var t = (p.umpan.teks || {})[k]; if (t) kq.push(t); }); });
    var qs = h("section", { class: "ad-card" }, [h("h2", { text: "Jawaban teks yang boleh dikutip" }), h("p", { class: "small muted", text: "Hanya dari peserta yang mencentang izin kutip, tanpa nama." })]);
    if (kq.length) kq.forEach(function (t) { qs.appendChild(h("div", { class: "ad-q", text: t })); }); else qs.appendChild(h("p", { class: "muted", text: "Belum ada." }));
    wrap.appendChild(qs);
  }

  muat().then(function (st) { if (st === "ok") dash(); else login(); });
})();
