/* Isi Kursus Singkat KIP Aman. Semua materi diambil dari js/data.js dan Riset_Website_KIP_Aman.md.
   Jangan menambah angka, nama, atau aturan yang tidak ada di dua sumber itu.
   Jenis layar: teks, poin, kartu, pilah, cocok, cek, cerita, catat. */
window.KIPKURSUS = {
  versi: "1.0",
  menit: 20,

  /* Soal yang sama dipakai sebelum dan sesudah kursus, supaya selisihnya terukur. */
  tes: [
    { q: "Biaya hidup KIP Kuliah boleh dipotong kampus untuk menutup tunggakan.",
      o: ["Boleh jika mahasiswa setuju", "Tidak boleh dengan alasan apa pun", "Boleh maksimal 10 persen"], a: 1 },
    { q: "Kampus tidak menerima penolakanmu atas pungutan. Ke mana kamu bisa menghubungi lebih dulu?",
      o: ["LLDIKTI wilayah kampusmu", "Akun media sosial pribadi dosen", "Tidak perlu ke mana-mana"], a: 0 },
    { q: "Bukti seperti apa yang paling berguna saat melapor?",
      o: ["Cerita lisan dari ingatan", "Tangkapan layar permintaan, bukti transfer, dan catatan tanggal serta pihaknya", "Pendapat teman satu angkatan"], a: 1 }
  ],

  /* ---------- Lima modul ---------- */
  modul: [
    {
      id: "hak", ikon: "shield", judul: "Uangmu, hakmu", menit: 4,
      ringkas: "Dua kantong KIP Kuliah dan empat hak yang melekat padamu.",
      layar: [
        { k: "teks", t: "KIP Kuliah punya dua kantong",
          d: "Kantong pertama adalah bantuan biaya pendidikan. Uang ini tidak lewat tanganmu, melainkan dibayar pemerintah langsung ke kampus untuk menutup biaya kuliahmu. Kantong kedua adalah bantuan biaya hidup. Uang ini disalurkan ke rekening atas namamu sendiri.",
          ref: "Permendiktisaintek 2/2026 Pasal 20 ayat (3)" },
        { k: "poin", t: "Kenapa pembagian ini penting",
          li: [
            "Kalau kampus menagihmu biaya kuliah, berarti ada yang keliru. Biaya itu sudah dibayar dari kantong pertama.",
            "Kalau ada yang meminta sebagian biaya hidup disetor kembali, itu memotong kantong kedua, dan kantong kedua adalah hakmu utuh.",
            "KIP Kuliah adalah program bantuan sosial, bukan pinjaman dan bukan jasa yang perlu dibalas."
          ], ref: "Permendiktisaintek 2/2026 Pasal 4 ayat (1) dan Pasal 25" },
        { k: "pilah", t: "Coba pilah sendiri",
          d: "Enam biaya di bawah. Mana yang sudah ditanggung bantuan biaya pendidikan, dan mana yang memang di luar cakupan KIP Kuliah? Ketuk satu biaya, lalu pilih keranjangnya.",
          kel: [{ id: "in", nama: "Sudah ditanggung", gaya: "ok" }, { id: "out", nama: "Di luar cakupan", gaya: "warn" }],
          items: [
            { t: "SPP atau UKT semesteran", kel: "in", fb: "Biaya pendidikan dibayar pemerintah langsung ke kampus, jadi kamu tidak membayar selisihnya." },
            { t: "Uang gedung atau uang pangkal", kel: "in", fb: "Kampus dilarang memungut uang gedung, uang pangkal, atau dana pengembangan dari penerima." },
            { t: "Biaya sidang skripsi dan seminar", kel: "in", fb: "Bimbingan skripsi, seminar, dan sidang termasuk yang disebut dilarang dibebankan." },
            { t: "Biaya praktikum, UTS, dan UAS", kel: "in", fb: "Ini biaya operasional pendidikan yang berkaitan langsung dengan pembelajaran." },
            { t: "Biaya wisuda", kel: "out", fb: "Tidak dicakup, jadi kampus boleh membebankannya. Tetapi kampus harus mempertimbangkan kemampuan ekonomimu." },
            { t: "Jas almamater dan baju praktikum", kel: "out", fb: "Sama seperti wisuda dan asrama, ini di luar cakupan. Kamu masih boleh meminta keringanan secara tertulis." }
          ], ref: "SE LLDIKTI IV 17 Nov 2026 poin 2 dan poin 4" },
        { k: "kartu", t: "Empat hak yang melekat padamu",
          d: "Ketuk tiap kartu untuk melihat dasarnya.",
          items: [
            { t: "Biaya hidup utuh", d: "Kamu menerima biaya hidup secara utuh, tanpa pemotongan oleh pihak mana pun, termasuk kampus.", ref: "SE LLDIKTI IV poin 3a" },
            { t: "Rekening di tanganmu", d: "Kamu menguasai sendiri rekening dan kartu ATM. Kampus tidak boleh menyimpan buku tabungan atau ATM-mu.", ref: "SE LLDIKTI IV poin 3b, Permendiktisaintek 2/2026 Pasal 25 huruf d" },
            { t: "Bebas biaya operasional", d: "Kamu tidak dibebani uang gedung atau pangkal, biaya UTS dan UAS, praktikum, bimbingan skripsi, seminar, dan sidang.", ref: "SE LLDIKTI IV poin 2" },
            { t: "Menolak dan meminta kembali", d: "Kamu berhak menolak pungutan di luar komponen yang dikecualikan, dan meminta pengembalian jika sudah terlanjur dipungut.", ref: "SE LLDIKTI IV poin 5" }
          ] },
        { k: "cek", q: "Kampus memberi tahu bahwa biaya hidupmu akan ditahan dulu sampai tunggakan semester lalu lunas. Menurut yang baru kamu pelajari, bagaimana?",
          o: [
            { t: "Boleh, karena tunggakan memang kewajibanku.", ok: false, fb: "Tunggakan bukan alasan yang sah. Biaya hidup diterima utuh tanpa pemotongan oleh pihak mana pun." },
            { t: "Tidak boleh. Tunggakan bukan alasan memotong biaya hidup.", ok: true, fb: "Tepat. Dua hal ini terpisah, dan pemotongan tidak diperkenankan dengan dalih apa pun." },
            { t: "Boleh kalau aku menandatangani persetujuan.", ok: false, fb: "Persetujuanmu tidak membuat pemotongan menjadi sah. Larangannya tidak bergantung pada izin penerima." }
          ], ref: "SE LLDIKTI IV poin 3a" },
        { k: "catat", t: "Satu angka untuk dipegang",
          d: "Biaya hidup berada pada kisaran Rp800.000 sampai Rp1.400.000 per bulan menurut lima klaster wilayah, dan dibayarkan sekali per semester. Besaran klastermu sendiri harus kamu cek di SK penetapan, bukan dari situs ini.",
          ref: "Kajian KPK 2025, halaman 7" }
      ]
    },

    {
      id: "pungutan", ikon: "alert", judul: "Kenali pungutan yang tidak sah", menit: 4,
      ringkas: "Delapan pola yang paling sering muncul, dan bedanya dengan wilayah abu-abu.",
      layar: [
        { k: "teks", t: "Tidak semua tagihan itu pungutan liar",
          d: "Ada tiga golongan. Pertama, yang jelas dilarang, misalnya pemotongan biaya hidup dan uang gedung. Kedua, wilayah abu-abu, yaitu biaya di luar cakupan KIP seperti wisuda dan asrama, yang boleh ditagih tetapi harus memperhatikan kemampuan ekonomimu. Ketiga, tekanan dan ancaman, yang selalu bisa kamu laporkan apa pun bentuknya.",
          ref: "SE LLDIKTI IV poin 2, 4, 5, dan 6" },
        { k: "pilah", t: "Delapan situasi, dua keranjang",
          d: "Baca tiap situasi, lalu tentukan apakah itu jelas dilanggar atau masuk wilayah abu-abu.",
          kel: [{ id: "bad", nama: "Jelas dilarang", gaya: "bad" }, { id: "warn", nama: "Abu-abu, minta keringanan", gaya: "warn" }],
          dariCek: true },
        { k: "teks", t: "Pola yang paling sering dilaporkan",
          d: "Dalam daftar laporan yang kami rangkum, dua kategori terbanyak adalah pemotongan biaya hidup dan pungutan selisih biaya pendidikan. Menyusul buku tabungan atau ATM yang dipegang kampus. Angka ini adalah porsi kategori dalam daftar laporan, bukan persentase kampus yang memotong.",
          ref: "Lihat bagian Data dan fakta di situs ini" },
        { k: "cek", q: "Bagian keuangan meminta semua penerima KIP menyerahkan buku tabungan dan ATM supaya pencairan lebih mudah dan aman. Apa yang paling tepat?",
          o: [
            { t: "Serahkan, karena alasannya masuk akal dan demi keamanan.", ok: false, fb: "Alasan kemudahan tidak mengubah aturannya. Kampus tidak diperkenankan menyimpan buku tabungan atau ATM penerima." },
            { t: "Tolak menyerahkan, dan jelaskan bahwa rekening harus kamu kuasai sendiri.", ok: true, fb: "Tepat. Ini hak yang tertulis dalam surat edaran dan dalam peraturan menteri." },
            { t: "Serahkan, tetapi minta kuitansi penerimaan.", ok: false, fb: "Kuitansi tidak mengubah fakta bahwa penyimpanan oleh kampus dilarang." }
          ], ref: "SE LLDIKTI IV poin 3b, Permendiktisaintek 2/2026 Pasal 25 huruf d" },
        { k: "catat", t: "Kalau kampus menolak memberi dasar tertulis",
          d: "Itu sendiri sudah pantas dicatat. Permintaan yang sah biasanya punya dasar yang bisa ditunjukkan. Simpan pesan atau surat permintaannya, lalu lanjut ke modul berikutnya untuk berlatih mengambil keputusan.",
          ref: "" }
      ]
    },

    {
      id: "simulasi", ikon: "quiz", judul: "Simulasi, kamu yang memilih", menit: 5,
      ringkas: "Tiga cerita bercabang. Setiap pilihan punya akibat, lalu kamu memilih lagi.",
      layar: [
        { k: "teks", t: "Sekarang giliranmu memutuskan",
          d: "Tiga cerita berikut mengikuti pola laporan nyata, tanpa nama kampus atau orang. Pilihanmu akan berlanjut ke babak kedua, jadi kamu bisa melihat akibat dari tiap keputusan. Tidak ada nilai yang dikirim ke siapa pun dari layar ini." },
        { k: "cerita", judul: "Permintaan setoran",
          babak: [
            { s: "Seminggu setelah biaya hidup masuk, staf kampus mengirim pesan di grup angkatan: \"Mohon transfer Rp1.000.000 ke rekening kegiatan kemahasiswaan. Semua penerima KIP ikut.\"",
              o: [
                { t: "Transfer saja supaya tidak ada masalah.", ok: false, fb: "Ini pemotongan terselubung. Alasan bahwa semua ikut bukan dasar hukum, dan uangmu jadi sulit ditarik kembali.", ke: 1 },
                { t: "Tolak dengan sopan secara tertulis, dan simpan pesannya.", ok: true, fb: "Tepat. Menolak lewat tulisan sekaligus meninggalkan jejak yang bisa kamu pakai nanti.", ke: 2 },
                { t: "Tanya teman dulu. Kalau semua bayar, ya ikut.", ok: false, fb: "Banyaknya orang yang membayar tidak membuat pungutan itu sah.", ke: 1 }
              ] },
            { s: "Uang sudah terlanjur kamu transfer. Sebulan kemudian kamu tahu dari kuis ini bahwa pemotongan itu dilarang. Apa yang masih bisa kamu lakukan?",
              o: [
                { t: "Sudah terlanjur, biarkan saja.", ok: false, fb: "Hakmu tidak hilang karena sudah terlanjur. Kamu berhak meminta pengembalian." },
                { t: "Minta pengembalian ke kampus, dan simpan bukti transfer serta pesan permintaannya.", ok: true, fb: "Tepat. Kamu berhak meminta pengembalian jika sudah terlanjur dipungut, dan bukti transfermu justru menjadi barang bukti terkuat." },
                { t: "Sebarkan di media sosial lebih dulu.", ok: false, fb: "Boleh saja bersuara, tetapi mulailah dari kanal resmi yang menjaga identitas pelapor, supaya ada jejak tindak lanjut." }
              ], ref: "SE LLDIKTI IV poin 5" },
            { s: "Permintaan itu kamu tolak. Staf tersebut kembali mendesak lewat pesan pribadi. Langkah berikutnya?",
              o: [
                { t: "Tangkap layar semua pesan, lalu hubungi LLDIKTI wilayah kampusmu.", ok: true, fb: "Tepat. Surat edaran meminta penerima menghubungi LLDIKTI bila ada pungutan, pemotongan, atau tekanan, dan menyatakan identitas pelapor dijaga." },
                { t: "Blokir nomornya dan lupakan.", ok: false, fb: "Memblokir menghentikan pesannya, tetapi juga menghentikan bukti yang sedang terkumpul. Simpan dulu." },
                { t: "Balas dengan nada marah supaya dia berhenti.", ok: false, fb: "Tetap tenang dan faktual. Nada marah tidak menambah kekuatan laporanmu." }
              ], ref: "SE LLDIKTI IV poin 6" }
          ] },
        { k: "cerita", judul: "Tagihan saat registrasi",
          babak: [
            { s: "Saat registrasi ulang, petugas menyebut ada uang gedung Rp3.000.000. Kamu penerima KIP Kuliah dan baru saja belajar bahwa itu dilarang.",
              o: [
                { t: "Tolak, dan minta dasar tertulis atas tagihan itu.", ok: true, fb: "Tepat. Meminta dasar tertulis adalah langkah yang sopan sekaligus mengumpulkan bukti.", ke: 1 },
                { t: "Bayar dulu supaya registrasi lancar, urus belakangan.", ok: false, fb: "Bisa diurus belakangan, tetapi menolak sejak awal jauh lebih mudah daripada menarik kembali uang yang sudah masuk.", ke: 1 },
                { t: "Diam saja karena takut status KIP dicabut.", ok: false, fb: "Rasa takut itu wajar. Karena itulah ada kanal lapor yang menjaga identitas pelapor, dan evaluasi status penerima punya dasar tersendiri.", ke: 1 }
              ] },
            { s: "Petugas menjawab bahwa itu kebijakan yayasan dan tidak ada surat apa pun. Kamu melihat kampusmu pernah menandatangani pakta integritas penerima KIP. Apa yang kamu pakai?",
              o: [
                { t: "Sebut pakta integritas, yang memuat komitmen tidak memungut biaya pendidikan dari penerima, lalu minta jawaban tertulis.", ok: true, fb: "Tepat. Format pakta yang diminta LLDIKTI IV memuat komitmen itu. Apakah kampusmu sudah menandatanganinya, tanyakan langsung ke kampus." },
                { t: "Kebijakan yayasan lebih tinggi dari aturan kementerian, jadi ikuti saja.", ok: false, fb: "Kebijakan internal tidak menghapus larangan memungut biaya pendidikan dari penerima KIP." },
                { t: "Minta teman seangkatan ikut protes beramai-ramai di tempat.", ok: false, fb: "Kekuatan laporan datang dari bukti dan kanal yang tepat, bukan dari keramaian di loket." }
              ], ref: "Lampiran SE LLDIKTI IV No. 5269/LL4/BP/2026, komitmen 3" }
          ] },
        { k: "cerita", judul: "Kalimat yang terdengar seperti ancaman",
          babak: [
            { s: "Setelah kamu menolak membayar, seorang staf berkata: \"Hati-hati ya, status KIP-mu bisa dievaluasi.\"",
              o: [
                { t: "Catat tanggal, pihak, dan kalimatnya, lalu simpan sebagai bukti.", ok: true, fb: "Tepat. Tekanan dalam bentuk apa pun termasuk hal yang bisa dilaporkan, dan catatan membuatnya nyata.", ke: 1 },
                { t: "Abaikan, itu hanya gertakan biasa.", ok: false, fb: "Boleh jadi hanya gertakan, tetapi mengabaikan berarti kamu tidak punya catatan apa pun bila berlanjut.", ke: 1 },
                { t: "Bayar saja supaya aman.", ok: false, fb: "Membayar tidak menghilangkan risiko, dan tidak membuat pungutannya sah.", ke: 1 }
              ] },
            { s: "Kamu ingin tahu apakah ancaman itu punya dasar. Mana yang benar tentang evaluasi status penerima?",
              o: [
                { t: "Status penerima bisa dievaluasi atas dasar tertentu, misalnya berhenti kuliah atau pindah program studi, bukan karena menolak pungutan.", ok: true, fb: "Tepat. Menolak pungutan bukan alasan yang diatur untuk mencabut status penerima." },
                { t: "Kampus bebas mencabut status penerima kapan saja.", ok: false, fb: "Tidak bebas. Ada dasar yang diatur dalam peraturan menteri." },
                { t: "Status penerima tidak pernah bisa dievaluasi dalam keadaan apa pun.", ok: false, fb: "Evaluasi memang mungkin terjadi, hanya saja alasannya diatur dan bukan karena kamu menolak membayar." }
              ], ref: "Permendiktisaintek 2/2026 Pasal 23 ayat (4)" }
          ] }
      ]
    },

    {
      id: "bukti", ikon: "file", judul: "Kumpulkan bukti yang kuat", menit: 3,
      ringkas: "Apa yang membuat laporan ditindaklanjuti, dan apa yang membuatnya mentah.",
      layar: [
        { k: "teks", t: "Laporan tanpa bukti berhenti di meja",
          d: "Bukti bukan urusan hukum yang rumit. Intinya satu: apa yang terjadi, kapan, siapa yang meminta, dan berapa nilainya. Empat hal itu saja sudah mengubah keluhan menjadi laporan yang bisa ditelusuri." },
        { k: "pilah", t: "Mana yang bisa dipakai",
          d: "Pilah delapan hal berikut menjadi bukti yang kuat dan catatan yang lemah.",
          kel: [{ id: "kuat", nama: "Bukti kuat", gaya: "ok" }, { id: "lemah", nama: "Lemah sendirian", gaya: "warn" }],
          items: [
            { t: "Tangkapan layar pesan permintaan, lengkap dengan nama pengirim dan tanggal", kel: "kuat", fb: "Inilah bentuk bukti yang paling sering tersedia dan paling langsung." },
            { t: "Bukti transfer dari aplikasi bank", kel: "kuat", fb: "Menunjukkan nominal, tanggal, dan rekening tujuan sekaligus." },
            { t: "Foto surat atau kuitansi dari kampus", kel: "kuat", fb: "Dokumen tertulis dari kampus sangat kuat, apalagi bila memuat kop dan tanda tangan." },
            { t: "Catatan tanggal, jam, tempat, dan kalimat yang diucapkan", kel: "kuat", fb: "Untuk permintaan lisan, catatan yang dibuat segera setelah kejadian tetap berguna." },
            { t: "Ingatan tanpa catatan, beberapa bulan kemudian", kel: "lemah", fb: "Bukan berarti tidak benar, tetapi sulit ditelusuri. Tulis sekarang juga sebelum detailnya kabur." },
            { t: "Kata teman bahwa katanya semua angkatan diminta bayar", kel: "lemah", fb: "Berguna sebagai petunjuk pola, tetapi perlu disertai bukti dari orang yang mengalaminya langsung." },
            { t: "Tangkapan layar yang sudah dipotong sampai nama dan tanggalnya hilang", kel: "lemah", fb: "Potongan membuat bukti kehilangan konteks. Simpan versi utuhnya." },
            { t: "Unggahan media sosial tanpa menyebut apa pun yang bisa diverifikasi", kel: "lemah", fb: "Menyebarkan bisa menarik perhatian, tetapi laporan tetap butuh keterangan yang bisa dicek." }
          ] },
        { k: "poin", t: "Tiga langkah yang sudah terbukti rapi",
          li: [
            "Tolak dengan sopan, dan minta dasar aturannya secara tertulis.",
            "Simpan bukti: tangkapan layar chat, bukti transfer, foto surat atau kuitansi, serta catatan tanggal dan pihaknya.",
            "Laporkan lewat kanal resmi, lalu catat nomor tiketnya. Tidak ada batas waktu tanggapan resmi yang tertulis, jadi nomor tiket adalah pegangan."
          ], ref: "Kartu Hakmu di situs ini" },
        { k: "cek", q: "Kamu menerima permintaan pungutan lewat pesan. Apa langkah pertama yang paling tepat?",
          o: [
            { t: "Menghapus pesannya supaya tidak menimbulkan masalah.", ok: false, fb: "Jangan dihapus. Pesan itu justru bukti. Simpan." },
            { t: "Menangkap layar seluruh percakapan, termasuk nama dan tanggalnya.", ok: true, fb: "Tepat. Tangkapan layar lengkap dengan nama dan tanggal adalah bukti yang kuat." },
            { t: "Membalas dengan marah di grup angkatan.", ok: false, fb: "Itu bisa merugikanmu dan tidak menjadi bukti yang tertata. Kumpulkan bukti dulu, lalu lapor lewat kanal yang tepat." }
          ], ref: "" },
        { k: "catat", t: "Alat di situs ini",
          d: "Bagian Susun Bukti di situs ini mengubah kronologi dan lampiranmu menjadi satu berkas siap cetak. Kamu bisa memakainya setelah kursus selesai. Berkas itu disusun di perangkatmu dan tidak dikirim ke mana pun." }
      ]
    },

    {
      id: "lapor", ikon: "mega", judul: "Lapor ke tempat yang tepat", menit: 4,
      ringkas: "Empat kanal, dan kasus seperti apa yang cocok untuk masing-masing.",
      layar: [
        { k: "teks", t: "Satu kanal tidak cocok untuk semua kasus",
          d: "Kalau yang kamu inginkan adalah dana kembali dan pungutan berhenti, mulailah dari pengawas pendidikan tinggi di wilayahmu. Kalau yang terjadi tampak seperti dugaan suap atau pungutan terorganisasi bernilai besar, ada lembaga lain yang lebih tepat. Memilih kanal yang sesuai membuat laporanmu tidak berputar-putar." },
        { k: "cocok", t: "Cocokkan kasus dengan kanalnya",
          d: "Ketuk satu kasus di kiri, lalu ketuk kanal yang menurutmu paling tepat.",
          kiri: [
            { id: "a", t: "Biaya hidupku dipotong kampus dan aku ingin dana itu kembali." },
            { id: "b", t: "Aku menduga ada jual beli kuota KIP dan suap bernilai besar." },
            { id: "c", t: "Laporanku ke kampus tidak pernah ditanggapi, dan aku merasa dilayani dengan buruk." }
          ],
          kanan: [
            { id: "a", t: "LLDIKTI Wilayah IV", d: "Kanal pertama untuk pungutan, pemotongan, dan tekanan pada penerima KIP. Surat edaran menyatakan setiap laporan ditindaklanjuti dan identitas pelapor dijaga." },
            { id: "b", t: "KPK", d: "Cocok bila ada dugaan suap, jual beli kuota, atau pungutan terorganisasi bernilai besar. Fokusnya dugaan korupsi, bukan pemulihan hakmu sebagai individu." },
            { id: "c", t: "Ombudsman RI", d: "Mengawasi maladministrasi pelayanan publik, termasuk laporan yang tidak ditangani. Formulirnya menanyakan apakah kamu sudah melapor ke instansi terlapor." }
          ] },
        { k: "poin", t: "Yang perlu kamu tahu sebelum mengirim",
          li: [
            "Siapkan kronologi singkat, bukti, dan apa yang kamu harapkan sebagai penyelesaian.",
            "Catat nomor tiket atau nomor laporan begitu kamu menerimanya.",
            "Tidak ada batas waktu tanggapan yang tertulis pada kanal yang kami periksa, jadi jangan menghapus bukti setelah melapor.",
            "Pada beberapa kanal, anonimitas penuh tidak dinyatakan. Baca dulu ketentuannya sebelum mengisi."
          ], ref: "Hasil pemeriksaan kanal, 22 November 2026" },
        { k: "cek", q: "Kamu baru saja menolak pungutan dan ingin dananya kembali. Kanal mana yang paling masuk akal untuk kamu hubungi lebih dulu?",
          o: [
            { t: "LLDIKTI wilayah kampusmu.", ok: true, fb: "Tepat. Surat edaran justru meminta penerima menghubungi kanal LLDIKTI bila ada pungutan, pemotongan, atau tekanan." },
            { t: "Langsung ke KPK, supaya ada efek jera.", ok: false, fb: "KPK berfokus pada dugaan korupsi, bukan pemulihan hakmu, dan biasanya perlu bukti awal yang cukup." },
            { t: "Tidak perlu ke mana-mana, cukup berhenti membayar.", ok: false, fb: "Berhenti membayar sudah benar, tetapi tanpa laporan tidak ada yang mencatat dan tidak ada tindak lanjut." }
          ], ref: "SE LLDIKTI IV poin 6" },
        { k: "catat", t: "Kenapa ini masuk SDGs 16",
          d: "Tujuan 16.5 adalah mengurangi korupsi dan suap dalam segala bentuknya, 16.6 membangun lembaga yang efektif dan akuntabel, dan 16.7 memastikan pengambilan keputusan yang partisipatif. Saat kamu melapor lewat kanal resmi dan menuntut jawaban, kamu sedang mengerjakan tiga hal itu sekaligus.",
          ref: "sdgs.un.org/goals/goal16" }
      ]
    }
  ],

  /* ---------- Umpan balik setelah kursus ---------- */
  umpan: {
    skala: [
      { id: "paham_sebelum", t: "Sebelum membuka kursus ini, seberapa paham kamu soal hakmu sebagai penerima KIP Kuliah?", lo: "Tidak paham", hi: "Sangat paham" },
      { id: "paham_sesudah", t: "Setelah menyelesaikan kursus ini, seberapa paham kamu sekarang?", lo: "Tidak paham", hi: "Sangat paham" },
      { id: "kejelasan", t: "Seberapa jelas materi dan bahasa yang dipakai?", lo: "Membingungkan", hi: "Sangat jelas" },
      { id: "manfaat", t: "Seberapa berguna kursus ini untukmu?", lo: "Tidak berguna", hi: "Sangat berguna" }
    ],
    akanLapor: { t: "Kalau kamu atau temanmu mengalami pungutan seperti di kursus ini, apa yang akan kamu lakukan?",
      o: ["Melapor lewat kanal resmi", "Menolak dan mengumpulkan bukti dulu", "Bertanya ke kampus lebih dulu", "Belum tahu"] },
    teks: [
      { id: "paling_berguna", t: "Bagian mana yang paling berguna buatmu, dan kenapa?", ph: "Misalnya: simulasi cerita, karena aku jadi tahu harus bilang apa.", max: 300 },
      { id: "komitmen", t: "Satu hal yang akan kamu lakukan setelah ini.", ph: "Misalnya: menyimpan Kartu Hakmu dan memberitahu dua teman seangkatan.", max: 200 },
      { id: "saran", t: "Saran atau kritik untuk kursus ini (opsional).", ph: "Boleh dikosongkan.", max: 300 }
    ],
    izinKutip: "Saya mengizinkan jawaban teks di atas dikutip tanpa menyebut nama saya, untuk video dan presentasi tugas kuliah."
  }
};
