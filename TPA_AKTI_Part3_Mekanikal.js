// PART 3: Penalaran Umum (Penalaran Mekanikal & IPAS Terapan) - 35 Soal Variatif
const bankMekanikal = [
  // --- SOAL 1 - 5 ---
  {
    id: 1,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah pusat distribusi logistik beroperasi selama 2 hari 12 jam. Setiap 60 menit sekali dilakukan pengecekan otomatis selama 10 menit. Jika waktu pengecekan tetap dihitung sebagai waktu operasional reguler, berapa total waktu operasional keseluruhan dalam satuan detik?",
    pilihan: {
      A: "216.000 detik",
      B: "230.000 detik",
      C: "240.000 detik",
      D: "252.000 detik",
      E: "260.000 detik"
    },
    kunci: "D"
  },
  {
    id: 2,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Roda Gigi A memiliki 15 gigi berputar searah jarum jam dengan kecepatan 120 rpm. Roda Gigi A terhubung langsung (bersinggungan luar) dengan Roda Gigi B yang memiliki 45 gigi. Bagaimanakah arah dan kecepatan putaran Roda Gigi B?",
    pilihan: {
      A: "Searah jarum jam, 40 rpm",
      B: "Berlawanan arah jarum jam, 360 rpm",
      C: "Searah jarum jam, 360 rpm",
      D: "Berlawanan arah jarum jam, 120 rpm",
      E: "Berlawanan arah jarum jam, 40 rpm"
    },
    kunci: "E"
  },
  {
    id: 3,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sistem rem hidrolik mobil memiliki piston input A1 dan piston output A2 dengan perbandingan luas A2 = 5 x A1. Jika gaya injakan pedal rem pada piston input adalah 80 N, berapakah dorongan gaya mekanis yang dihasilkan pada piston output A2?",
    pilihan: {
      A: "200 N",
      B: "400 N",
      C: "160 N",
      D: "500 N",
      E: "320 N"
    },
    kunci: "B"
  },
  {
    id: 4,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah tuas (pengungkit) jenis pertama digunakan untuk mengangkat beban sebesar 900 N. Jika panjang lengan beban adalah 0,5 meter dan panjang lengan kuasa adalah 1,5 meter, berapakah gaya kuasa minimal yang dibutuhkan untuk mengangkat beban tersebut?",
    pilihan: {
      A: "450 N",
      B: "350 N",
      C: "300 N",
      D: "250 N",
      E: "200 N"
    },
    kunci: "C"
  },
  {
    id: 5,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Ketika sebuah mobil pengangkut komponen mendadak direm secara tiba-tiba, benda-benda yang ada di dalam bak mobil akan terdorong ke arah depan. Fenomena fisika ini merupakan contoh penerapan dari...",
    pilihan: {
      A: "Hukum I Newton (Inersia / Kelembaman)",
      B: "Hukum II Newton (F = m.a)",
      C: "Hukum III Newton (Aksi - Reaksi)",
      D: "Hukum Pascal (Tekanan Fluida)",
      E: "Hukum Kekekalan Energi Mekanik"
    },
    kunci: "A"
  },

  // --- SOAL 6 - 10 ---
  {
    id: 6,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah katrol bergerak tunggal digunakan oleh teknisi untuk mengangkat mesin seberat 1.200 N. Berapakah besar gaya tarik (kuasa) minimal yang harus dikeluarkan oleh teknisi tersebut?",
    pilihan: {
      A: "1.200 N",
      B: "800 N",
      C: "400 N",
      D: "600 N",
      E: "300 N"
    },
    kunci: "D"
  },
  {
    id: 7,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Suhu oli pelumas dalam tangki pendingin mesin terpantau sebesar 60°C. Jika diukur menggunakan termometer skala Fahrenheit, berapakah nilai suhu oli tersebut?",
    pilihan: {
      A: "108°F",
      B: "120°F",
      C: "135°F",
      D: "145°F",
      E: "140°F"
    },
    kunci: "E"
  },
  {
    id: 8,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Manakah di bawah ini yang merupakan besaran turunan beserta satuan internasionalnya (SI) yang tepat dalam mekanika teknik?",
    pilihan: {
      A: "Massa - Kilogram (kg)",
      B: "Gaya - Newton (N)",
      C: "Panjang - Meter (m)",
      D: "Waktu - Detik (s)",
      E: "Suhu - Kelvin (K)"
    },
    kunci: "B"
  },
  {
    id: 9,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Tiga buah roda gigi A, B, dan C saling bersinggungan secara berurutan dalam satu baris. Roda A berputar searah jarum jam. Bagaimanakah arah putaran Roda Gigi C?",
    pilihan: {
      A: "Berlawanan arah jarum jam",
      B: "Tidak berputar",
      C: "Searah jarum jam",
      D: "Berputar acak",
      E: "Berputar bolak-balik"
    },
    kunci: "C"
  },
  {
    id: 10,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah alat dongkrak hidrolik memiliki piston kecil bersudut A1 = 2 cm² dan piston besar A2 = 50 cm². Jika beban mobil yang diangkat pada A2 adalah 10.000 N, berapa gaya input F1 yang harus diberikan pada piston kecil?",
    pilihan: {
      A: "400 N",
      B: "500 N",
      C: "300 N",
      D: "250 N",
      E: "200 N"
    },
    kunci: "A"
  },

  // --- SOAL 11 - 15 ---
  {
    id: 11,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Gaya F bekerja pada benda bermassa m sehingga menghasilkan percepatan a. Jika massa benda dijadikan 2 kali semula dan gaya F tetap, bagaimanakah percepatan benda yang baru?",
    pilihan: {
      A: "2 kali percepatan semula",
      B: "4 kali percepatan semula",
      C: "Tetap tidak berubah",
      D: "1/2 kali percepatan semula",
      E: "1/4 kali percepatan semula"
    },
    kunci: "D"
  },
  {
    id: 12,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Pengungkit jenis ketiga (dimana titik kuasa berada di antara titik tumpu dan titik beban) memiliki ciri utama yaitu...",
    pilihan: {
      A: "Selalu menghasilkan keuntungan mekanik > 1",
      B: "Mengubah arah gaya beban menjadi berlawanan",
      C: "Titik tumpu selalu berada di ujung kanan",
      D: "Selalu membutuhkan gaya kuasa yang lebih besar dari beban, namun menang dalam jarak gerakan",
      E: "Titik beban berada di tengah-tengah"
    },
    kunci: "E"
  },
  {
    id: 13,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah komponen besi bermassa 50 kg dipindahkan menggunakan bidang miring sepanjang 4 meter menuju bak truk setinggi 1 meter. Berapakah keuntungan mekanis (KM) ideal dari bidang miring tersebut?",
    pilihan: {
      A: "2",
      B: "4",
      C: "5",
      D: "8",
      E: "10"
    },
    kunci: "B"
  },
  {
    id: 14,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Teknisi melakukan penimbangan massa blok silinder sebesar 2,5 ton. Nilai massa tersebut jika dikonversikan ke dalam satuan Gram (g) adalah...",
    pilihan: {
      A: "250.000 g",
      B: "25.000.000 g",
      C: "2.500.000 g",
      D: "250.000.000 g",
      E: "25.000 g"
    },
    kunci: "C"
  },
  {
    id: 15,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Dua buah katrol tetap dan dua katrol bergerak digabungkan membentuk sistem takal katrol (4 tali penyangga beban). Berapakah gaya tarik minimal untuk mengangkat beban 800 N?",
    pilihan: {
      A: "200 N",
      B: "400 N",
      C: "100 N",
      D: "800 N",
      E: "150 N"
    },
    kunci: "A"
  },

  // --- SOAL 16 - 20 ---
  {
    id: 16,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah piringan roda gila (flywheel) berputar sebanyak 1.800 putaran per menit (rpm). Berapakah frekuensi putaran piringan tersebut dalam satuan Hertz (Hz)?",
    pilihan: {
      A: "18 Hz",
      B: "60 Hz",
      C: "180 Hz",
      D: "30 Hz",
      E: "90 Hz"
    },
    kunci: "D"
  },
  {
    id: 17,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Suatu mesin mengalami overheating dengan suhu terukur sebesar 353 Kelvin (K). Berapakah suhu mesin tersebut jika dikonversikan ke dalam derajat Celsius (°C)?",
    pilihan: {
      A: "70°C",
      B: "85°C",
      C: "90°C",
      D: "100°C",
      E: "80°C"
    },
    kunci: "E"
  },
  {
    id: 18,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Prinsip aksi-reaksi (Hukum III Newton) dapat dilihat secara jelas pada mekanisme kerja industri otomotif yaitu pada saat...",
    pilihan: {
      A: "Lengan robotik diam menahan beban plat",
      B: "Dorongan gas buang ke belakang yang menghasilkan gaya dorong ke depan pada roket/jet",
      C: "Kompresor menyimpan udara bertekanan tinggi",
      D: "Mobil melaju di jalan datar dengan kecepatan konstan",
      E: "Pengereman cakram hidrolik"
    },
    kunci: "B"
  },
  {
    id: 19,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah sabuk transmisi (v-belt) menghubungkan Pulley Driver A (diameter 10 cm) dengan Pulley Driven B (diameter 30 cm). Jika Pulley A berputar 600 rpm, berapakah kecepatan putar Pulley B?",
    pilihan: {
      A: "1.800 rpm",
      B: "300 rpm",
      C: "200 rpm",
      D: "400 rpm",
      E: "150 rpm"
    },
    kunci: "C"
  },
  {
    id: 20,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Satuan gaya dalam SI adalah Newton (N). Jika diuraikan berdasarkan besaran pokok penyusunnya, 1 Newton setara dengan...",
    pilihan: {
      A: "1 kg.m/s²",
      B: "1 kg.m²/s²",
      C: "1 kg/m.s",
      D: "1 kg.m/s",
      E: "1 kg.m²/s"
    },
    kunci: "A"
  },

  // --- SOAL 21 - 25 ---
  {
    id: 21,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah katrol tetap digunakan untuk mengangkat komponen mesin seberat 450 N. Gaya tarik kuasa minimal yang diperlukan adalah...",
    pilihan: {
      A: "225 N",
      B: "150 N",
      C: "900 N",
      D: "450 N",
      E: "300 N"
    },
    kunci: "D"
  },
  {
    id: 22,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Fluida oli hidrolik berada di dalam silinder tertutup. Jika gaya 100 N diberikan pada piston dengan luas 0,02 m², berapakah tekanan (P) yang diteruskan oleh fluida?",
    pilihan: {
      A: "2.000 Pa",
      B: "2.500 Pa",
      C: "4.000 Pa",
      D: "10.000 Pa",
      E: "5.000 Pa"
    },
    kunci: "E"
  },
  {
    id: 23,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah batang tuas simetris memiliki panjang total 2 meter dengan titik tumpu berada tepat di tengah. Jika di ujung kiri diletakkan beban 300 N, berapakah gaya kuasa yang harus diberikan di ujung kanan agar seimbang?",
    pilihan: {
      A: "150 N",
      B: "300 N",
      C: "600 N",
      D: "450 N",
      E: "200 N"
    },
    kunci: "B"
  },
  {
    id: 24,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Keuntungan utama menggunakan sistem roda transmisi bertingkat (gear train) dengan jumlah roda gigi genap adalah...",
    pilihan: {
      A: "Meningkatkan daya tahan mesin dua kali lipat",
      B: "Menghilangkan gaya gesek antar roda",
      C: "Membuat arah putaran roda output berlawanan dengan arah putaran roda input",
      D: "Membuat arah putaran roda output sama dengan arah putaran roda input",
      E: "Menurunkan berat fisik mesin secara drastis"
    },
    kunci: "C"
  },
  {
    id: 25,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Suatu fluida dalam pipa mengalir dengan debit 0,05 m³/s. Jika luas penampang pipa adalah 0,01 m², berapakah kelajuan aliran fluida di dalam pipa tersebut?",
    pilihan: {
      A: "5 m/s",
      B: "2 m/s",
      C: "10 m/s",
      D: "0,5 m/s",
      E: "2,5 m/s"
    },
    kunci: "A"
  },

  // --- SOAL 26 - 30 ---
  {
    id: 26,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Perbedaan mendasar antara katrol tetap dan katrol bergerak dalam aplikasi teknis bengkel adalah...",
    pilihan: {
      A: "Katrol tetap melipatgandakan gaya, katrol bergerak hanya mengubah arah gaya",
      B: "Katrol bergerak memiliki Keuntungan Mekanis = 1",
      C: "Katrol tetap membutuhkan tali yang lebih panjang",
      D: "Katrol tetap hanya mengubah arah gaya, sedangkan katrol bergerak melipatgandakan gaya kuasa menjadi 2 kali",
      E: "Katrol bergerak tidak memerlukan poros penahan"
    },
    kunci: "D"
  },
  {
    id: 27,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Suatu zat cair pendingin mesin memiliki massa jenis 1,2 g/cm³. Jika konversikan ke dalam satuan standar internasional (kg/m³), nilainya adalah...",
    pilihan: {
      A: "12 kg/m³",
      B: "120 kg/m³",
      C: "1.200.000 kg/m³",
      D: "12.000 kg/m³",
      E: "1.200 kg/m³"
    },
    kunci: "E"
  },
  {
    id: 28,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Benda A bermassa 10 kg bergerak dengan percepatan 3 m/s². Benda B bermassa 5 kg bergerak dengan percepatan 6 m/s². Perbandingan gaya F_A terhadap F_B adalah...",
    pilihan: {
      A: "2 : 1",
      B: "1 : 1",
      C: "1 : 2",
      D: "3 : 2",
      E: "4 : 1"
    },
    kunci: "B"
  },
  {
    id: 29,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Di bawah ini yang merupakan contoh penerapan Hukum Pascal pada bidang teknik otomotif adalah...",
    pilihan: {
      A: "Piston mesin pembakaran dalam",
      B: "Sistem suspensi pegas daun",
      C: "Dongkrak hidrolik dan mesin pres hidrolik",
      D: "Roda transmisi manual",
      E: "Mekanisme katup overhead valve"
    },
    kunci: "C"
  },
  {
    id: 30,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah tuas memiliki lengan kuasa 120 cm dan lengan beban 30 cm. Keuntungan mekanis (KM) dari tuas tersebut adalah...",
    pilihan: {
      A: "4",
      B: "3",
      C: "5",
      D: "6",
      E: "2"
    },
    kunci: "A"
  },

  // --- SOAL 31 - 35 ---
  {
    id: 31,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Tekanan udara di dalam tangki kompresor terukur 3 Bar. Jika 1 Bar setara dengan 100.000 Pascal (Pa), berapakah tekanan tangki kompresor dalam satuan Pascal?",
    pilihan: {
      A: "30.000 Pa",
      B: "300.000 Pa",
      C: "3.000.000 Pa",
      D: "300 Pa",
      E: "3.000 Pa"
    },
    kunci: "D"
  },
  {
    id: 32,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Suatu roda gigi heliks A (30 gigi) menggerakkan roda gigi B (90 gigi). Jika torsi input pada roda A adalah 50 Nm, berapakah torsi output pada roda B (mengabaikan efisiensi gesekan)?",
    pilihan: {
      A: "100 Nm",
      B: "120 Nm",
      C: "200 Nm",
      D: "180 Nm",
      E: "150 Nm"
    },
    kunci: "E"
  },
  {
    id: 33,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah benda jatuh bebas dari ketinggian tertentu di area manufaktur. Mengabaikan gesekan udara, besaran yang bernilai konstan selama benda jatuh adalah...",
    pilihan: {
      A: "Energi Kinetik",
      B: "Energi Mekanik Total",
      C: "Energi Potensial",
      D: "Kecepatan Jatuh",
      E: "Percepatan Sudut"
    },
    kunci: "B"
  },
  {
    id: 34,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Sebuah konveyor mengangkut bodi kendaraan sejauh 120 meter dalam waktu 2 menit. Berapakah kelajuan rata-rata konveyor tersebut?",
    pilihan: {
      A: "2 m/s",
      B: "60 m/s",
      C: "1 m/s",
      D: "0,5 m/s",
      E: "1,5 m/s"
    },
    kunci: "C"
  },
  {
    id: 35,
    subtest: "Penalaran Umum (Penalaran Mekanikal & IPAS Terapan)",
    soal: "Penggunaan oli pelumas pada bidang kontak dua roda gigi bersinggungan bertujuan utama untuk...",
    pilihan: {
      A: "Meminimalkan gaya gesek dan mencegah keausan material",
      B: "Menambah massa roda gigi",
      C: "Meningkatkan jumlah gigi roda",
      D: "Mengubah arah putaran roda gigi",
      E: "Menghilangkan gaya gravitasi pada roda"
    },
    kunci: "A"
  }
];
