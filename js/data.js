/* Semua konten yang bisa berubah ada di sini. Perbarui file ini tiap ada aturan/kontak baru, lalu ubah `verified`.
   pri = dibaca langsung dari dokumen resmi; sek = berita/laporan sekunder (cek lagi); unv = belum terverifikasi. */
window.KIP = {
  verified: "22 November 2026",
  klaster: [
    { id: 1, bulan: 800000 }, { id: 2, bulan: 950000 }, { id: 3, bulan: 1100000 },
    { id: 4, bulan: 1250000 }, { id: 5, bulan: 1400000 }
  ],

  /* ---------- Cek Hak ---------- */
  cek: [
    { id: "setor", sev: "bad", q: "Pihak kampus meminta sebagian atau seluruh biaya hidup (uang saku) yang masuk ke rekeningmu disetor atau ditransfer kembali?",
      why: "Biaya hidup adalah hakmu secara utuh. Kampus tidak boleh memotongnya untuk alasan apa pun.",
      ref: "SE LLDIKTI IV 17 Nov 2026, poin 3a, Permendiktisaintek 2/2026 Pasal 25 huruf c" },
    { id: "atm", sev: "bad", q: "Buku tabungan atau kartu ATM rekening KIP-mu dipegang atau disimpan kampus atau pihak lain?",
      why: "Kamu berhak menguasai sendiri rekeningmu. Kampus tidak boleh menyimpan buku tabungan atau kartu ATM.",
      ref: "SE LLDIKTI IV poin 3b, Permendiktisaintek 2/2026 Pasal 25 huruf d" },
    { id: "selisih", sev: "bad", q: "Kamu diminta membayar biaya pendidikan tambahan, misalnya selisih SPP/UKT, uang gedung, uang pangkal, atau dana pengembangan?",
      why: "Biaya pendidikan sudah dibayar pemerintah langsung ke kampus. Kampus dilarang memungut uang gedung/pangkal atau dana pengembangan, dan tidak boleh memungut selisih SPP/UKT dari penerima.",
      ref: "SE LLDIKTI IV poin 2 dan 5, Permendiktisaintek 2/2026 Pasal 25 huruf b, Pakta Integritas PTS (komitmen 3)" },
    { id: "akademik", sev: "bad", q: "Kamu diminta membayar biaya UTS/UAS, praktikum, bimbingan skripsi, seminar, sidang, atau biaya fasilitas?",
      why: "Biaya operasional pendidikan yang berkaitan langsung dengan pembelajaran sudah ditanggung bantuan biaya pendidikan.",
      ref: "SE LLDIKTI IV poin 2" },
    { id: "tunggakan", sev: "bad", q: "Dana biaya hidupmu dipotong untuk menutup tunggakan atau kewajiban lain di kampus?",
      why: "Tunggakan bukan alasan memotong biaya hidup. Pemotongan oleh pihak mana pun, termasuk kampus, tidak diperkenankan.",
      ref: "SE LLDIKTI IV poin 3a" },
    { id: "mahar", sev: "bad", q: "Kamu diminta membayar atau 'berterima kasih' supaya diterima atau dipertahankan sebagai penerima KIP Kuliah?",
      why: "Pendaftaran KIP Kuliah tidak dikenakan biaya. Permintaan uang untuk 'meloloskan' penerima patut dicurigai sebagai pungutan liar atau penipuan.",
      ref: "Panduan & FAQ kip-kuliah.kemdiktisaintek.go.id (pendaftaran tidak berbayar)" },
    { id: "luar", sev: "warn", q: "Kamu diminta membayar biaya wisuda, jas almamater/baju praktikum, asrama, atau biaya pendukung magang/PKL/KKN (transport, konsumsi, seragam kegiatan, pemondokan)?",
      why: "Komponen ini tidak dicakup bantuan biaya pendidikan KIP Kuliah, jadi kampus boleh membebankannya, tetapi harus mempertimbangkan kemampuan ekonomimu. Tanyakan rincian dan keringanan secara tertulis.",
      ref: "SE LLDIKTI IV poin 4" },
    { id: "tekanan", sev: "bad", q: "Kamu merasa ditekan, diancam, atau dipersulit (misalnya diancam dicoret) karena menolak membayar atau bertanya?",
      why: "Tekanan dalam bentuk apa pun termasuk hal yang bisa kamu laporkan. Catat tanggal, pihak, dan kata-katanya.",
      ref: "SE LLDIKTI IV poin 6" }
  ],

  /* ---------- Kanal lapor ---------- */
  kanal: {
    lldikti4: { nama: "LLDIKTI Wilayah IV (Jawa Barat & Banten)", level: "pri", items: [
      { l: "WhatsApp/telepon Humas", v: "0822-4412-1226", href: "https://wa.me/6282244121226", src: "SE 17 Nov 2026 poin 6a" },
      { l: "Tim Kerja Data, Informasi, dan Pembiayaan Pendidikan", v: "0851-1990-0791", href: "https://wa.me/6285119900791", src: "SE 17 Nov 2026 poin 6b" },
      { l: "Formulir khusus KIP Kuliah", v: "beasiswa.lldikti4.id/pengaduan", href: "https://beasiswa.lldikti4.id/pengaduan", src: "Halaman diperiksa 22 Nov 2026: wajib nama, telepon, email, dan satu file PDF bukti maks. 10 MB" },
      { l: "Aduan dengan tiket pelacakan", v: "aduan.lldikti4.id", href: "http://aduan.lldikti4.id", src: "Halaman diperiksa 22 Nov 2026: ada kategori KIP Kuliah dan pelacakan tiket (ID + email)" }
    ], plus: "Surat edaran menyatakan setiap laporan ditindaklanjuti dan identitas pelapor dijaga.", minus: "Tidak ada batas waktu tanggapan yang tertulis. Pada tiga kanal, anonimitas penuh tidak dinyatakan." },
    ombudsman: { nama: "Ombudsman RI", level: "pri", items: [
      { l: "Telepon", v: "137", href: "tel:137", src: "ombudsman.go.id" },
      { l: "Formulir pengaduan umum", v: "simpel4.ombudsman.go.id/lapor-ombudsman", href: "https://simpel4.ombudsman.go.id/lapor-ombudsman", src: "ombudsman.go.id" },
      { l: "Cek status laporan", v: "data.ombudsman.go.id/data-laporan-masyarakat", href: "https://data.ombudsman.go.id/data-laporan-masyarakat/", src: "ombudsman.go.id" }
    ], plus: "Mengawasi maladministrasi pelayanan publik. Ombudsman perwakilan daerah menyatakan identitas pelapor dapat dirahasiakan (sumber: rilis Ombudsman NTT).", minus: "Formulir menanyakan apakah kamu sudah melapor ke instansi terlapor. Estimasi waktu proses tidak tertulis di halaman yang diperiksa." },
    kpk: { nama: "KPK", level: "sek", items: [
      { l: "Call center", v: "198", href: "tel:198", src: "Sumber sekunder, cek kpk.go.id" },
      { l: "Sistem pengaduan online", v: "kws.kpk.go.id", href: "https://kws.kpk.go.id", src: "Sumber sekunder, cek kpk.go.id" },
      { l: "Email", v: "pengaduan@kpk.go.id", href: "mailto:pengaduan@kpk.go.id", src: "Sumber sekunder, cek kpk.go.id" }
    ], plus: "Cocok bila ada dugaan suap, jual-beli kuota, atau pungutan terorganisasi bernilai besar.", minus: "Fokus pada dugaan korupsi, bukan pemulihan hak individu. Biasanya perlu bukti awal." },
    lapor: { nama: "LAPOR! (SP4N)", level: "sek", items: [
      { l: "Situs", v: "lapor.go.id", href: "https://www.lapor.go.id", src: "Sempat dalam pemeliharaan 20-23 Nov 2026. Fitur anonim/rahasia dari sumber sekunder, cek lagi" }
    ], plus: "Menyediakan opsi anonim dan rahasia serta kode pelacakan (menurut sumber sekunder).", minus: "Belum jelas apakah ada kategori khusus KIP Kuliah." },
    helpdesk: { nama: "Helpdesk KIP Kuliah (Kemdiktisaintek)", level: "unv", items: [
      { l: "Situs resmi", v: "kip-kuliah.kemdiktisaintek.go.id", href: "https://kip-kuliah.kemdiktisaintek.go.id", src: "FAQ menyebut Helpdesk sebagai kanal aduan resmi, nomor/email tidak ditemukan di beranda" }
    ], plus: "Disebut kanal resmi di FAQ panduan.", minus: "Kontak langsung belum ditemukan pada halaman yang diperiksa." }
  },

  /* ---------- Pakta Integritas (lampiran SE LLDIKTI IV No. 5269/LL4/BP/2026) ---------- */
  pakta: [
    "Tidak mengusulkan penerima PIP Pendidikan Tinggi yang fiktif.",
    "Melindungi sepenuhnya hak mahasiswa menerima biaya hidup: tidak melakukan pungutan dan/atau pemotongan atau mengambil paksa biaya hidup.",
    "Tidak melakukan pungutan biaya pendidikan terhadap mahasiswa penerima.",
    "Tidak menyimpan atau mengambil buku tabungan dan/atau kartu ATM mahasiswa penerima.",
    "Bertanggung jawab atas kebenaran dan validitas informasi yang disampaikan.",
    "Bertanggung jawab penuh atas aktivitas kuliah mahasiswa yang dilaporkan di PDDikti dan dapat dibuktikan sejak semester pertama sampai lulus.",
    "Bersedia mengembalikan biaya pendidikan dan biaya hidup ke Kas Negara bila kemudian ditemukan penerima fiktif yang tidak memenuhi syarat.",
    "Bersedia menanggung biaya hidup dan biaya pendidikan penerima yang lalai dilaporkan dua semester berturut-turut di PDDikti.",
    "Bersikap kooperatif terhadap pemeriksaan auditor internal maupun eksternal di lingkungan Kemdiktisaintek.",
    "Bersedia mematuhi seluruh ketentuan dalam Keputusan Sekjen Kemdiktisaintek Nomor 7/A/KEP/2025 tentang Petunjuk Pelaksanaan PIP Pendidikan Tinggi."
  ],

  /* ---------- Data & fakta ---------- */
  laporan2025: [
    { k: "Pemotongan biaya hidup", v: 23 }, { k: "Pungutan selisih biaya pendidikan", v: 23 },
    { k: "Buku/ATM dipegang kampus", v: 14 }, { k: "Penerima tidak layak", v: 14 },
    { k: "Biaya lain-lain", v: 9 }, { k: "Lain-lain", v: 9 },
    { k: "Dana tidak dikembalikan", v: 4 }, { k: "Intimidasi", v: 4 }
  ],
  fakta: [
    { n: "1.053.851", t: "penerima KIP Kuliah 2025 di 516 kota", lv: "sek", src: "ANTARA (data Kemdiktisaintek)", href: "https://www.antaranews.com/berita/5563633/kip-kuliah-2025-jangkau-1053851-penerima-di-516-kota-indonesia" },
    { n: "Rp15,32 T", t: "anggaran KIP Kuliah 2026, sasaran 1.047.221 mahasiswa", lv: "sek", src: "RRI", href: "https://rri.co.id/semarang/info-kementerian/2211631/anggaran-kip-kuliah-2026-naik-jadi-rp1532-triliun-sasar-jutaan-mahasiswa" },
    { n: "Rp800 rb - 1,4 jt", t: "biaya hidup per bulan menurut 5 klaster wilayah, dibayar sekali per semester", lv: "pri", src: "Kajian KPK 2025, hlm. 7", href: "https://cms.kpk.go.id/storage/9733/KAJIAN-POTENSI-KORUPSI-PADA-PROGRAM-INDONESIA-PINTAR.pdf" },
    { n: "30,2%", t: "porsi kuota jalur pemangku kepentingan 2024, padahal batas yang diatur 20%", lv: "pri", src: "Kajian KPK 2025, hlm. 11", href: "https://cms.kpk.go.id/storage/9733/KAJIAN-POTENSI-KORUPSI-PADA-PROGRAM-INDONESIA-PINTAR.pdf" },
    { n: "50%", t: "kampus sampel KPK yang melakukan kunjungan lapangan saat verifikasi", lv: "pri", src: "Kajian KPK 2025, hlm. 34", href: "https://cms.kpk.go.id/storage/9733/KAJIAN-POTENSI-KORUPSI-PADA-PROGRAM-INDONESIA-PINTAR.pdf" },
    { n: "Rp20,78 M", t: "nilai kerugian negara dalam satu perkara dugaan pungutan biaya hidup KIP di Bandung (status per rilis Mei 2025: penyerahan tahap 2, putusan belum kami temukan)", lv: "pri", src: "Kejari Kota Bandung", href: "https://kejari-bandung.kejaksaan.go.id/berita/s/tahap-2-dugaan-tindak-pidana-korupsi-stia-bagasasi-bandung-df633" }
  ],

  /* ---------- Dasar hukum ---------- */
  hukum: [
    { t: "Permendiktisaintek No. 2 Tahun 2026 tentang PIP Pendidikan Tinggi", lv: "pri", meta: "Ditetapkan 18 Feb 2026, diundangkan 19 Feb 2026 (BN 2026 No. 117)",
      pts: ["Pasal 4(1): PIP Dikti adalah program bantuan sosial.", "Pasal 3 huruf d: asas transparan, keterbukaan informasi seluas-luasnya melalui media yang mudah diakses.", "Pasal 20(3): bantuan biaya hidup disalurkan ke rekening penerima.", "Pasal 25: perguruan tinggi wajib memastikan tidak ada pungutan biaya pendidikan, tidak ada pemotongan biaya hidup, dan rekening biaya hidup dikuasai mahasiswa.", "Pasal 26: sanksi administratif bagi PT berupa teguran tertulis, pengembalian biaya pendidikan dan/atau biaya hidup, dan pengurangan atau penghentian kuota. Tata cara sanksi ditetapkan Sekjen."],
      gap: "Peraturan ini tidak memuat pasal tentang mekanisme pengaduan, perlindungan pelapor, atau batas waktu tindak lanjut.",
      href: "https://peraturan.go.id/files/permendiktisaintek-no-2-tahun-2026.pdf" },
    { t: "Surat Edaran LLDIKTI Wilayah IV No. 14257/LL4/BP/2026 (17 Nov 2026)", lv: "pri", meta: "Hak dan ketentuan pembiayaan bagi mahasiswa penerima KIP Kuliah 2026",
      pts: ["Poin 2: tidak dibebani biaya tambahan terkait operasional pendidikan (UTS/UAS, praktikum, KKN, bimbingan skripsi, seminar, sidang, fasilitas, uang gedung/pangkal).", "Poin 3: berhak menerima biaya hidup utuh tanpa pemotongan, dan menguasai rekening sendiri.", "Poin 4: komponen yang tidak dicakup (biaya pendukung magang/PKL/KKN, asrama, wisuda, jas almamater/baju praktikum, biaya pribadi) dibebankan dengan mempertimbangkan kemampuan ekonomi.", "Poin 5: berhak menolak pungutan di luar poin 4 dan meminta pengembalian jika sudah dipungut.", "Poin 6: hubungi kanal LLDIKTI IV bila ada pungutan, pemotongan, atau tekanan, identitas pelapor dijaga."],
      gap: "Surat ini merujuk Kepsesjen 147/A/KEP/2026 sebagai juknis, salinannya belum kami temukan, jadi nomor itu belum kami verifikasi.",
      href: "https://lldikti4.kemdiktisaintek.go.id/wp-content/uploads/2026/11/3.-Surat-Edaran-tentang-Hak-dan-Ketentuan-Pembiayaan-bagi-mahasiswa-KIP-K.pdf" },
    { t: "Lampiran SE LLDIKTI IV No. 5269/LL4/BP/2026 (29 Jun 2026): Pakta Integritas PTS", lv: "pri", meta: "Format pakta yang diminta dari PTS saat mengajukan usulan kuota 2026",
      pts: ["Berisi 10 komitmen PTS (lihat bagian Pakta Integritas).", "Ini format yang diminta LLDIKTI IV. Apakah kampusmu sudah menandatanganinya, tanyakan ke kampus."],
      gap: "", href: "https://lldikti4.kemdiktisaintek.go.id/wp-content/uploads/2026/06/Usulan-Kuota-KIP-2026.pdf" },
    { t: "UU 31/2014 (perlindungan saksi dan korban), Pasal 10", lv: "sek", meta: "Dibahas di jurnal dan Hukumonline",
      pts: ["Menurut LPSK, pelapor tidak dapat dituntut pidana maupun perdata atas laporan yang disampaikan.", "Sebagian kajian menilai perlindungan ini tidak mutlak. Tulis laporan berdasarkan fakta yang kamu alami."],
      gap: "Bukan nasihat hukum. Cek teks resmi di peraturan.go.id.", href: "https://peraturan.go.id/files/uu31-2014bt.pdf" },
    { t: "SDGs 16 (PBB)", lv: "pri", meta: "sdgs.un.org/goals/goal16",
      pts: ["16.5: kurangi korupsi dan suap dalam segala bentuknya.", "16.6: kembangkan lembaga yang efektif, akuntabel, dan transparan di semua tingkat.", "16.7: pastikan pengambilan keputusan yang responsif, inklusif, partisipatif, dan representatif."],
      gap: "Website ini berkontribusi pada 16.6 dan 16.7, dan secara tidak langsung pada 16.5.", href: "https://sdgs.un.org/goals/goal16" }
  ],

  /* ---------- Mode Sosialisasi: pra/pasca tes ---------- */
  tes: [
    { q: "Biaya hidup KIP Kuliah boleh dipotong kampus untuk menutup tunggakan.", o: ["Boleh jika mahasiswa setuju", "Tidak boleh dengan alasan apa pun", "Boleh maksimal 10%"], a: 1 },
    { q: "Siapa yang boleh memegang buku tabungan dan kartu ATM rekening KIP?", o: ["Bagian keuangan kampus", "Dosen wali", "Mahasiswa penerima sendiri"], a: 2 },
    { q: "Biaya wisuda termasuk yang dicakup bantuan biaya pendidikan KIP Kuliah?", o: ["Ya, dicakup penuh", "Tidak dicakup, tetapi pembebanannya harus mempertimbangkan kemampuan ekonomi", "Dilarang ada biaya wisuda sama sekali"], a: 1 },
    { q: "Kamu sudah terlanjur dipungut biaya operasional pendidikan. Apa hakmu?", o: ["Tidak ada, sudah terlanjur", "Meminta pengembalian dari perguruan tinggi", "Meminta kampus menghapus status KIP"], a: 1 },
    { q: "Kampus tidak menerima penolakanmu atas pungutan. Ke mana kamu bisa menghubungi lebih dulu?", o: ["LLDIKTI wilayah kampusmu", "Akun media sosial pribadi dosen", "Tidak perlu ke mana-mana"], a: 0 }
  ]
  ,

  /* ---------- Pengelola situs (ISI OLEH MANUSIA, jangan dikarang) ---------- */
  pengelola: { kelompok: "", penanggungJawab: "", kontak: "", tahunMulai: "2026" },

  /* ---------- Situs dan ajakan bagikan ---------- */
  /* url: isi alamat publikasi (mis. GitHub Pages). Kosong = pakai alamat halaman yang sedang dibuka. */
  situs: {
    url: "",
    ajakan: "Biaya hidup KIP Kuliah harus utuh sampai ke rekeningmu. Cek hakmu dan pelajari jalur lapor di KIP Aman (alat bantu mahasiswa, bukan situs resmi).",
    tagar: "#SDGS16 #kampusberdampak"
  },

  /* ---------- Survei kelompok (tautan Google Form) ---------- */
  /* Isi url dengan tautan Google Form. Kosong = tampil pemberitahuan "belum tersedia". */
  survei: {
    url: "",
    catatan: "Survei bersifat anonim: tidak menanyakan nama. Hasil hanya dipakai sebagai gambaran awal untuk tugas kuliah, bukan data representatif."
  },

  /* ---------- Wizard beranda: "Apa yang terjadi padamu?" ---------- */
  /* ke: rute tujuan. isi: id pertanyaan Cek Hak yang langsung dijawab "ya". */
  wizard: [
    { id: "potong", ikon: "money", t: "Biaya hidupku dipotong atau diminta disetor kembali", d: "Mulai dari Cek Hak, jawaban pertama sudah terisi.", ke: "cek/cek", isi: ["setor"] },
    { id: "atm", ikon: "card", t: "ATM atau buku tabunganku dipegang kampus", d: "Mulai dari Cek Hak, jawaban pertama sudah terisi.", ke: "cek/cek", isi: ["atm"] },
    { id: "bayar", ikon: "alert", t: "Aku diminta bayar di luar ketentuan", d: "Mulai dari Cek Hak, jawaban pertama sudah terisi.", ke: "cek/cek", isi: ["selisih"] },
    { id: "tahu", ikon: "book", t: "Aku hanya ingin tahu hakku", d: "Ikuti kursus singkat 20 menit, lalu simpan Kartu Hakmu.", ke: "kursus", isi: [] }
  ],

  /* ---------- Kartu Hakmu (cetak satu halaman) ---------- */
  kartu: {
    judul: "Kartu Hakmu: penerima KIP Kuliah",
    hak: [
      "Menerima biaya hidup secara utuh, tanpa pemotongan oleh pihak mana pun (SE LLDIKTI IV poin 3a).",
      "Menguasai sendiri rekening dan kartu ATM. Kampus tidak boleh menyimpan buku tabungan atau ATM (poin 3b).",
      "Tidak dibebani uang gedung/pangkal, biaya UTS/UAS, praktikum, bimbingan skripsi, seminar, dan sidang (poin 2).",
      "Menolak pungutan di luar komponen yang dikecualikan, dan meminta pengembalian jika sudah dipungut (poin 5)."
    ],
    langkah: [
      "Tolak dengan sopan dan minta dasar aturannya secara tertulis.",
      "Simpan bukti: tangkapan layar chat, bukti transfer, foto surat atau kuitansi, catatan tanggal dan pihak.",
      "Laporkan lewat kanal di bawah dan catat nomor tiket. Tidak ada batas waktu tanggapan resmi yang tertulis."
    ]
  },

  /* ---------- Butir belum terverifikasi (dari Riset_Website_KIP_Aman.md bagian 7) ---------- */
  /* tampil:true = ditampilkan di situs dengan badge. tampil:false = hanya catatan pengelola, tidak ditampilkan. */
  /* Saat sebuah butir sudah diverifikasi: ubah status menjadi "ok", isi sumber, dan perbarui `verified` di atas. */
  belumVerifikasi: [
    { id: 1, tampil: true, status: "unv", butir: "Nomor Kepsesjen 147/A/KEP/2026 (juknis yang dirujuk SE LLDIKTI IV 17 Nov 2026) dan hubungannya dengan 7/A/KEP/2025", catatan: "Salinannya belum ditemukan. Jangan dikutip sebagai fakta." },
    { id: 2, tampil: true, status: "unv", butir: "Tabel klaster biaya hidup per kota", catatan: "Situs memakai lima besaran klaster saja. Cek klastermu di SK penetapan, bukan dari situs ini." },
    { id: 3, tampil: true, status: "unv", butir: "Nomor WhatsApp Ombudsman RI", catatan: "Tidak ditampilkan. Pakai telepon 137 atau formulir resmi." },
    { id: 4, tampil: true, status: "unv", butir: "Status formulir beasiswa.lldikti4.id (footer halaman tertulis 2023)", catatan: "Belum diuji apakah masih dipantau. Hubungi LLDIKTI IV untuk memastikan." },
    { id: 5, tampil: true, status: "unv", butir: "Kontak resmi Kemahasiswaan Telkom University untuk KIP-K", catatan: "Belum ditemukan, tidak ditampilkan. Tanyakan langsung ke kampus." },
    { id: 6, tampil: false, status: "unv", butir: "Kasus dugaan di dua kampus lain yang hanya punya satu sumber", catatan: "Tidak dipakai sampai ada sumber kedua. Detail ada di Riset_Website_KIP_Aman.md." },
    { id: 7, tampil: false, status: "unv", butir: "Klaim satu mahasiswa pelapor jadi tersangka, dan satu nomor permen yang kementeriannya tidak cocok", catatan: "Jangan dipakai." },
    { id: 8, tampil: true, status: "sek", butir: "Angka 23% pada distribusi laporan PPAPT 2025", catatan: "Porsi kategori dalam daftar laporan, penyebutnya tidak diketahui. Bukan persentase kampus yang memotong." },
    { id: 9, tampil: true, status: "sek", butir: "Angka 11 dari 16 perguruan tinggi bermasalah di kajian KPK", catatan: "Dokumen KPK tidak konsisten (11 dari 15 pada kesimpulan). Situs ini tidak memakai angka tersebut." },
    { id: 10, tampil: false, status: "sek", butir: "Dokumen KPK bertanda distribusi terbatas", catatan: "Kutip secukupnya dengan atribusi." },
    { id: 11, tampil: true, status: "unv", butir: "wbs.kemdiktisaintek.go.id", catatan: "Gagal dibuka (galat sertifikat) saat diperiksa. Tidak dicantumkan sebagai kanal." },
    { id: 12, tampil: true, status: "sek", butir: "Fitur anonim dan rahasia di LAPOR!", catatan: "Dari sumber sekunder, sempat pemeliharaan 20-23 Nov 2026. Cek langsung di situsnya." }
  ],

  /* ---------- Data contoh Mode Demo (FIKTIF, hanya untuk screen recording) ---------- */
  demo: {
    cek: { setor: "ya", atm: "tidak", selisih: "ya", akademik: "tidak", tunggakan: "tidak", mahar: "tidak" },
    hitung: { klaster: "3", bulan: 6, terima: 5600000, pungut: 1000000 },
    bukti: { kampus: "Kampus Contoh (FIKTIF)", tgl: "12 Oktober 2026 (contoh)", pihak: "Staf bagian keuangan (contoh)", nominal: "Rp1.000.000 (contoh)", kron: "CONTOH FIKTIF untuk demo.\n1. Seminggu setelah dana masuk, staf mengirim pesan meminta transfer Rp1.000.000 ke rekening kegiatan.\n2. Permintaan disampaikan lewat chat grup angkatan.\n3. Saya menolak dan menyimpan tangkapan layarnya.", harap: "Pengembalian dana dan penghentian pungutan (contoh)" },
    pelacak: [ { kanal: "LLDIKTI IV (formulir KIP)", tiket: "CONTOH-0001", daysAgo: 16, status: "Menunggu", cat: "Data contoh fiktif untuk demo" } ],
    templat: { nama: "Nama Contoh", npm: "0000000000", kampus: "Kampus Contoh (FIKTIF)", ringkas: "diminta menyetor Rp1.000.000 dari biaya hidup pada 12 Oktober 2026 (contoh)" }
  }
};
