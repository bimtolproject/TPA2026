// PART 1: Matematika (Logika Numerik & Matematika Praktis) - 60 Soal Variatif
const bankMatematika = [
  // --- SOAL 1 - 5 ---
  {
    id: 1,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah pabrik perakitan mobil memiliki Target Produksi Line 3 = 2.500 unit dengan Defect = 50 unit. Bobot efisiensi ditentukan: defect <= 3% (bobot 5), defect 3-5% (bobot 4), defect > 5% (bobot 2). Berapakah Skor Bersih Line 3 jika Skor = (Target - Defect) x Bobot Efisiensi?",
    pilihan: {
      A: "11.250 poin",
      B: "10.000 poin",
      C: "9.800 poin",
      D: "12.250 poin",
      E: "14.090 poin"
    },
    kunci: "D"
  },
  {
    id: 2,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jumlah muatan maksimum truk logistik A dinyatakan dengan 4x = 96 dan truk B dinyatakan dengan 6y = 126. Jika fungsi biaya operasional terapan dinyatakan dengan C = (x + y)^2, hitunglah nilai biaya operasional C!",
    pilihan: {
      A: "1.825",
      B: "1.936",
      C: "2.116",
      D: "2.205",
      E: "2.025"
    },
    kunci: "E"
  },
  {
    id: 3,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah pabrik stamping komponen memiliki 12 mesin CNC yang mampu menyelesaikan 180 unit suku cadang dalam waktu 4 jam. Jika pabrik menambah 4 mesin CNC yang sejenis, berapa total unit suku cadang yang dapat dihasilkan dalam waktu 6 jam?",
    pilihan: {
      A: "320 unit",
      B: "360 unit",
      C: "400 unit",
      D: "280 unit",
      E: "420 unit"
    },
    kunci: "B"
  },
  {
    id: 4,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika 15 orang pekerja di lini pengecatan dapat menyelesaikan pengecatan bodi mobil dalam waktu 8 hari, berapa hari yang dibutuhkan jika jumlah pekerja ditambah 5 orang (dengan kecepatan kerja sama)?",
    pilihan: {
      A: "4 hari",
      B: "5 hari",
      C: "6 hari",
      D: "7 hari",
      E: "6,5 hari"
    },
    kunci: "C"
  },
  {
    id: 5,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Data jumlah cacat pengelasan di 5 stasiun kerja adalah sebagai berikut: 12, 18, 15, 20, dan 10. Berapakah rata-rata (mean) cacat pengelasan per stasiun kerja?",
    pilihan: {
      A: "15 unit",
      B: "14 unit",
      C: "16 unit",
      D: "13 unit",
      E: "17 unit"
    },
    kunci: "A"
  },

  // --- SOAL 6 - 10 ---
  {
    id: 6,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah tangki oli hidrolic bervolume 1.200 liter terisi 3/5 bagian. Jika oli dipompa keluar sebanyak 25% dari isi awal tangki tersebut, berapa liter sisa oli di dalam tangki?",
    pilihan: {
      A: "480 liter",
      B: "520 liter",
      C: "600 liter",
      D: "540 liter",
      E: "450 liter"
    },
    kunci: "D"
  },
  {
    id: 7,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika persamaan kecepatan lengan robot industri dinyatakan dengan 3a + 5b = 85 dan a - 2b = 1, tentukan nilai dari (2a + b)!",
    pilihan: {
      A: "45",
      B: "50",
      C: "52",
      D: "55",
      E: "47"
    },
    kunci: "E"
  },
  {
    id: 8,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Berikut adalah data waktu siklus (detik) dari 7 robot pemotong plat: 42, 38, 45, 40, 38, 50, 48. Nilai median dan modus dari data tersebut berturut-turut adalah...",
    pilihan: {
      A: "40 dan 42",
      B: "42 dan 38",
      C: "38 dan 42",
      D: "42 dan 40",
      E: "45 dan 38"
    },
    kunci: "B"
  },
  {
    id: 9,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Suatu mesin pengepakan beroperasi 8 jam sehari dan mengonsumsi daya listrik 4,5 kWh per jam. Jika tarif listrik industri Rp1.200/kWh, berapa biaya listrik operasional mesin tersebut selama 30 hari?",
    pilihan: {
      A: "Rp1.180.000",
      B: "Rp1.250.000",
      C: "Rp1.296.000",
      D: "Rp1.320.000",
      E: "Rp1.350.000"
    },
    kunci: "C"
  },
  {
    id: 10,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Dua buah lini produksi (A dan B) menghasilkan total 450 komponen per jam. Jika kapasitas lini A adalah 4/5 dari kapasitas lini B, berapakah produksi lini B dalam satu jam?",
    pilihan: {
      A: "250 unit",
      B: "200 unit",
      C: "225 unit",
      D: "270 unit",
      E: "240 unit"
    },
    kunci: "A"
  },

  // --- SOAL 11 - 15 ---
  {
    id: 11,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah tangki BBM uji coba berbentuk balok memiliki panjang 2,5 meter, lebar 1,2 meter, dan tinggi 1 meter. Berapa liter kapasitas penuh tangki tersebut? (1 m³ = 1.000 liter)",
    pilihan: {
      A: "2.500 liter",
      B: "2.800 liter",
      C: "3.200 liter",
      D: "3.000 liter",
      E: "3.500 liter"
    },
    kunci: "D"
  },
  {
    id: 12,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sederhanakan bentuk aljabar berikut: (8x²y - 12xy²) / (4xy)",
    pilihan: {
      A: "2x + 3y",
      B: "4x - 3y",
      C: "2x - 4y",
      D: "x - 3y",
      E: "2x - 3y"
    },
    kunci: "E"
  },
  {
    id: 13,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Nilai rata-rata tes calon mahasiswa pada 4 kelompok adalah 75, 80, 85, dan 90 dengan jumlah peserta masing-masing kelompok 10, 15, 20, dan 5 orang. Berapakah rata-rata gabungan seluruh peserta?",
    pilihan: {
      A: "80,0",
      B: "81,5",
      C: "82,0",
      D: "83,5",
      E: "82,5"
    },
    kunci: "B"
  },
  {
    id: 14,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Harga modal pembuatan 1 set transmisi manual adalah Rp4.500.000. Jika perusahaan ingin mengambil keuntungan sebesar 18% setelah memberikan diskon 10% kepada distributor, berapakah harga katalog sebelum diskon?",
    pilihan: {
      A: "Rp5.500.000",
      B: "Rp5.800.000",
      C: "Rp5.900.000",
      D: "Rp6.000.000",
      E: "Rp6.200.000"
    },
    kunci: "C"
  },
  {
    id: 15,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Hasil pengukuran diameter poros transmisi (mm) oleh QC: 20.1, 20.3, 20.2, 20.1, 20.4, 20.1, 20.2. Nilai modus data tersebut adalah...",
    pilihan: {
      A: "20.1 mm",
      B: "20.2 mm",
      C: "20.3 mm",
      D: "20.4 mm",
      E: "20.15 mm"
    },
    kunci: "A"
  },

  // --- SOAL 16 - 20 ---
  {
    id: 16,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Lini Assembly 4 memiliki Target Produksi = 1.000 unit dan Defect = 80 unit. Persentase defect > 5% mendapat bobot efisiensi = 2. Hitunglah Skor Bersih Line 4!",
    pilihan: {
      A: "1.800 poin",
      B: "1.920 poin",
      C: "2.000 poin",
      D: "1.840 poin",
      E: "1.760 poin"
    },
    kunci: "D"
  },
  {
    id: 17,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika 5x - 3 = 2x + 12, maka nilai dari x² - 4 adalah...",
    pilihan: {
      A: "21",
      B: "16",
      C: "25",
      D: "12",
      E: "21"
    },
    kunci: "E"
  },
  {
    id: 18,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Seorang pengemudi forklift mengangkut 450 box barang dalam 6 kali jalan. Berapa kali perjalanan yang diperlukan forklift tersebut untuk mengangkut 1.050 box barang?",
    pilihan: {
      A: "12 kali",
      B: "14 kali",
      C: "15 kali",
      D: "16 kali",
      E: "10 kali"
    },
    kunci: "B"
  },
  {
    id: 19,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Gaji 5 orang operator junior adalah Rp4.000.000/bulan dan 3 orang operator senior adalah Rp6.000.000/bulan. Rata-rata gaji seluruh operator di stasiun tersebut adalah...",
    pilihan: {
      A: "Rp4.500.000",
      B: "Rp4.800.000",
      C: "Rp4.750.000",
      D: "Rp5.000.000",
      E: "Rp4.600.000"
    },
    kunci: "C"
  },
  {
    id: 20,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Kecepatan pemotongan mesin laser A adalah 1,2 m/menit dan mesin B adalah 1,8 m/menit. Jika kedua mesin bekerja bersamaan memotong plat sepanjang 150 meter, berapa menit waktu yang dibutuhkan?",
    pilihan: {
      A: "50 menit",
      B: "60 menit",
      C: "45 menit",
      D: "55 menit",
      E: "40 menit"
    },
    kunci: "A"
  },

  // --- SOAL 21 - 25 ---
  {
    id: 21,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah lembaran plat besi berukuran 2m x 1m dipotong menjadi persegi-persegi kecil berukuran 20cm x 20cm. Berapa jumlah maksimal potongan persegi yang bisa diperoleh?",
    pilihan: {
      A: "40 buah",
      B: "45 buah",
      C: "60 buah",
      D: "50 buah",
      E: "100 buah"
    },
    kunci: "D"
  },
  {
    id: 22,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika a : b = 2 : 3 dan b : c = 4 : 5, maka perbandingan a : c adalah...",
    pilihan: {
      A: "2 : 5",
      B: "8 : 12",
      C: "6 : 15",
      D: "3 : 5",
      E: "8 : 15"
    },
    kunci: "E"
  },
  {
    id: 23,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Nilai simpangan rata-rata atau rata-rata hitung dari data hasil presisi cetakan: 8, 9, 10, 11, 12 adalah...",
    pilihan: {
      A: "9,5",
      B: "10,0",
      C: "10,5",
      D: "11,0",
      E: "9,0"
    },
    kunci: "B"
  },
  {
    id: 24,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah pompa bahan bakar mengalirkan 180 liter solar dalam waktu 3 menit. Berapa debit aliran pompa tersebut dalam satuan liter/detik?",
    pilihan: {
      A: "0,5 L/s",
      B: "2,0 L/s",
      C: "1,0 L/s",
      D: "1,5 L/s",
      E: "3,0 L/s"
    },
    kunci: "C"
  },
  {
    id: 25,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Bentuk sederhana dari (3a²b³) x (4a³b) / (6a⁴b²) adalah...",
    pilihan: {
      A: "2ab²",
      B: "2a²b",
      C: "3ab",
      D: "2b²",
      E: "a²b²"
    },
    kunci: "A"
  },

  // --- SOAL 26 - 30 ---
  {
    id: 26,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Target produksi harian pabrik adalah 1.200 unit. Jika hingga siang hari baru tercapai 65%, berapa unit komponen lagi yang harus diproduksi hingga akhir shift?",
    pilihan: {
      A: "380 unit",
      B: "400 unit",
      C: "450 unit",
      D: "420 unit",
      E: "360 unit"
    },
    kunci: "D"
  },
  {
    id: 27,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Seorang teknisi mendapat diskon beruntun 10% dan 5% saat membeli peralatan alat ukur digital berharga Rp2.000.000. Berapa harga akhir yang harus dibayar?",
    pilihan: {
      A: "Rp1.700.000",
      B: "Rp1.750.000",
      C: "Rp1.800.000",
      D: "Rp1.680.000",
      E: "Rp1.710.000"
    },
    kunci: "E"
  },
  {
    id: 28,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Di suatu bengkel, rasio jumlah kunci pas metric terhadap inchi adalah 7 : 3. Jika total kunci ada 120 buah, berapakah selisih antara kunci metric dan inchi?",
    pilihan: {
      A: "36 buah",
      B: "48 buah",
      C: "42 buah",
      D: "50 buah",
      E: "84 buah"
    },
    kunci: "B"
  },
  {
    id: 29,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah drum pelumas berisi penuh 200 liter. Apabila digunakan 15 liter per hari untuk perawatan rutin, setelah berapa harikah drum tersebut menyisakan tepat 20 liter?",
    pilihan: {
      A: "10 hari",
      B: "11 hari",
      C: "12 hari",
      D: "13 hari",
      E: "14 hari"
    },
    kunci: "C"
  },
  {
    id: 30,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Hasil dari (1/2 + 2/3) : (3/4 - 1/3) adalah...",
    pilihan: {
      A: "14/5",
      B: "12/7",
      C: "7/5",
      D: "10/3",
      E: "5/3"
    },
    kunci: "A"
  },

  // --- SOAL 31 - 35 ---
  {
    id: 31,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Dalam sampel 500 produk baut, ditemukan 15 baut berulir rusak. Berapa persentase tingkat keberhasilan (bebas cacat) produksi baut tersebut?",
    pilihan: {
      A: "96,5%",
      B: "98,0%",
      C: "95,0%",
      D: "97,0%",
      E: "97,5%"
    },
    kunci: "D"
  },
  {
    id: 32,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Luas penampang sebuah selang hidrolik berbentuk lingkaran adalah 154 cm². Jika π = 22/7, berapakah jari-jari penampang selang tersebut?",
    pilihan: {
      A: "5 cm",
      B: "6 cm",
      C: "8 cm",
      D: "14 cm",
      E: "7 cm"
    },
    kunci: "E"
  },
  {
    id: 33,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah kendaraan uji melaju dengan kecepatan rata-rata 72 km/jam. Konversikan kecepatan kendaraan tersebut ke dalam satuan meter per detik (m/s)!",
    pilihan: {
      A: "15 m/s",
      B: "20 m/s",
      C: "25 m/s",
      D: "18 m/s",
      E: "22 m/s"
    },
    kunci: "B"
  },
  {
    id: 34,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika nilai x = 4 dan y = 3, maka nilai dari aljabar √(x² + 3y + 11) adalah...",
    pilihan: {
      A: "5",
      B: "7",
      C: "6",
      D: "8",
      E: "9"
    },
    kunci: "C"
  },
  {
    id: 35,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah lini perakitan membutuhkan waktu 45 detik untuk memasang 1 unit pintu mobil. Berapa unit pintu mobil yang dipasang dalam waktu 1,5 jam?",
    pilihan: {
      A: "120 unit",
      B: "100 unit",
      C: "110 unit",
      D: "125 unit",
      E: "130 unit"
    },
    kunci: "A"
  },

  // --- SOAL 36 - 40 ---
  {
    id: 36,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah kontainer bermuatan 2,4 ton suku cadang. Jika suku cadang tersebut dikemas dalam dus berbobot masing-masing 15 kg, berapa total dus di dalam kontainer?",
    pilihan: {
      A: "140 dus",
      B: "150 dus",
      C: "180 dus",
      D: "160 dus",
      E: "200 dus"
    },
    kunci: "D"
  },
  {
    id: 37,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Data konsumsi BBM (liter) 5 unit mesin generator: 18, 22, 20, 25, 15. Berapakah nilai jangkauan (range) dari konsumsi BBM tersebut?",
    pilihan: {
      A: "8 liter",
      B: "7 liter",
      C: "9 liter",
      D: "6 liter",
      E: "10 liter"
    },
    kunci: "E"
  },
  {
    id: 38,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah pabrik beroperasi 3 shift per hari. Shift I menghasilkan 35% total produksi, Shift II 40%, dan Shift III 300 unit. Berapa total produksi harian pabrik tersebut?",
    pilihan: {
      A: "1.000 unit",
      B: "1.200 unit",
      C: "1.500 unit",
      D: "1.100 unit",
      E: "1.250 unit"
    },
    kunci: "B"
  },
  {
    id: 39,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Suatu cetakan plat logam memerlukan campuran seng dan tembaga dengan rasio 2 : 5. Jika digunakan 30 kg tembaga, berapa kg seng yang diperlukan?",
    pilihan: {
      A: "10 kg",
      B: "14 kg",
      C: "12 kg",
      D: "15 kg",
      E: "16 kg"
    },
    kunci: "C"
  },
  {
    id: 40,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika nilai 2^(x + 1) = 32, berapakah nilai dari 3x - 2?",
    pilihan: {
      A: "10",
      B: "8",
      C: "12",
      D: "9",
      E: "11"
    },
    kunci: "A"
  },

  // --- SOAL 41 - 45 ---
  {
    id: 41,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Lini Assembly 1 memproduksi 1.500 unit dengan defect 30 unit (2%). Karena defect <= 3%, bobot efisiensi = 5. Berapakah skor bersih Line 1?",
    pilihan: {
      A: "7.100",
      B: "7.250",
      C: "7.400",
      D: "7.350",
      E: "7.500"
    },
    kunci: "D"
  },
  {
    id: 42,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah tangki silinder memiliki jari-jari alas 1 meter dan tinggi 3,5 meter. Berapa volume silinder tersebut jika π = 22/7?",
    pilihan: {
      A: "10 m³",
      B: "12 m³",
      C: "11 m³",
      D: "9,5 m³",
      E: "11,0 m³"
    },
    kunci: "E"
  },
  {
    id: 43,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Seorang QC memeriksa 120 komponen dan menemukan 6 unit defect. Berapa persentase komponen yang lolos QC (presisi baik)?",
    pilihan: {
      A: "92,5%",
      B: "95,0%",
      C: "94,0%",
      D: "96,0%",
      E: "93,5%"
    },
    kunci: "B"
  },
  {
    id: 44,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika p/q = 3/4 dan q/r = 2/5, tentukan nilai dari (p + r) / q!",
    pilihan: {
      A: "11/4",
      B: "13/4",
      C: "13/4",
      D: "11/4",
      E: "9/4"
    },
    kunci: "C"
  },
  {
    id: 45,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Seorang teknisi membutuhkan 3,5 jam untuk merakit 1 unit gearbox. Berapa waktu total yang dibutuhkan untuk merakit 6 unit gearbox sejenis?",
    pilihan: {
      A: "21 jam",
      B: "20 jam",
      C: "19,5 jam",
      D: "22 jam",
      E: "18 jam"
    },
    kunci: "A"
  },

  // --- SOAL 46 - 50 ---
  {
    id: 46,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Berapa rata-rata aritmatika dari deret bilangan prima antara 10 dan 20?",
    pilihan: {
      A: "14",
      B: "16",
      C: "13,5",
      D: "15",
      E: "15,25"
    },
    kunci: "D"
  },
  {
    id: 47,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah kabel tembaga sepanjang 120 meter dipotong dengan rasio 3 : 5. Berapa meter panjang potongan kabel yang lebih panjang?",
    pilihan: {
      A: "65 meter",
      B: "70 meter",
      C: "80 meter",
      D: "60 meter",
      E: "75 meter"
    },
    kunci: "E"
  },
  {
    id: 48,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Persamaan efisiensi biaya C dinyatakan sebagai C = 2x² - 12x + 25. Nilai minimum C dicapai pada saat x bernilai...",
    pilihan: {
      A: "2",
      B: "3",
      C: "4",
      D: "5",
      E: "6"
    },
    kunci: "B"
  },
  {
    id: 49,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Suatu proyek instalasi mesin ditargetkan selesai 30 hari oleh 12 teknisi. Setelah berjalan 10 hari, proyek dihentikan 5 hari. Agar selesai tepat waktu, berapa teknisi tambahan yang harus ditambah?",
    pilihan: {
      A: "3 orang",
      B: "5 orang",
      C: "4 orang",
      D: "6 orang",
      E: "2 orang"
    },
    kunci: "C"
  },
  {
    id: 50,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sederhanakan pecahan aljabar berikut: (x² - 9) / (x² + 5x + 6)",
    pilihan: {
      A: "(x - 3) / (x + 2)",
      B: "(x + 3) / (x + 2)",
      C: "(x - 3) / (x - 2)",
      D: "(x + 3) / (x - 2)",
      E: "(x - 2) / (x + 3)"
    },
    kunci: "A"
  },

  // --- SOAL 51 - 55 ---
  {
    id: 51,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Nilai rata-rata tes matematika dari 19 siswa adalah 7,2. Jika dimasukkan nilai 1 siswa susulan, rata-ratanya menjadi 7,3. Berapakah nilai siswa susulan tersebut?",
    pilihan: {
      A: "8,8",
      B: "9,0",
      C: "8,5",
      D: "9,2",
      E: "9,5"
    },
    kunci: "D"
  },
  {
    id: 52,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah katrol listrik mengangkat beban 600 kg setinggi 10 meter dalam waktu 12 detik. Berapa daya kerja katrol tersebut dalam satuan kW? (Gunakan g = 10 m/s²)",
    pilihan: {
      A: "4,0 kW",
      B: "6,0 kW",
      C: "5,5 kW",
      D: "4,5 kW",
      E: "5,0 kW"
    },
    kunci: "E"
  },
  {
    id: 53,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika log 2 = 0,301 dan log 3 = 0,477, maka nilai dari log 12 adalah...",
    pilihan: {
      A: "1,055",
      B: "1,079",
      C: "1,120",
      D: "0,980",
      E: "1,025"
    },
    kunci: "B"
  },
  {
    id: 54,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Kecepatan alir mesin filling cair adalah 250 ml per 2 detik. Berapa liter cairan yang dapat diisikan mesin tersebut selama 1 menit penuh?",
    pilihan: {
      A: "6,5 liter",
      B: "8,0 liter",
      C: "7,5 liter",
      D: "7,0 liter",
      E: "9,0 liter"
    },
    kunci: "C"
  },
  {
    id: 55,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah conveyor belt memiliki panjang 60 meter dan bergerak dengan kecepatan 1,5 m/s. Berapa waktu yang dibutuhkan komponen untuk berjalan dari ujung ke ujung conveyor?",
    pilihan: {
      A: "40 detik",
      B: "45 detik",
      C: "50 detik",
      D: "35 detik",
      E: "30 detik"
    },
    kunci: "A"
  },

  // --- SOAL 56 - 60 ---
  {
    id: 56,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Toko perlengkapan teknik memberikan diskon 20% untuk semua jenis tang. Jika teknisi membayar Rp64.000 untuk sebuah tang kombinasi, berapa harga asli sebelum diskon?",
    pilihan: {
      A: "Rp75.000",
      B: "Rp82.000",
      C: "Rp85.000",
      D: "Rp80.000",
      E: "Rp90.000"
    },
    kunci: "D"
  },
  {
    id: 57,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Suatu pipa besi berdiameter luar 10 cm dan tebal dinding pipa 0,5 cm. Berapakah diameter dalam pipa tersebut?",
    pilihan: {
      A: "9,5 cm",
      B: "8,5 cm",
      C: "9,2 cm",
      D: "8,8 cm",
      E: "9,0 cm"
    },
    kunci: "E"
  },
  {
    id: 58,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Jika (2x - 5) / 3 = 5, berapakah nilai dari 3x + 2?",
    pilihan: {
      A: "28",
      B: "32",
      C: "30",
      D: "34",
      E: "36"
    },
    kunci: "B"
  },
  {
    id: 59,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Data waktu henti mesin (downtime) dalam menit selama seminggu: 15, 20, 0, 10, 25, 30, 15. Berapakah nilai median dari downtime tersebut?",
    pilihan: {
      A: "10 menit",
      B: "20 menit",
      C: "15 menit",
      D: "18 menit",
      E: "25 menit"
    },
    kunci: "C"
  },
  {
    id: 60,
    subtest: "Matematika (Logika Numerik & Matematika Praktis)",
    soal: "Sebuah pelat baja berukuran 120 cm x 80 cm akan dicat di kedua sisinya (atas dan bawah). Berapakah total luas permukaan pelat yang dicat dalam m²?",
    pilihan: {
      A: "1,92 m²",
      B: "0,96 m²",
      C: "1,44 m²",
      D: "2,10 m²",
      E: "2,40 m²"
    },
    kunci: "A"
  }
];
