// PART 4: Standar Operasional Prosedur (SOP), Regulasi Kerja & K3 - 35 Soal Variatif
const bankSOP = [
  // --- SOAL 1 - 5 ---
  {
    id: 1,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Andi hendak mengoperasikan mesin bubut di bengkel produksi AKTI. Tersedia 4 tindakan persiapan keselamatan:\n[1] Memakai kacamata pelindung khusus (goggles).\n[2] Memastikan area lantai kerja bersih dari ceceran oli.\n[3] Merapikan pakaian kerja yang longgar dan mengikat rambut panjang.\n[4] Memeriksa sakelar tombol Emergency Stop functioning normal.\nUrutan alur SOP pra-operasional keselamatan yang benar adalah...",
    pilihan: {
      A: "1 - 2 - 3 - 4",
      B: "3 - 1 - 2 - 4",
      C: "4 - 2 - 3 - 1",
      D: "2 - 3 - 1 - 4",
      E: "2 - 1 - 3 - 4"
    },
    kunci: "D"
  },
  {
    id: 2,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Dedi mendeteksi mesin kompresor udara utama mengeluarkan suara bising abnormal dan getaran hebat. Urutan penanganan troubleshooting darurat sesuai regulasi K3 yang aman adalah:\n[1] Mematikan mesin segera via tombol power utama.\n[2] Memeriksa sumber kebocoran setelah mesin diam sepenuhnya.\n[3] Memutuskan sambungan stop kontak/steker listrik dinding.\n[4] Membuang sisa akumulasi tekanan udara tangki via drain valve.\nUrutan langkah emergency yang benar adalah...",
    pilihan: {
      A: "1 - 2 - 3 - 4",
      B: "3 - 1 - 4 - 2",
      C: "2 - 1 - 3 - 4",
      D: "1 - 4 - 3 - 2",
      E: "1 - 3 - 4 - 2"
    },
    kunci: "E"
  },
  {
    id: 3,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Saat melakukan pemeliharaan panel listrik bertegangan tinggi (Electrical Maintenance), prosedur keselamatan Lockout/Tagout (LOTO) wajib diterapkan dengan tujuan utama untuk...",
    pilihan: {
      A: "Mempercepat proses pengujian arus listrik",
      B: "Mencegah pengoperasian mesin atau penyaluran energi listrik secara tidak sengaja saat teknisi bekerja",
      C: "Menghemat pengeluaran daya listrik pabrik",
      D: "Mengurangi beban tegangan arus pendek",
      E: "Mengganti komponen sekring yang terbakar secara otomatis"
    },
    kunci: "B"
  },
  {
    id: 4,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Simbol bahaya K3 berupa gambar 'Tengkorak dan Tulang Bersilang' pada wadah bahan kimia industri manufaktur menandakan bahwa bahan tersebut bersifat...",
    pilihan: {
      A: "Bahan mudah terbakar (Flammable)",
      B: "Bahan korosif terhadap logam",
      C: "Bahan beracun (Toxic) yang berisiko fatal jika terhirup atau tertelan",
      D: "Bahan radioaktif bertekanan tinggi",
      E: "Bahan yang mudah meledak (Explosive)"
    },
    kunci: "C"
  },
  {
    id: 5,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Terdapat tumpahan minyak pelumas cukup luas di lantai koridor pergudangan suku cadang. Tindakan pertolongan awal yang paling tepat sesuai SOP K3 adalah...",
    pilihan: {
      A: "Memasang barikade/tanda peringatan bahaya licin dan segera membersihkannya menggunakan bahan penyerap (absorbent)",
      B: "Menyiram tumpahan oli dengan air mengalir",
      C: "Membiarkan oli mengering dengan sendirinya",
      D: "Melompati area tumpahan oli tanpa melapor",
      E: "Menutup tumpahan oli menggunakan kardus bekas saja"
    },
    kunci: "A"
  },

  // --- SOAL 6 - 10 ---
  {
    id: 6,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Alat Pelindung Diri (APD) yang wajib digunakan oleh operator saat berada di lini perakitan yang memiliki tingkat kebisingan di atas 85 dB secara terus-menerus adalah...",
    pilihan: {
      A: "Safety Boots",
      B: "Masker Respirator",
      C: "Face Shield",
      D: "Earplug / Earmuff (Pelindung Telinga)",
      E: "Safety Harness"
    },
    kunci: "D"
  },
  {
    id: 7,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Dalam sistem budaya industri Jepang (Toyota Production System), prinsip 5S singkatan dari Seiri, Seiton, Seiso, Seiketsu, dan Shitsuke. Prinsip 'Seiri' (Ringkas) memiliki arti...",
    pilihan: {
      A: "Membersihkan area kerja dan mesin dari debu",
      B: "Membiasakan diri mematuhi aturan standar K3",
      C: "Menata tempat penyimpanan barang agar mudah ditemukan",
      D: "Merawat konsistensi kebersihan area kerja",
      E: "Memilah dan membuang barang yang tidak diperlukan dari area kerja"
    },
    kunci: "E"
  },
  {
    id: 8,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Terjadi kebakaran akibat korsleting listrik pada panel kontrol mesin stamping. Jenis Alat Pemadam Api Ringan (APAR) yang paling tepat dan aman digunakan untuk kebakaran kelas C (Listrik) ini adalah...",
    pilihan: {
      A: "APAR berbahan air mengalir",
      B: "APAR Carbon Dioxide (CO2) atau Dry Chemical Powder",
      C: "APAR Busa (Foam)",
      D: "Menyiramnya dengan pasir basah",
      E: "APAR berbahan minyak sintetis"
    },
    kunci: "B"
  },
  {
    id: 9,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Berikut alur SOP penerimaan barang di pergudangan industri:\n[1] Memeriksa fisik kemasan barang.\n[2] Membongkar muatan dari truk.\n[3] Mencocokkan jumlah dan spesifikasi barang dengan dokumen Surat Jalan (Surat Pengantar).\n[4] Menyimpan barang ke dalam rak penyimpanan (racking system).\nUrutan alur kerja pergudangan yang benar adalah...",
    pilihan: {
      A: "2 - 1 - 4 - 3",
      B: "1 - 2 - 3 - 4",
      C: "2 - 1 - 3 - 4",
      D: "3 - 2 - 1 - 4",
      E: "2 - 3 - 1 - 4"
    },
    kunci: "C"
  },
  {
    id: 10,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Sebelum menggunakan alat angkat Crane overhead di bengkel perakitan, teknisi wajib melakukan inspeksi harian terhadap...",
    pilihan: {
      A: "Kondisi kelayakan kawat seling (wire rope) dan kait pemutar (hook safety latch)",
      B: "Warna cat bagian luar crane",
      C: "Merek pembuatan mesin crane",
      D: "Tahun pembuatan komponen transmisi",
      E: "Panjang kabel daya listrik cadangan"
    },
    kunci: "A"
  },

  // --- SOAL 11 - 15 ---
  {
    id: 11,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Saat melakukan pengelasan (Welding Process), fungsi utama dari penggunaan Apron berbahan kulit adalah...",
    pilihan: {
      A: "Menambah penampilan estetik operator",
      B: "Menahan serapan oli pelumas mesin",
      C: "Mencegah sengatan arus listrik tegangan rendah",
      D: "Protect dada dan tubuh operator dari percikan bunga api dan radiasi panas pengelasan",
      E: "Menjaga suhu tubuh operator tetap dingin"
    },
    kunci: "D"
  },
  {
    id: 12,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Jika terjadi situasi tanggap darurat (Emergency Evacuation) seperti gempa bumi atau kebakaran di dalam pabrik, tindakan yang dilarang dilakukan oleh seluruh pekerja adalah...",
    pilihan: {
      A: "Berjalan cepat secara tertib menuju Muster Point (Titik Kumpul)",
      B: "Mengikuti instruksi dari petugas pemadam/evakuasi",
      C: "Meninggalkan barang bawaan yang berat",
      D: "Menggunakan lift/elevator gedung untuk turun dengan cepat",
      E: "Menggunakan tangga darurat evacuation"
    },
    kunci: "E"
  },
  {
    id: 13,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Tujuan utama diadakannya prosedur 'Kaizen' atau perbaikan berkesinambungan di lini manufaktur Toyota adalah...",
    pilihan: {
      A: "Menghapus peran operator manusia dengan robotik penuh",
      B: "Menghilangkan pemborosan (muda), meningkatkan efisiensi, dan menjamin keselamatan kerja",
      C: "Menambah jumlah jam kerja lembur harian",
      D: "Menaikkan harga jual kendaraan secara periodik",
      E: "Mengurangi penggunaan Alat Pelindung Diri (APD)"
    },
    kunci: "B"
  },
  {
    id: 14,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Sebelum menyalakan mesin gerinda tangan, tindakan pengamanan K3 yang paling vital terhadap batu gerinda adalah...",
    pilihan: {
      A: "Membersihkan permukaan batu gerinda dengan oli",
      B: "Melepas pelindung (guard) mesin agar jangkauan potong lebih luas",
      C: "Memeriksa retakan pada batu gerinda dan memastikan pelindung keselamatan terpasang erat",
      D: "Mengasah batu gerinda menggunakan amplas halus",
      E: "Mencuci batu gerinda dengan sabun cair"
    },
    kunci: "C"
  },
  {
    id: 15,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Warna standar keselamatan K3 internasional untuk menandakan 'Bahaya/Larangan/Stop' dan lokasi peralatan pemadam kebakaran adalah warna...",
    pilihan: {
      A: "Merah",
      B: "Kuning",
      C: "Hijau",
      D: "Biru",
      E: "Oranye"
    },
    kunci: "A"
  },

  // --- SOAL 16 - 20 ---
  {
    id: 16,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Apabila teknisi hendak bekerja di ketinggian lebih dari 2 meter (Work at Height), alat keselamatan wajib yang harus digunakan sesuai regulasi K3 adalah...",
    pilihan: {
      A: "Safety Boots biasa",
      B: "Kacamata Bening (Clear Goggles)",
      C: "Sarung Tangan Kain",
      D: "Full Body Harness dengan Lanyard yang dikaitkan pada Anchor Point",
      E: "Jas Hujan Plastik"
    },
    kunci: "D"
  },
  {
    id: 17,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Dokumen K3 yang berisi petunjuk detail penanganan bahaya, sifat fisika/kimia, serta pertolongan pertama pada bahan kimia beracun disebut...",
    pilihan: {
      A: "SOP Maintenance",
      B: "Work Instruction Sheet (WIS)",
      C: "Quality Control Checklist",
      D: "Purchase Order Document",
      E: "Material Safety Data Sheet (MSDS) / Lembar Data Keselamatan Bahan"
    },
    kunci: "E"
  },
  {
    id: 18,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "SOP pengisian ulang baterai (charging) pada armada Forklift Elektrik mewajibkan area charging memiliki ventilasi udara yang baik karena...",
    pilihan: {
      A: "Mencegah suhu ruangan terlalu panas saja",
      B: "Proses charging baterai timbal-asam memancarkan gas hidrogen yang mudah meledak jika terakumulasi",
      C: "Menghemat penggunaan arus listrik gedung",
      D: "Mempercepat waktu pengisian sel baterai",
      E: "Menghindari bau asam baterai masuk ke area kantor"
    },
    kunci: "B"
  },
  {
    id: 19,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Ketika seorang operator menemukan kerusakan steker listrik berupa kabel terkelupas pada mesin pres, tindakan yang paling benar sesuai SOP K3 adalah...",
    pilihan: {
      A: "Melilit kabel yang terkelupas dengan isolasi kertas biasa",
      B: "Tetap mengoperasikan mesin hingga shift selesai",
      C: "Segera mematikan sumber listrik, memasang label rusak/out of service, dan melapor ke teknisi maintenance",
      D: "Menyiram kabel dengan air agar tidak menyebar panasnya",
      E: "Memotong bagian kabel yang terkelupas sendiri tanpa mematikan listrik"
    },
    kunci: "C"
  },
  {
    id: 20,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Hierarki Pengendalian Risiko K3 yang paling efektif (berada pada urutan paling atas) untuk menghilangkan potensi bahaya dari lingkungan kerja adalah...",
    pilihan: {
      A: "Eliminasi (Menghilangkan bahaya secara total)",
      B: "Penggunaan APD lengkap",
      C: "Substitusi (Mengganti alat)",
      D: "Pengendalian Administrasi",
      E: "Rekayasa Teknik (Engineering Control)"
    },
    kunci: "A"
  },

  // --- SOAL 21 - 25 ---
  {
    id: 21,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Penggunaan sarung tangan kain atau kulit secara ketat DILARANG digunakan oleh operator pada saat mengoperasikan mesin...",
    pilihan: {
      A: "Mesin pengelasan listrik (SMAW)",
      B: "Mesin perakitan manual",
      C: "Mesin pemotong plat manual",
      D: "Mesin perkakas berputar cepat seperti Mesin Bubut dan Mesin Bor Duduk",
      E: "Mesin pembersih karat"
    },
    kunci: "D"
  },
  {
    id: 22,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Saat melakukan pengangkatan barang secara manual (Manual Handling), posisi tubuh yang benar sesuai ergonomi K3 untuk mencegah cedera tulang belakang adalah...",
    pilihan: {
      A: "Membungkukkan punggung dengan lutut lurus",
      B: "Memutar pinggang saat membawa beban berat",
      C: "Menjauhkan posisi beban dari dada",
      D: "Mengangkat beban melebihi kapasitas tanpa bantuan teman",
      E: "Tekuk lutut (posisi jongkok) dengan punggung tetap lurus, lalu gunakan kekuatan otot kaki untuk menaikkan beban"
    },
    kunci: "E"
  },
  {
    id: 23,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Fungsi dari rambu penanda K3 berwarna HIJAU berbentuk persegi dengan simbol gambar orang berlari menuju pintu adalah...",
    pilihan: {
      A: "Peringatan area beracun",
      B: "Menunjukkan Jalur Evakuasi Darurat dan Pintu Keluar (Emergency Exit)",
      C: "Lokasi penyimpanan bahan bertekanan",
      D: "Area wajib memakai earplug",
      E: "Larangan melintas bagi pejalan kaki"
    },
    kunci: "B"
  },
  {
    id: 24,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Tindakan 'Pencegahan Kebakaran' yang paling mendasar pada bengkel kerja yang terdapat proses pemotongan plat dengan panas adalah...",
    pilihan: {
      A: "Membiarkan bahan mudah terbakar berada di sekitar titik potong",
      B: "Menyiapkan APAR cair",
      C: "Membersihkan area dari bahan mudah terbakar (kain majun, oli, plastik) minimal radius 10 meter dari titik kerja panas",
      D: "Bekerja di ruang tertutup tanpa ventilasi",
      E: "Menggunakan kacamata bening biasa"
    },
    kunci: "C"
  },
  {
    id: 25,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Istilah 'Nearmiss' (Hampir Celaka) dalam pelaporan kejadian K3 mendefinisikan suatu peristiwa...",
    pilihan: {
      A: "Kejadian tak terduga yang berpotensi menimbulkan cedera/kerusakan tetapi belum sempat menyebabkan cedera fisik atau kerugian materi",
      B: "Kecelakaan kerja yang menyebabkan korban jiwa",
      C: "Kecelakaan kerja yang menyebabkan cacat permanen",
      D: "Bencana alam di area pabrik",
      E: "Kerusakan mesin berat yang menelan biaya tinggi"
    },
    kunci: "A"
  },

  // --- SOAL 26 - 30 ---
  {
    id: 26,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Dalam prosedur pemeliharaan Preventif (Preventive Maintenance), kegiatan rutin yang wajib dilakukan pada rantai konveyor adalah...",
    pilihan: {
      A: "Mengganti rantai setiap hari",
      B: "Mengecat rantai agar terlihat baru",
      C: "Membersihkan geram logam dan memberikan pelumasan (grease/oli) secara berkala",
      D: "Mempercepat laju konveyor melampaui batas",
      E: "Mengurangi ketegangan rantai hingga kendur"
    },
    kunci: "D"
  },
  {
    id: 27,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Alat Pelindung Diri (APD) keselamatan yang berfungsi melindungi telapak kaki dari kejatuhan benda berat atau tusukan benda tajam di bengkel manufaktur adalah...",
    pilihan: {
      A: "Sepatu Olahraga Karet",
      B: "Sandal Jepit Karet",
      C: "Sepatu Kerja Kain",
      D: "Sepatu Boot Plastik Tipis",
      E: "Safety Shoes dengan pelindung besi (Steel Toe Cap) pada bagian ujungnya"
    },
    kunci: "E"
  },
  {
    id: 28,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Ketika alarm tanda bahaya kebocoran gas berbunyi di pabrik, tindakan yang paling benar sesuai SOP keselamatan adalah...",
    pilihan: {
      A: "Mencari sumber kebocoran sendiri tanpa alat",
      B: "Segera evakuasi mengarah membelakangi atau menyilang arah angin (crosswind/upwind) menuju titik kumpul",
      C: "Menyalakan korek api untuk memeriksa gas",
      D: "Mengunci diri di dalam ruangan",
      E: "Meningkatkan kecepatan operasional mesin"
    },
    kunci: "B"
  },
  {
    id: 29,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "SOP pengoperasian Forklift di lorong perakitan menetapkan aturan kecepatan maksimum saat berada di dalam ruangan (indoor) pabrik sebesar...",
    pilihan: {
      A: "30 km/jam",
      B: "20 km/jam",
      C: "5 - 10 km/jam",
      D: "50 km/jam",
      E: "15 - 25 km/jam"
    },
    kunci: "C"
  },
  {
    id: 30,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Tujuan utama penggunaan papan nama petunjuk LOTO (Lockout/Tagout) bertuliskan 'DANGER - DO NOT OPERATE' adalah...",
    pilihan: {
      A: "Memberikan informasi bahwa mesin sedang dalam perbaikan dan tidak boleh dihubungkan ke sumber energi",
      B: "Menandai bahwa mesin telah siap dijual",
      C: "Menunjukkan nama teknisi pemilik mesin",
      D: "Melarang teknisi masuk ke area bengkel",
      E: "Menandai bahwa mesin bekerja dengan kecepatan tinggi"
    },
    kunci: "A"
  },

  // --- SOAL 31 - 35 ---
  {
    id: 31,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Prosedur pengujian kualitas (Quality Control) pada komponen keselamatan seperti Sistem Rem Kendaraan menggunakan prinsip pengerjaan...",
    pilihan: {
      A: "Pemeriksaan secara acak 10% saja",
      B: "Pemeriksaan secara visual tanpa alat",
      C: "Mengabaikan pengujian tekanan fluida",
      D: "Pemeriksaan 100% (Zero Defect Mandate) pada setiap produk yang dihasilkan",
      E: "Pengujian hanya jika ada keluhan dari konsumen"
    },
    kunci: "D"
  },
  {
    id: 32,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Mengapa pada area pengisian bahan bakar atau area penyimpanan tabung gas bertekanan dilarang keras merokok atau menyalakan api?",
    pilihan: {
      A: "Karena abu rokok mengotori lantai",
      B: "Karena rokok merusak pemandangan bengkel",
      C: "Karena asap rokok mengganggu konsentrasi operator",
      D: "Karena biaya pembelian rokok mahal",
      E: "Karena uap bahan bakar/gas mudah terpicu oleh percikan api kecil dan dapat menyebabkan ledakan besar"
    },
    kunci: "E"
  },
  {
    id: 33,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Berikut adalah urutan penggunaan Alat Pemadam Api Ringan (APAR) dengan metode PASS:\n[1] Squeeze (Tekan tuas APAR).\n[2] Pull (Tarik pin pengaman).\n[3] Sweep (Sapukan dari sisi ke sisi pada pangkal api).\n[4] Aim (Arahkan corong ke pangkal api).\nUrutan cara penggunaan APAR yang benar adalah...",
    pilihan: {
      A: "2 - 1 - 4 - 3",
      B: "2 - 4 - 1 - 3",
      C: "4 - 2 - 1 - 3",
      D: "1 - 2 - 4 - 3",
      E: "2 - 3 - 4 - 1"
    },
    kunci: "B"
  },
  {
    id: 34,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Alat pengukur tekanan udara pada ban kendaraan atau sistem hidrolik yang wajib dipastikan ketelitian ukurnya melalui proses kalibrasi berkala adalah...",
    pilihan: {
      A: "Tachometer",
      B: "Multitester",
      C: "Manometer / Tire Pressure Gauge",
      D: "Jangka Sorong",
      E: "Mistar Baja"
    },
    kunci: "C"
  },
  {
    id: 35,
    subtest: "Penalaran Umum (SOP, Regulasi Kerja & Keselamatan (K3))",
    soal: "Tindakan pertama yang wajib dilakukan saat melihat rekan kerja mengalami pingsan akibat tersengat arus listrik pada saluran kabel bertegangan adalah...",
    pilihan: {
      A: "Mematikan/memutus sakelar sumber listrik utama terlebih dahulu atau mendorong korban menggunakan benda isolator (seperti kayu kering)",
      B: "Segera memegang tangan korban untuk menariknya",
      C: "Menyiram korban dengan air dingin",
      D: "Berteriak meminta bantuan tanpa tindakan",
      E: "Mendorong korban dengan tongkat besi"
    },
    kunci: "A"
  }
];
