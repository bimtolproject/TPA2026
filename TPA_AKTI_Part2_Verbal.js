// PART 2: Penalaran Umum (Penalaran Logis & Verbal/Analitis) - 35 Soal Variatif
const bankVerbal = [
  // --- SOAL 1 - 5 ---
  {
    id: 1,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua teknisi perakitan pabrik AKTI wajib memakai helm keselamatan.\nPremis 2: Sebagian mahasiswa magang adalah teknisi perakitan pabrik AKTI.\nKesimpulan yang paling tepat dan sah adalah...",
    pilihan: {
      A: "Semua mahasiswa magang wajib memakai helm keselamatan.",
      B: "Tidak ada mahasiswa magang yang memakai helm keselamatan.",
      C: "Sebagian mahasiswa magang tidak berada di pabrik AKTI.",
      D: "Sebagian mahasiswa magang wajib memakai helm keselamatan.",
      E: "Semua yang memakai helm keselamatan adalah teknisi perakitan."
    },
    kunci: "D"
  },
  {
    id: 2,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Pernyataan 1: Perusahaan otomotif memasang sensor AI otomatis di lini inspeksi bodi.\nPernyataan 2: Jumlah defect pengelasan yang lolos ke konsumen menurun secara drastis.\nManakah korelasi hubungan kausalitas yang tepat antara kedua pernyataan?",
    pilihan: {
      A: "Pernyataan 1 adalah akibat dan Pernyataan 2 adalah penyebab.",
      B: "Kedua pernyataan adalah akibat dari penyebab yang saling tidak berhubungan.",
      C: "Kedua pernyataan adalah penyebab dari akibat yang sama.",
      D: "Pernyataan 1 dan 2 tidak memiliki hubungan logis.",
      E: "Pernyataan 1 adalah penyebab utama dan Pernyataan 2 adalah akibat langsung."
    },
    kunci: "E"
  },
  {
    id: 3,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Analisislah hubungan analogi kata struktural berikut:\nROBOTIK : SENSOR = ... : ...",
    pilihan: {
      A: "Mobil : Roda",
      B: "Pneumatik : Katup",
      C: "Komputer : Monitor",
      D: "Mesin : Oli",
      E: "Kamera : Lensa"
    },
    kunci: "B"
  },
  {
    id: 4,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Lima teknisi (A, B, C, D, E) menguji presisi cetakan. Skor presisi A lebih tinggi dari B. Skor C lebih tinggi dari D tetapi lebih rendah dari B. Skor E adalah yang tertinggi. Urutan teknisi dari skor terendah ke tertinggi adalah...",
    pilihan: {
      A: "D, B, C, A, E",
      B: "D, C, A, B, E",
      C: "D, C, B, A, E",
      D: "C, D, B, A, E",
      E: "E, A, B, C, D"
    },
    kunci: "C"
  },
  {
    id: 5,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Jika pasokan listrik ke kompresor terputus, maka mesin stamping otomatis berhenti beroperasi.\nPremis 2: Mesin stamping saat ini tetap beroperasi dengan normal.\nKesimpulan yang tepat adalah...",
    pilihan: {
      A: "Pasokan listrik ke kompresor tidak terputus.",
      B: "Pasokan listrik ke kompresor terputus.",
      C: "Mesin stamping mengalami kerusakan komponen.",
      D: "Kompresor kehabisan bahan bakar.",
      E: "Listrik pabrik padam total."
    },
    kunci: "A"
  },

  // --- SOAL 6 - 10 ---
  {
    id: 6,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua instrumen ukur presisi tinggi disimpan di dalam lemari kalibrasi Khusus.\nPremis 2: Mikrometer sekrup A tidak disimpan di dalam lemari kalibrasi khusus.\nKesimpulan yang valid adalah...",
    pilihan: {
      A: "Mikrometer sekrup A adalah instrumen rusak.",
      B: "Mikrometer sekrup A disimpan di lemari reguler.",
      C: "Semua mikrometer sekrup disimpan di lemari kalibrasi.",
      D: "Mikrometer sekrup A bukan instrumen ukur presisi tinggi.",
      E: "Mikrometer sekrup A belum dikalibrasi ulang."
    },
    kunci: "D"
  },
  {
    id: 7,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Analisislah hubungan analogi kata struktural berikut:\nPENGELASAN : TOPENG WELDING = ... : ...",
    pilihan: {
      A: "Pengecatan : Masker Respirator",
      B: "Memotong : Gergaji",
      C: "Perakitan : Sarung Tangan",
      D: "Pengoperasian : Sepatu Safety",
      E: "Pembersihan : Kacamata Goggles"
    },
    kunci: "E"
  },
  {
    id: 8,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Pernyataan 1: Tingkat ketidakhadiran operator di lini Assembly 2 meningkat bulan ini.\nPernyataan 2: Manajemen memberlakukan jam kerja lembur berlebih akibat lonjakan permintaan pasar.\nManakah analisis kausalitas yang paling logis?",
    pilihan: {
      A: "Pernyataan 1 adalah penyebab dan Pernyataan 2 adalah akibat.",
      B: "Pernyataan 2 adalah penyebab utama dan Pernyataan 1 adalah akibat langsung.",
      C: "Kedua pernyataan tidak memiliki kaitan logis.",
      D: "Kedua pernyataan merupakan akibat dari kebijakan internal perusahaan.",
      E: "Kedua pernyataan merupakan penyebab independen."
    },
    kunci: "B"
  },
  {
    id: 9,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Enam komponen (P, Q, R, S, T, U) disusun urut pada conveyor. Q berada di sebelah kanan P. R dipasang sebelum P. S berada tepat setelah Q. T diletakkan di antara R dan P. U dipasang paling akhir. Urutan posisi dari pertama hingga terakhir adalah...",
    pilihan: {
      A: "R, P, T, Q, S, U",
      B: "P, R, T, Q, S, U",
      C: "R, T, P, Q, S, U",
      D: "T, R, P, Q, S, U",
      E: "R, T, P, S, Q, U"
    },
    kunci: "C"
  },
  {
    id: 10,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua kendaraan bermotor listrik menggunakan baterai lithium-ion.\nPremis 2: Sebagian prototipe mobil AKTI adalah kendaraan bermotor listrik.\nKesimpulan yang sah adalah...",
    pilihan: {
      A: "Sebagian prototipe mobil AKTI menggunakan baterai lithium-ion.",
      B: "Semua prototipe mobil AKTI menggunakan baterai lithium-ion.",
      C: "Sebagian prototipe mobil AKTI tidak bermotor.",
      D: "Semua yang menggunakan baterai lithium-ion adalah prototipe AKTI.",
      E: "Tidak ada prototipe AKTI yang menggunakan baterai lithium-ion."
    },
    kunci: "A"
  },

  // --- SOAL 11 - 15 ---
  {
    id: 11,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Jika sistem pendingin mesin mati, maka suhu indikator akan melonjak di atas 100°C.\nPremis 2: Suhu indikator naik melampaui 100°C.\nKesimpulan yang paling tepat adalah...",
    pilihan: {
      A: "Sistem pendingin dipastikan mati.",
      B: "Mesin berjalan dengan kecepatan maksimum.",
      C: "Oli pelumas kehabisan daya angkut.",
      D: "Mungkin terjadi kegagalan pada sistem pendingin mesin.",
      E: "Sistem pendingin dalam keadaan aman."
    },
    kunci: "D"
  },
  {
    id: 12,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Pernyataan 1: Pelatihan keselamatan kerja K3 rutin diadakan setiap awal bulan.\nPernyataan 2: Angka kecelakaan kerja di area manufaktur menurun hingga 0% (zero accident).\nHubungan kausalitas yang tepat antara kedua pernyataan di atas adalah...",
    pilihan: {
      A: "Pernyataan 1 dan 2 adalah akibat dari kebijakan pemerintah.",
      B: "Pernyataan 2 adalah penyebab dan Pernyataan 1 adalah akibat.",
      C: "Kedua pernyataan tidak memiliki kaitan.",
      D: "Pernyataan 1 adalah penyebab independen dan Pernyataan 2 adalah akibat independen.",
      E: "Pernyataan 1 adalah penyebab utama dan Pernyataan 2 adalah akibat langsung."
    },
    kunci: "E"
  },
  {
    id: 13,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Analisislah hubungan analogi kata struktural berikut:\nFLUIDA : HUKUM PASCAL = ... : ...",
    pilihan: {
      A: "Listrik : Hukum Ohm",
      B: "Inersia : Hukum Newton",
      C: "Suhu : Termometer",
      D: "Gaya : Dinamometer",
      E: "Massa : Timbangan"
    },
    kunci: "B"
  },
  {
    id: 14,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Empat shift kerja (Shift A, B, C, D) mencatat hasil produksi. Shift A menghasilkan lebih banyak dari Shift B. Shift C menghasilkan lebih sedikit dari Shift D tetapi lebih banyak dari Shift A. Shift yang memiliki tingkat produksi tertinggi kedua adalah...",
    pilihan: {
      A: "Shift D",
      B: "Shift A",
      C: "Shift C",
      D: "Shift B",
      E: "Shift A dan B"
    },
    kunci: "C"
  },
  {
    id: 15,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua alat potong berbahan karbida tahan terhadap gesekan suhu tinggi.\nPremis 2: Sebagian pisau bubut di bengkel AKTI tidak berbahan karbida.\nKesimpulan yang paling tepat adalah...",
    pilihan: {
      A: "Sebagian pisau bubut di bengkel AKTI mungkin tidak tahan gesekan suhu tinggi.",
      B: "Semua pisau bubut di bengkel AKTI tahan gesekan suhu tinggi.",
      C: "Tidak ada pisau bubut di bengkel AKTI yang tahan suhu tinggi.",
      D: "Semua alat berbahan karbida adalah pisau bubut.",
      E: "Sebagian pisau bubut terbuat dari bahan baja ringan."
    },
    kunci: "A"
  },

  // --- SOAL 16 - 20 ---
  {
    id: 16,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Analisislah analogi kata berikut:\nRODA GIGI : TRANSMISI = ... : ...",
    pilihan: {
      A: "Ban : Mobil",
      B: "Piston : Silinder",
      C: "Lampu : Listrik",
      D: "Busi : Pengapian",
      E: "Kemudi : Arah"
    },
    kunci: "D"
  },
  {
    id: 17,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Pernyataan 1: Harga bahan baku baja impor melonjak naik.\nPernyataan 2: Perusahaan menaikkan harga jual komponen kendaraan manufaktur.\nHubungan kausalitas kedua pernyataan tersebut adalah...",
    pilihan: {
      A: "Pernyataan 1 adalah akibat dan Pernyataan 2 adalah penyebab.",
      B: "Kedua pernyataan merupakan akibat dari faktor ekonomi makro yang sama.",
      C: "Pernyataan 1 dan 2 tidak saling memengaruhi.",
      D: "Kedua pernyataan adalah penyebab dari krisis pasar.",
      E: "Pernyataan 1 adalah penyebab utama dan Pernyataan 2 adalah akibat langsung."
    },
    kunci: "E"
  },
  {
    id: 18,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua teknisi kelistrikan lulus uji sertifikasi kompetensi.\nPremis 2: Rudi tidak lulus uji sertifikasi kompetensi.\nKesimpulan logis yang tidak terbantahkan adalah...",
    pilihan: {
      A: "Rudi adalah teknisi mekanik.",
      B: "Rudi bukan teknisi kelistrikan.",
      C: "Rudi akan mengulang uji sertifikasi.",
      D: "Rudi belum bekerja di pabrik.",
      E: "Rudi adalah mahasiswa magang."
    },
    kunci: "B"
  },
  {
    id: 19,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Hasil evaluasi 5 lini pabrik: Lini 1 lebih efisien dari Lini 2. Lini 3 lebih efisien dari Lini 4. Lini 2 lebih efisien dari Lini 3. Lini 5 paling tidak efisien. Urutan dari yang paling efisien hingga terkecil adalah...",
    pilihan: {
      A: "1, 2, 4, 3, 5",
      B: "1, 3, 2, 4, 5",
      C: "1, 2, 3, 4, 5",
      D: "2, 1, 3, 4, 5",
      E: "1, 4, 3, 2, 5"
    },
    kunci: "C"
  },
  {
    id: 20,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Jika pemeliharaan mesin (maintenance) dilakukan secara berkala, maka angka breakdown mesin berkurang.\nPremis 2: Pemeliharaan mesin dilakukan secara berkala.\nKesimpulan yang sah adalah...",
    pilihan: {
      A: "Angka breakdown mesin berkurang.",
      B: "Angka breakdown mesin meningkat.",
      C: "Mesin beroperasi tanpa henti.",
      D: "Teknisi maintenance ditambah.",
      E: "Biaya perawatan membengkak."
    },
    kunci: "A"
  },

  // --- SOAL 21 - 25 ---
  {
    id: 21,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Analisislah hubungan analogi kata struktural berikut:\nSOP : PROSEDUR = ... : ...",
    pilihan: {
      A: "Instruksi : Tugas",
      B: "Hukum : Undang-Undang",
      C: "Denah : Bangunan",
      D: "Regulasi : Aturan",
      E: "Visi : Misi"
    },
    kunci: "D"
  },
  {
    id: 22,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua oli mesin berbahan sintetis memiliki viskositas yang stabil pada suhu ekstrem.\nPremis 2: Pelumas X memiliki viskositas yang stabil pada suhu ekstrem.\nKesimpulan yang tepat adalah...",
    pilihan: {
      A: "Pelumas X pasti oli mesin sintetis.",
      B: "Pelumas X bukan oli mesin sintetis.",
      C: "Pelumas X tidak bisa digunakan pada mesin.",
      D: "Pelumas X dibuat di laboratorium pabrik.",
      E: "Pelumas X belum tentu oli mesin sintetis."
    },
    kunci: "E"
  },
  {
    id: 23,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Pernyataan 1: Penerapan standar industri 5S diperketat di area kerja.\nPernyataan 2: Waktu pencarian alat kerja (tools) oleh teknisi menjadi lebih cepat dan efisien.\nHubungan kausalitas kedua pernyataan tersebut adalah...",
    pilihan: {
      A: "Pernyataan 1 dan 2 adalah akibat tidak langsung.",
      B: "Pernyataan 1 adalah penyebab utama dan Pernyataan 2 adalah akibat langsung.",
      C: "Pernyataan 2 adalah penyebab dan Pernyataan 1 adalah akibat.",
      D: "Kedua pernyataan tidak berhubungan.",
      E: "Kedua pernyataan adalah akibat independen."
    },
    kunci: "B"
  },
  {
    id: 24,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Dalam tes ketangkasan mekanik: Budi selesai lebih cepat dari Andi. Candra selesai lebih cepat dari Budi. Dedi selesai lebih lambat dari Andi. Siapakah yang menyelesaikan tes paling cepat dan paling lambat berturut-turut?",
    pilihan: {
      A: "Budi dan Dedi",
      B: "Candra dan Andi",
      C: "Candra dan Dedi",
      D: "Andi dan Candra",
      E: "Dedi dan Candra"
    },
    kunci: "C"
  },
  {
    id: 25,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua ruang pengecatan (painting booth) terisolasi dari debu luar.\nPremis 2: Ruang B adalah area painting booth.\nKesimpulan yang sah adalah...",
    pilihan: {
      A: "Ruang B terisolasi dari debu luar.",
      B: "Ruang B tidak terisolasi dari debu luar.",
      C: "Semua ruang yang bebas debu adalah painting booth.",
      D: "Ruang B berada di luar area manufaktur.",
      E: "Sebagian painting booth berdebu."
    },
    kunci: "A"
  },

  // --- SOAL 26 - 30 ---
  {
    id: 26,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Analisislah hubungan analogi kata berikut:\nKOMPRESOR : TEKANAN UDARA = ... : ...",
    pilihan: {
      A: "Baterai : Tegangan Listrik",
      B: "Genset : Bahan Bakar",
      C: "Radiator : Air",
      D: "Pompa Air : Aliran Cairan",
      E: "Transformator : Daya"
    },
    kunci: "D"
  },
  {
    id: 27,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua mahasiswa AKTI yang lulus tepat waktu memiliki sertifikat TOEI/English Industri.\nPremis 2: Danang tidak memiliki sertifikat TOEI/English Industri.\nKesimpulan yang tepat adalah...",
    pilihan: {
      A: "Danang adalah mahasiswa berprestasi.",
      B: "Danang akan lulus tahun depan.",
      C: "Danang bukan mahasiswa AKTI.",
      D: "Danang belum mengambil kursus bahasa.",
      E: "Danang tidak lulus tepat waktu."
    },
    kunci: "E"
  },
  {
    id: 28,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Pernyataan 1: Jalan raya di kawasan industri otomotif mengalami kemacetan parah.\nPernyataan 2: Truk kontainer besar yang mengangkut barang keluar masuk secara bersamaan.\nManakah kaitan kausalitas yang paling logis?",
    pilihan: {
      A: "Pernyataan 1 adalah penyebab dan 2 adalah akibat.",
      B: "Pernyataan 2 adalah penyebab utama dan Pernyataan 1 adalah akibat langsung.",
      C: "Kedua pernyataan merupakan akibat dari bencana alam.",
      D: "Kedua pernyataan tidak saling berhubungan.",
      E: "Pernyataan 1 dan 2 adalah penyebab independen."
    },
    kunci: "B"
  },
  {
    id: 29,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Terdapat 5 tahapan perakitan (T1, T2, T3, T4, T5). T1 harus dilakukan sebelum T2. T3 dilakukan setelah T2. T4 dilakukan sebelum T1. T5 dilakukan paling akhir. Urutan alur kerja perakitan yang sah dari awal adalah...",
    pilihan: {
      A: "T1, T4, T2, T3, T5",
      B: "T4, T2, T1, T3, T5",
      C: "T4, T1, T2, T3, T5",
      D: "T1, T2, T3, T4, T5",
      E: "T4, T1, T3, T2, T5"
    },
    kunci: "C"
  },
  {
    id: 30,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua komponen yang terbuat dari bahan alumunium bersifat tahan karat.\nPremis 2: Sebagian rangka kendaraan terbuat dari bahan alumunium.\nKesimpulan yang paling sah adalah...",
    pilihan: {
      A: "Sebagian rangka kendaraan bersifat tahan karat.",
      B: "Semua rangka kendaraan tahan karat.",
      C: "Tidak ada rangka kendaraan yang tahan karat.",
      D: "Semua bahan yang tahan karat adalah alumunium.",
      E: "Sebagian komponen baja tahan karat."
    },
    kunci: "A"
  },

  // --- SOAL 31 - 35 ---
  {
    id: 31,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Analisislah hubungan analogi kata berikut:\nKALIPER : DIAMETER POROS = ... : ...",
    pilihan: {
      A: "Kunci Momen : Baut",
      B: "Mistar : Panjang",
      C: "Manometer : Tekanan",
      D: "Multitester : Tegangan Listrik",
      E: "Termometer : Suhu Mesin"
    },
    kunci: "D"
  },
  {
    id: 32,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Pernyataan 1: Pasokan komponen utama dari vendor mengalami keterlambatan pengiriman.\nPernyataan 2: Target produksi harian mobil di pabrik tidak memenuhi kuota.\nHubungan kausalitas kedua pernyataan tersebut adalah...",
    pilihan: {
      A: "Kedua pernyataan adalah akibat dari pemogokan buruh.",
      B: "Pernyataan 2 adalah penyebab dan Pernyataan 1 adalah akibat.",
      C: "Kedua pernyataan tidak memiliki kaitan logis.",
      D: "Pernyataan 1 dan 2 adalah penyebab independen.",
      E: "Pernyataan 1 adalah penyebab utama dan Pernyataan 2 adalah akibat langsung."
    },
    kunci: "E"
  },
  {
    id: 33,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Sistem penilaian uji fisik mahasiswa AKTI: Nilai Fajar lebih tinggi dari Gilang. Nilai Hendra sama dengan Fajar. Nilai Iwan lebih rendah dari Gilang. Urutan dari nilai tertinggi adalah...",
    pilihan: {
      A: "Hendra/Fajar, Gilang, Iwan",
      B: "Fajar, Hendra, Gilang, Iwan",
      C: "Gilang, Fajar, Hendra, Iwan",
      D: "Iwan, Gilang, Fajar, Hendra",
      E: "Fajar, Iwan, Gilang, Hendra"
    },
    kunci: "B"
  },
  {
    id: 34,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Jika teknisi memakai kacamata pelindung (goggles), maka risiko cedera mata saat menggerinda dapat dicegah.\nPremis 2: Risiko cedera mata teknisi saat menggerinda dapat dicegah.\nKesimpulan logis dari premis di atas adalah...",
    pilihan: {
      A: "Teknisi dipastikan menggerinda tanpa alat.",
      B: "Mesin gerinda dalam kondisi rusak.",
      C: "Mungkin teknisi memakai kacamata pelindung (goggles).",
      D: "Teknisi tidak memakai kacamata pelindung.",
      E: "Kacamata pelindung telah pecah."
    },
    kunci: "C"
  },
  {
    id: 35,
    subtest: "Penalaran Umum (Penalaran Logis & Verbal/Analitis)",
    soal: "Premis 1: Semua robot pemotong menggunakan teknologi sinar laser murni.\nPremis 2: Robot X adalah robot pemotong di lini bodi.\nKesimpulan yang sah dan sah secara formal adalah...",
    pilihan: {
      A: "Robot X menggunakan teknologi sinar laser murni.",
      B: "Robot X tidak menggunakan sinar laser.",
      C: "Semua yang menggunakan laser murni adalah Robot X.",
      D: "Robot X adalah alat potong manual.",
      E: "Sebagian robot pemotong tidak menggunakan laser."
    },
    kunci: "A"
  }
];
