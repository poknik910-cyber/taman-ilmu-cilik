/* Bank soalan Tahun 1 (dari app Cerdik Bersama Sumayyah) — DSKP KSSR Tahun 1 */
var CERDIK_T1 = [
{
 id: "bm", name: "Bahasa Melayu", glyph: "Aa", lang: "ms", hue: "coral",
 topics: [
  { t: "Huruf & Vokal", q: [
   ["Yang manakah huruf vokal?", "a", "b", "c", "d"],
   ["Berapakah jumlah huruf vokal dalam abjad?", "5", "4", "6", "3"],
   ["Berapakah jumlah huruf dalam abjad?", "26", "24", "25", "28"],
   ["Huruf selepas b ialah ...", "c", "a", "d", "e"],
   ["Huruf sebelum g ialah ...", "f", "h", "e", "d"],
   ["Huruf besar bagi m ialah ...", "M", "N", "W", "H"],
   ["Huruf kecil bagi R ialah ...", "r", "n", "p", "k"],
   ["Perkataan 'ikan' bermula dengan huruf vokal ...", "i", "a", "e", "u"],
   ["Yang manakah huruf konsonan?", "k", "a", "i", "o"],
   ["Perkataan 'ular' bermula dengan huruf ...", "u", "o", "a", "l"]
  ]},
  { t: "Suku Kata", q: [
   ["Berapakah suku kata dalam perkataan 'buku'?", "2", "1", "3", "4"],
   ["Berapakah suku kata dalam perkataan 'sekolah'?", "3", "2", "4", "1"],
   ["Cantumkan suku kata: ba + ju", "baju", "jaba", "bajo", "buja"],
   ["Cantumkan suku kata: ma + ta", "mata", "tama", "mota", "mutu"],
   ["Suku kata pertama bagi 'kucing' ialah ...", "ku", "cing", "ka", "ki"],
   ["Suku kata terakhir bagi 'meja' ialah ...", "ja", "me", "je", "ma"],
   ["Cantumkan suku kata: pe + nyu", "penyu", "penya", "peyu", "punyu"],
   ["Berapakah suku kata dalam perkataan 'kereta'?", "3", "2", "4", "1"],
   ["Pecahkan perkataan 'rumah' kepada suku kata.", "ru-mah", "rum-ah", "r-umah", "ruma-h"],
   ["Cantumkan suku kata: bu + nga", "bunga", "bangu", "bungi", "banga"]
  ]},
  { t: "Gambar & Perkataan", q: [
   ["Apakah nama haiwan ini?", "kucing", "anjing", "arnab", "ayam", {v: "🐱"}],
   ["Apakah nama buah ini?", "pisang", "betik", "epal", "nanas", {v: "🍌"}],
   ["Gambar ini ialah ...", "rumah", "sekolah", "kedai", "masjid", {v: "🏠"}],
   ["Apakah nama kenderaan ini?", "kereta", "bas", "basikal", "lori", {v: "🚗"}],
   ["Apakah nama haiwan ini?", "ikan", "ketam", "udang", "sotong", {v: "🐟"}],
   ["Gambar ini ialah ...", "bulan", "bintang", "matahari", "awan", {v: "🌙"}],
   ["Apakah nama buah ini?", "epal", "oren", "anggur", "mangga", {v: "🍎"}],
   ["Gambar ini ialah ...", "buku", "beg", "pensel", "meja", {v: "📚"}],
   ["Apakah nama haiwan ini?", "gajah", "harimau", "zirafah", "kuda", {v: "🐘"}],
   ["Keadaan cuaca dalam gambar ialah ...", "hujan", "cerah", "kering", "salji", {v: "🌧️"}]
  ]},
  { t: "Ejaan", q: [
   ["Pilih ejaan yang betul.", "sekolah", "sekola", "skolah", "sekulah"],
   ["Pilih ejaan yang betul.", "guru", "gurou", "gru", "gurru"],
   ["Pilih ejaan yang betul.", "bendera", "bendra", "bandera", "bendira"],
   ["Pilih ejaan yang betul.", "pensel", "pinsel", "pensal", "pansel"],
   ["Pilih ejaan yang betul.", "kawan", "kawen", "kauan", "kwan"],
   ["Pilih ejaan yang betul.", "bermain", "bermaen", "bemain", "bermian"],
   ["Pilih ejaan yang betul.", "makan", "makkan", "maken", "mkan"],
   ["Lengkapkan: Saya pergi ke se_olah.", "k", "g", "c", "h"],
   ["Lengkapkan perkataan bahan bacaan ini: bu_u", "k", "g", "l", "t"],
   ["Pilih ejaan yang betul bagi gambar ini.", "bunga", "bungga", "bonga", "buga", {v: "🌺"}]
  ]},
  { t: "Kata Nama", q: [
   ["Yang manakah kata nama khas?", "Ahmad", "budak", "kucing", "meja"],
   ["Yang manakah kata nama am?", "kerusi", "Ali", "Melaka", "Siti"],
   ["Kata nama khas mesti dimulakan dengan huruf ...", "besar", "kecil", "vokal", "nombor"],
   ["Pilih ejaan nama tempat yang betul.", "Kuala Lumpur", "kuala lumpur", "Kuala lumpur", "kuala Lumpur"],
   ["'Sekolah Kebangsaan Seri Murni' ialah kata nama ...", "khas", "am", "kerja", "ganti"],
   ["Pilih kata nama am bagi haiwan.", "arnab", "berlari", "cantik", "Tompok"],
   ["Yang manakah nama hari?", "Isnin", "Januari", "Melaka", "Ahmad"],
   ["Yang manakah nama bulan?", "Mac", "Rabu", "Sabtu", "Johor"],
   ["'Ibu membeli ikan di pasar.' Pilih kata nama dalam ayat ini.", "pasar", "membeli", "di", "besar"],
   ["Yang manakah nama negeri di Malaysia?", "Kedah", "Bangkok", "Jakarta", "Manila"]
  ]},
  { t: "Kata Ganti Nama & Kata Tanya", q: [
   ["Kata ganti nama diri untuk diri sendiri ialah ...", "saya", "kamu", "dia", "mereka"],
   ["Kata ganti nama untuk orang yang sedang bercakap dengan kita ialah ...", "kamu", "saya", "dia", "mereka"],
   ["Ali dan Abu sedang bermain. ___ kawan baik saya.", "Mereka", "Dia", "Saya", "Kamu"],
   ["Kata ganti nama untuk seorang yang tiada di depan kita ialah ...", "dia", "saya", "kami", "kamu"],
   ["Kata tanya untuk bertanya tentang orang ialah ...", "siapa", "apa", "bila", "berapa"],
   ["___ harga buku itu?", "Berapakah", "Siapakah", "Bilakah", "Mengapakah"],
   ["___ kamu tinggal?", "Di manakah", "Siapakah", "Berapakah", "Apakah"],
   ["Kata tanya untuk bertanya tentang masa ialah ...", "bila", "siapa", "mana", "apa"],
   ["___ kamu menangis?", "Mengapa", "Siapa", "Berapa", "Di mana"],
   ["Ayat tanya diakhiri dengan tanda ...", "tanda soal (?)", "noktah (.)", "tanda seru (!)", "koma (,)"]
  ]},
  { t: "Kata Kerja & Kata Adjektif", q: [
   ["Yang manakah kata kerja?", "berlari", "cantik", "meja", "merah"],
   ["Adik ___ susu setiap pagi.", "minum", "makan", "tidur", "mandi"],
   ["Ayah ___ kereta di halaman rumah.", "membasuh", "memasak", "menulis", "menyanyi"],
   ["Yang manakah kata adjektif?", "tinggi", "menulis", "buku", "ibu"],
   ["Bunga itu sangat ___.", "cantik", "berlari", "membaca", "kerusi"],
   ["Gajah ialah haiwan yang ___.", "besar", "kecil", "ringan", "nipis"],
   ["Rasa gula ialah ...", "manis", "masin", "masam", "pahit"],
   ["Warna daun ialah ...", "hijau", "biru", "ungu", "hitam"],
   ["Kakak ___ buku cerita di perpustakaan.", "membaca", "memandu", "berenang", "menanam"],
   ["Perkataan yang menunjukkan perbuatan dipanggil kata ...", "kerja", "nama", "adjektif", "tanya"]
  ]},
  { t: "Penjodoh Bilangan", q: [
   ["se___ kucing", "ekor", "buah", "biji", "orang", {v: "🐈"}],
   ["se___ kereta", "buah", "ekor", "helai", "batang", {v: "🚙"}],
   ["se___ bola", "biji", "ekor", "orang", "helai", {v: "⚽"}],
   ["se___ baju", "helai", "biji", "buah", "batang", {v: "👕"}],
   ["se___ pensel", "batang", "biji", "keping", "ekor", {v: "✏️"}],
   ["se___ bunga", "kuntum", "ekor", "orang", "buah", {v: "🌷"}],
   ["se___ murid", "orang", "ekor", "buah", "batang"],
   ["se___ kasut", "pasang", "helai", "biji", "ekor", {v: "👟"}],
   ["se___ roti", "keping", "ekor", "orang", "kuntum", {v: "🍞"}],
   ["dua ___ rumah", "buah", "ekor", "orang", "biji", {v: "🏠🏠"}]
  ]},
  { t: "Lawan Kata & Ayat", q: [
   ["Lawan bagi 'besar' ialah ...", "kecil", "tinggi", "panjang", "berat"],
   ["Lawan bagi 'siang' ialah ...", "malam", "pagi", "petang", "tengah hari"],
   ["Lawan bagi 'panas' ialah ...", "sejuk", "cerah", "kering", "terang"],
   ["Lawan bagi 'tinggi' ialah ...", "rendah", "besar", "lebar", "gemuk"],
   ["Lawan bagi 'gembira' ialah ...", "sedih", "suka", "seronok", "riang"],
   ["Lawan bagi 'buka' ialah ...", "tutup", "masuk", "tolak", "angkat"],
   ["Susun menjadi ayat: makan / Ali / nasi", "Ali makan nasi.", "Nasi Ali makan.", "Makan nasi Ali.", "Ali nasi makan."],
   ["Ayat penyata diakhiri dengan tanda ...", "noktah (.)", "tanda soal (?)", "koma (,)", "tanda seru (!)"],
   ["Pilih ayat yang betul.", "Saya pergi ke sekolah.", "saya pergi ke sekolah.", "Saya pergi ke sekolah", "Saya ke pergi sekolah."],
   ["Ucapan apabila menerima hadiah ialah ...", "Terima kasih", "Selamat pagi", "Maaf", "Selamat jalan"]
  ]},
  { t: "Kefahaman & Simpulan Bahasa", q: [
   ["Siapakah nama kucing Aminah?", "Comel", "Tompok", "Oren", "Si Putih", {p: 1}],
   ["Apakah warna bulu Comel?", "putih", "hitam", "oren", "kelabu", {p: 1}],
   ["Bilakah Aminah memberi Comel makan?", "setiap pagi", "setiap malam", "setiap petang", "tengah hari", {p: 1}],
   ["Apakah makanan Comel?", "ikan", "nasi", "roti", "sayur", {p: 1}],
   ["Di manakah Comel suka bermain?", "halaman rumah", "dapur", "sekolah", "kedai", {p: 1}],
   ["Simpulan bahasa 'buah hati' bermaksud ...", "orang yang sangat disayangi", "buah yang manis", "hati yang sakit", "kawan baharu"],
   ["Simpulan bahasa 'panjang tangan' bermaksud ...", "suka mencuri", "tangan yang panjang", "rajin menolong", "suka menulis"],
   ["Simpulan bahasa 'ringan tulang' bermaksud ...", "rajin bekerja", "badan kurus", "malas", "suka tidur"],
   ["Simpulan bahasa 'kaki bangku' bermaksud ...", "tidak pandai bermain bola", "kaki kerusi", "suka duduk", "pandai berlari"],
   ["Simpulan bahasa 'besar kepala' bermaksud ...", "degil dan tidak mendengar kata", "kepala yang besar", "sangat bijak", "rajin belajar"]
  ]}
 ]
},
{
 id: "mt", name: "Matematik", glyph: "123", lang: "ms", hue: "sky",
 topics: [
  { t: "Nombor hingga 100", q: [
   ["Berapakah bilangan epal?", "7", "6", "8", "5", {v: "🍎🍎🍎🍎🍎🍎🍎"}],
   ["Nombor selepas 49 ialah ...", "50", "48", "40", "59"],
   ["Nombor sebelum 30 ialah ...", "29", "31", "20", "28"],
   ["Tulis 'enam puluh lima' dalam angka.", "65", "56", "605", "75"],
   ["Nombor 82 dibaca ...", "lapan puluh dua", "dua puluh lapan", "lapan dua", "lapan ratus dua"],
   ["Yang manakah nombor paling besar?", "91", "19", "89", "90"],
   ["Yang manakah nombor paling kecil?", "12", "21", "20", "30"],
   ["Lengkapkan: 10, 20, 30, __", "40", "31", "50", "35"],
   ["Lengkapkan: 2, 4, 6, __", "8", "7", "9", "10"],
   ["Nilai digit 4 dalam nombor 47 ialah ...", "40", "4", "7", "47"]
  ]},
  { t: "Nilai Tempat & Susunan", q: [
   ["Antara 36 dan 63, yang manakah lebih besar?", "63", "36", "33", "6"],
   ["Susun dari kecil ke besar: 15, 51, 5", "5, 15, 51", "51, 15, 5", "15, 5, 51", "5, 51, 15"],
   ["45 = __ puluh 5 sa", "4", "5", "40", "45"],
   ["7 puluh 3 sa ialah ...", "73", "37", "703", "10"],
   ["Nombor di antara 20 dan 22 ialah ...", "21", "23", "19", "12"],
   ["1 puluh dan 4 sa ialah ...", "14", "41", "5", "104"],
   ["Berapakah jumlah jari pada dua tangan?", "10", "5", "8", "20", {v: "🖐️🖐️"}],
   ["Lengkapkan: 95, 96, 97, __", "98", "99", "100", "94"],
   ["Nombor selepas 99 ialah ...", "100", "98", "90", "1000"],
   ["Kurang 1 daripada 70 ialah ...", "69", "71", "60", "80"]
  ]},
  { t: "Tambah", q: [
   ["3 epal tambah 2 epal = ?", "5", "4", "6", "1", {v: "🍎🍎🍎 ➕ 🍎🍎"}],
   ["4 + 5 = ?", "9", "8", "10", "1"],
   ["7 + 6 = ?", "13", "12", "14", "11"],
   ["10 + 8 = ?", "18", "108", "2", "17"],
   ["20 + 30 = ?", "50", "23", "40", "60"],
   ["34 + 5 = ?", "39", "84", "38", "40"],
   ["25 + 12 = ?", "37", "36", "47", "13"],
   ["46 + 23 = ?", "69", "68", "79", "23"],
   ["Ali ada 8 biji guli. Abu memberinya 4 biji lagi. Berapakah guli Ali sekarang?", "12", "4", "11", "13"],
   ["Ibu membeli 15 biji telur dan 10 biji lagi. Berapakah jumlah telur?", "25", "5", "24", "35"]
  ]},
  { t: "Tolak", q: [
   ["9 - 3 = ?", "6", "5", "7", "12"],
   ["10 - 4 = ?", "6", "4", "14", "5"],
   ["15 - 7 = ?", "8", "7", "9", "22"],
   ["20 - 5 = ?", "15", "25", "14", "16"],
   ["50 - 20 = ?", "30", "70", "20", "40"],
   ["47 - 6 = ?", "41", "40", "42", "53"],
   ["68 - 25 = ?", "43", "42", "93", "33"],
   ["99 - 99 = ?", "0", "99", "1", "198"],
   ["Ada 12 biji belon. 5 biji pecah. Berapakah belon yang tinggal?", "7", "17", "6", "8", {v: "🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈"}],
   ["Kakak ada 30 keping kad. Dia memberi 10 keping kepada adik. Berapakah kad kakak sekarang?", "20", "40", "10", "30"]
  ]},
  { t: "Pecahan", q: [
   ["Sebiji kek dipotong kepada 2 bahagian sama besar. Satu bahagian ialah ...", "1/2 (satu perdua)", "1/4 (satu perempat)", "1/3", "2", {v: "frac:1:2"}],
   ["Berapakah bahagian yang berlorek?", "1/4", "1/2", "3/4", "1/3", {v: "frac:1:4"}],
   ["Bahagian yang berlorek ialah ...", "satu perdua", "satu perempat", "satu", "sifar", {v: "frac:1:2"}],
   ["Satu perdua daripada 10 biji gula-gula ialah ...", "5", "2", "10", "20"],
   ["Satu perdua daripada 6 ialah ...", "3", "2", "6", "12"],
   ["Berapakah bahagian yang berlorek?", "2/4", "1/4", "3/4", "4/4", {v: "frac:2:4"}],
   ["Berapakah bahagian yang berlorek?", "3/4", "1/4", "2/4", "1/2", {v: "frac:3:4"}],
   ["Satu perempat ditulis sebagai ...", "1/4", "1/2", "4/1", "2/4"],
   ["Berapakah bilangan satu perempat dalam satu keseluruhan?", "4", "2", "1", "3"],
   ["Semua bahagian berlorek. Nilainya ialah ...", "1 (satu keseluruhan)", "1/4", "1/2", "0", {v: "frac:4:4"}]
  ]},
  { t: "Wang", q: [
   ["2 keping wang kertas RM1 bernilai ...", "RM2", "RM1", "RM3", "RM10"],
   ["Syiling 50 sen + syiling 50 sen = ?", "RM1", "50 sen", "RM2", "10 sen"],
   ["RM1 sama dengan ...", "100 sen", "10 sen", "50 sen", "1000 sen"],
   ["Syiling 10 sen + syiling 20 sen = ?", "30 sen", "20 sen", "10 sen", "40 sen"],
   ["Wang kertas RM10 berwarna ...", "merah", "biru", "hijau", "ungu"],
   ["RM5 + RM5 = ?", "RM10", "RM5", "RM15", "RM55"],
   ["Harga sebatang pensel RM1. Berapakah harga 3 batang pensel?", "RM3", "RM1", "RM4", "RM13"],
   ["Adik ada RM10. Dia membeli buku berharga RM4. Berapakah baki wangnya?", "RM6", "RM14", "RM4", "RM5"],
   ["Mata wang negara kita ialah ...", "Ringgit Malaysia", "Dolar", "Rupiah", "Baht"],
   ["Syiling manakah paling kecil nilainya?", "5 sen", "10 sen", "20 sen", "50 sen"]
  ]},
  { t: "Masa & Waktu", q: [
   ["Pukul berapakah sekarang?", "pukul 3", "pukul 12", "pukul 9", "pukul 6", {v: "clock:3"}],
   ["Pukul berapakah sekarang?", "pukul 7", "pukul 12", "pukul 5", "pukul 1", {v: "clock:7"}],
   ["Pukul berapakah sekarang?", "pukul 12", "pukul 6", "pukul 1", "pukul 11", {v: "clock:12"}],
   ["Pukul berapakah sekarang?", "pukul 9", "pukul 3", "pukul 12", "pukul 10", {v: "clock:9"}],
   ["Berapakah bilangan hari dalam seminggu?", "7", "5", "12", "30"],
   ["Hari selepas Isnin ialah ...", "Selasa", "Ahad", "Rabu", "Sabtu"],
   ["Berapakah bilangan bulan dalam setahun?", "12", "7", "10", "24"],
   ["Bulan pertama dalam setahun ialah ...", "Januari", "Disember", "Mac", "Februari"],
   ["Kita bersarapan pada waktu ...", "pagi", "malam", "petang", "tengah malam"],
   ["Matahari terbenam pada waktu ...", "petang", "pagi", "tengah hari", "subuh"]
  ]},
  { t: "Ukuran", q: [
   ["Haiwan manakah paling tinggi?", "zirafah", "tikus", "kucing", "ayam"],
   ["Benda manakah paling berat?", "lori", "bulu ayam", "pensel", "daun"],
   ["Benda manakah paling ringan?", "bulu ayam", "batu", "buku tebal", "tembikai"],
   ["Pembaris digunakan untuk mengukur ...", "panjang", "berat", "masa", "suhu"],
   ["Penimbang digunakan untuk mengukur ...", "jisim (berat)", "panjang", "isi padu", "masa"],
   ["Bekas manakah boleh diisi air paling banyak?", "baldi", "cawan", "sudu", "botol kecil"],
   ["Pensel panjangnya 5 klip kertas. Pembaris panjangnya 10 klip kertas. Manakah lebih panjang?", "pembaris", "pensel", "sama panjang", "tidak dapat ditentukan"],
   ["Lawan bagi 'berat' ialah ...", "ringan", "panjang", "penuh", "tinggi"],
   ["Gelas yang tidak berisi air dikatakan ...", "kosong", "penuh", "berat", "panjang"],
   ["Meja panjangnya 8 jengkal. Kerusi panjangnya 4 jengkal. Berapakah beza panjangnya?", "4 jengkal", "12 jengkal", "8 jengkal", "2 jengkal"]
  ]},
  { t: "Ruang & Bentuk", q: [
   ["Apakah nama bentuk ini?", "bulatan", "segi tiga", "segi empat sama", "segi empat tepat", {v: "shape:bulatan"}],
   ["Apakah nama bentuk ini?", "segi tiga", "bulatan", "segi empat tepat", "segi empat sama", {v: "shape:segitiga"}],
   ["Apakah nama bentuk ini?", "segi empat sama", "segi empat tepat", "segi tiga", "bulatan", {v: "shape:segiempatsama"}],
   ["Apakah nama bentuk ini?", "segi empat tepat", "segi empat sama", "bulatan", "segi tiga", {v: "shape:segiempattepat"}],
   ["Berapakah bilangan sisi bagi segi tiga?", "3", "4", "0", "5"],
   ["Berapakah bilangan bucu bagi segi empat sama?", "4", "3", "0", "6"],
   ["Bola berbentuk ...", "sfera", "kubus", "kon", "silinder", {v: "⚽"}],
   ["Dadu berbentuk ...", "kubus", "sfera", "kon", "piramid", {v: "🎲"}],
   ["Tin minuman berbentuk ...", "silinder", "kon", "kubus", "sfera", {v: "🥫"}],
   ["Apakah nama bentuk tiga dimensi ini?", "kon", "silinder", "kuboid", "sfera", {v: "shape:kon"}]
  ]},
  { t: "Pengurusan Data", q: [
   ["Berapakah murid yang suka epal?", "4", "3", "5", "6", {v: "picto:Epal=🍎=4|Pisang=🍌=6|Oren=🍊=3|Anggur=🍇=5"}],
   ["Buah manakah paling digemari?", "pisang", "epal", "oren", "anggur", {v: "picto:Epal=🍎=4|Pisang=🍌=6|Oren=🍊=3|Anggur=🍇=5"}],
   ["Buah manakah paling kurang digemari?", "oren", "epal", "pisang", "anggur", {v: "picto:Epal=🍎=4|Pisang=🍌=6|Oren=🍊=3|Anggur=🍇=5"}],
   ["Berapakah murid yang suka anggur?", "5", "4", "6", "3", {v: "picto:Epal=🍎=4|Pisang=🍌=6|Oren=🍊=3|Anggur=🍇=5"}],
   ["Berapa orang lebih ramai suka pisang berbanding oren?", "3", "2", "9", "6", {v: "picto:Epal=🍎=4|Pisang=🍌=6|Oren=🍊=3|Anggur=🍇=5"}],
   ["Berapakah jumlah murid yang suka epal dan oren?", "7", "6", "8", "12", {v: "picto:Epal=🍎=4|Pisang=🍌=6|Oren=🍊=3|Anggur=🍇=5"}],
   ["Haiwan manakah paling ramai dipelihara?", "kucing", "ikan", "arnab", "burung", {v: "picto:Kucing=🐱=7|Ikan=🐟=2|Arnab=🐰=4|Burung=🐦=3"}],
   ["Berapakah bilangan arnab?", "4", "3", "7", "2", {v: "picto:Kucing=🐱=7|Ikan=🐟=2|Arnab=🐰=4|Burung=🐦=3"}],
   ["Berapakah jumlah semua haiwan?", "16", "14", "15", "17", {v: "picto:Kucing=🐱=7|Ikan=🐟=2|Arnab=🐰=4|Burung=🐦=3"}],
   ["Berapakah beza bilangan kucing dan ikan?", "5", "9", "4", "2", {v: "picto:Kucing=🐱=7|Ikan=🐟=2|Arnab=🐰=4|Burung=🐦=3"}]
  ]}
 ]
},
{
 id: "pi", name: "Pendidikan Islam", glyph: "ا ب", lang: "ms", hue: "leaf",
 topics: [
  { t: "Huruf Hijaiyah", q: [
   ["Apakah nama huruf ini?", "alif", "ba", "ta", "lam", {v: "ar:ا"}],
   ["Apakah nama huruf ini?", "ba", "ta", "tsa", "nun", {v: "ar:ب"}],
   ["Apakah nama huruf ini?", "ta", "ba", "tsa", "ya", {v: "ar:ت"}],
   ["Apakah nama huruf ini?", "jim", "ha", "kho", "dal", {v: "ar:ج"}],
   ["Apakah nama huruf ini?", "dal", "zal", "ra", "zai", {v: "ar:د"}],
   ["Apakah nama huruf ini?", "sin", "syin", "sod", "dhod", {v: "ar:س"}],
   ["Apakah nama huruf ini?", "mim", "nun", "lam", "kaf", {v: "ar:م"}],
   ["Apakah nama huruf ini?", "nun", "ba", "ta", "ya", {v: "ar:ن"}],
   ["Apakah nama huruf ini?", "wau", "mim", "ha", "ya", {v: "ar:و"}],
   ["Apakah nama huruf ini?", "ya", "ba", "nun", "ta", {v: "ar:ي"}]
  ]},
  { t: "Huruf & Baris", q: [
   ["Huruf hijaiyah yang pertama ialah ...", "alif", "ba", "ya", "mim"],
   ["Huruf hijaiyah yang terakhir ialah ...", "ya", "alif", "wau", "ha"],
   ["Huruf manakah mempunyai satu titik di bawah?", "ب", "ت", "ث", "ن", {ar: 1}],
   ["Huruf manakah mempunyai dua titik di atas?", "ت", "ب", "ث", "ي", {ar: 1}],
   ["Huruf manakah mempunyai tiga titik di atas?", "ث", "ت", "ب", "ن", {ar: 1}],
   ["Baris di atas huruf dipanggil ...", "fathah", "kasrah", "dhammah", "sukun"],
   ["Baris di bawah huruf dipanggil ...", "kasrah", "fathah", "dhammah", "tanwin"],
   ["Bagaimanakah huruf ini dibaca?", "ba", "bi", "bu", "b", {v: "ar:بَ"}],
   ["Bagaimanakah huruf ini dibaca?", "bi", "ba", "bu", "ib", {v: "ar:بِ"}],
   ["Bagaimanakah huruf ini dibaca?", "bu", "ba", "bi", "ub", {v: "ar:بُ"}]
  ]},
  { t: "Al-Quran & Surah Lazim", q: [
   ["Surah pertama dalam Al-Quran ialah ...", "Al-Fatihah", "An-Nas", "Al-Ikhlas", "Al-Baqarah"],
   ["Surah terakhir dalam Al-Quran ialah ...", "An-Nas", "Al-Fatihah", "Al-Falaq", "Al-Ikhlas"],
   ["Berapakah bilangan ayat dalam Surah Al-Fatihah?", "7", "5", "6", "4"],
   ["Berapakah bilangan ayat dalam Surah Al-Ikhlas?", "4", "3", "5", "7"],
   ["Berapakah bilangan ayat dalam Surah An-Nas?", "6", "5", "4", "7"],
   ["Berapakah bilangan ayat dalam Surah Al-Falaq?", "5", "6", "4", "3"],
   ["Surah Al-Ikhlas menerangkan tentang ...", "keesaan Allah", "kisah nabi", "waktu solat", "adab makan"],
   ["Surah Al-Fatihah wajib dibaca dalam ...", "setiap rakaat solat", "sebelum tidur sahaja", "ketika makan sahaja", "hari Jumaat sahaja"],
   ["Surah Al-Falaq dan An-Nas dibaca untuk memohon ...", "perlindungan daripada Allah", "hujan", "kekayaan", "hadiah"],
   ["Bismillahirrahmanirrahim dibaca ketika ...", "memulakan perkara yang baik", "selepas bersin", "ketika menguap", "apabila marah"]
  ]},
  { t: "Rukun Iman & Malaikat", q: [
   ["Berapakah bilangan Rukun Iman?", "6", "5", "4", "7"],
   ["Rukun Iman yang pertama ialah ...", "beriman kepada Allah", "beriman kepada malaikat", "mengucap syahadah", "menunaikan solat"],
   ["Rukun Iman yang kedua ialah ...", "beriman kepada malaikat", "beriman kepada kitab", "beriman kepada rasul", "beriman kepada hari akhirat"],
   ["Rukun Iman yang keenam ialah beriman kepada ...", "qada' dan qadar", "hari akhirat", "rasul", "kitab"],
   ["Siapakah yang mencipta alam ini?", "Allah", "manusia", "malaikat", "nabi"],
   ["Allah bersifat Esa bermaksud Allah ...", "satu dan tiada sekutu", "ada dua", "ada banyak", "sama seperti manusia"],
   ["Malaikat yang menyampaikan wahyu ialah ...", "Jibril", "Mikail", "Israfil", "Izrail"],
   ["Malaikat yang menurunkan hujan ialah ...", "Mikail", "Jibril", "Ridwan", "Malik"],
   ["Malaikat yang meniup sangkakala ialah ...", "Israfil", "Izrail", "Jibril", "Munkar"],
   ["Malaikat yang menjaga pintu syurga ialah ...", "Ridwan", "Malik", "Raqib", "Atid"]
  ]},
  { t: "Kitab & Rasul", q: [
   ["Kitab suci umat Islam ialah ...", "Al-Quran", "Taurat", "Zabur", "Injil"],
   ["Al-Quran diturunkan kepada ...", "Nabi Muhammad SAW", "Nabi Musa AS", "Nabi Isa AS", "Nabi Daud AS"],
   ["Kitab Taurat diturunkan kepada ...", "Nabi Musa AS", "Nabi Isa AS", "Nabi Daud AS", "Nabi Muhammad SAW"],
   ["Kitab Zabur diturunkan kepada ...", "Nabi Daud AS", "Nabi Musa AS", "Nabi Isa AS", "Nabi Ibrahim AS"],
   ["Kitab Injil diturunkan kepada ...", "Nabi Isa AS", "Nabi Musa AS", "Nabi Daud AS", "Nabi Nuh AS"],
   ["Berapakah bilangan kitab yang wajib diketahui?", "4", "3", "5", "6"],
   ["Nabi yang terakhir ialah ...", "Nabi Muhammad SAW", "Nabi Adam AS", "Nabi Isa AS", "Nabi Musa AS"],
   ["Nabi yang pertama ialah ...", "Nabi Adam AS", "Nabi Nuh AS", "Nabi Ibrahim AS", "Nabi Muhammad SAW"],
   ["Malaikat yang mencatat amalan baik ialah ...", "Raqib", "Atid", "Malik", "Mikail"],
   ["Malaikat yang mencatat amalan buruk ialah ...", "Atid", "Raqib", "Ridwan", "Jibril"]
  ]},
  { t: "Rukun Islam", q: [
   ["Berapakah bilangan Rukun Islam?", "5", "6", "4", "7"],
   ["Rukun Islam yang pertama ialah ...", "mengucap dua kalimah syahadah", "menunaikan solat", "berpuasa", "mengeluarkan zakat"],
   ["Rukun Islam yang kedua ialah ...", "menunaikan solat fardu", "berpuasa", "mengeluarkan zakat", "menunaikan haji"],
   ["Rukun Islam yang ketiga ialah ...", "berpuasa pada bulan Ramadan", "menunaikan haji", "menunaikan solat", "mengeluarkan zakat"],
   ["Rukun Islam yang keempat ialah ...", "mengeluarkan zakat", "menunaikan haji", "berpuasa", "menunaikan solat"],
   ["Rukun Islam yang kelima ialah ...", "menunaikan haji bagi yang mampu", "mengeluarkan zakat", "berpuasa", "menunaikan solat"],
   ["Umat Islam berpuasa pada bulan ...", "Ramadan", "Syawal", "Muharam", "Rejab"],
   ["Ibadat haji dilakukan di ...", "Makkah", "Kuala Lumpur", "Mesir", "Jakarta"],
   ["Kita mengucap ___ kalimah syahadah.", "dua", "satu", "tiga", "lima"],
   ["Hari raya selepas sebulan berpuasa ialah ...", "Hari Raya Aidilfitri", "Hari Raya Aidiladha", "Maulidur Rasul", "Awal Muharam"]
  ]},
  { t: "Bersuci & Wuduk", q: [
   ["Air yang boleh digunakan untuk berwuduk ialah air ...", "mutlak", "kopi", "teh", "sirap"],
   ["Contoh air mutlak ialah ...", "air hujan", "air kopi", "air sirap", "air susu"],
   ["Berapakah bilangan fardu wuduk?", "6", "5", "4", "7"],
   ["Fardu wuduk yang pertama ialah ...", "niat", "membasuh kaki", "menyapu kepala", "membasuh tangan"],
   ["Ketika berwuduk, kita membasuh tangan hingga ...", "siku", "pergelangan", "bahu", "hujung jari"],
   ["Ketika berwuduk, kita membasuh kaki hingga ...", "buku lali", "lutut", "hujung jari kaki", "betis"],
   ["Fardu wuduk yang terakhir ialah ...", "tertib", "niat", "membasuh muka", "menyapu kepala"],
   ["Membersihkan diri selepas buang air dipanggil ...", "istinjak", "wuduk", "tayamum", "azan"],
   ["Bacaan ketika mula berwuduk ialah ...", "Bismillah", "Alhamdulillah", "Subhanallah", "Allahuakbar"],
   ["Kita wajib berwuduk sebelum ...", "solat", "bermain", "makan", "mandi"]
  ]},
  { t: "Solat Fardu", q: [
   ["Berapakah solat fardu sehari semalam?", "5", "3", "4", "6"],
   ["Solat Subuh mempunyai ___ rakaat.", "2", "3", "4", "1"],
   ["Solat Maghrib mempunyai ___ rakaat.", "3", "2", "4", "5"],
   ["Solat Zohor mempunyai ___ rakaat.", "4", "2", "3", "5"],
   ["Solat fardu pada awal pagi ialah ...", "Subuh", "Isyak", "Asar", "Maghrib"],
   ["Solat fardu selepas matahari terbenam ialah ...", "Maghrib", "Subuh", "Zohor", "Asar"],
   ["Jumlah rakaat solat fardu sehari semalam ialah ...", "17", "15", "20", "12"],
   ["Solat Asar mempunyai ___ rakaat.", "4", "3", "2", "5"],
   ["Ketika solat, kita menghadap kiblat iaitu ...", "Kaabah di Makkah", "Masjid Negara", "matahari", "pintu rumah"],
   ["Seruan untuk menunaikan solat dipanggil ...", "azan", "doa", "zikir", "salam"]
  ]},
  { t: "Sirah Nabi Muhammad SAW", q: [
   ["Nabi Muhammad SAW dilahirkan di ...", "Makkah", "Madinah", "Taif", "Mesir"],
   ["Nama bapa Nabi Muhammad SAW ialah ...", "Abdullah", "Abu Talib", "Abdul Muttalib", "Abu Bakar"],
   ["Nama ibu Nabi Muhammad SAW ialah ...", "Aminah", "Khadijah", "Halimatus Saadiah", "Fatimah"],
   ["Nabi Muhammad SAW dilahirkan pada Tahun ...", "Gajah", "Kuda", "Unta", "Harimau"],
   ["Nabi Muhammad SAW dilahirkan pada 12 ...", "Rabiulawal", "Ramadan", "Syawal", "Muharam"],
   ["Ibu susuan Nabi Muhammad SAW ialah ...", "Halimatus Saadiah", "Aminah", "Khadijah", "Aisyah"],
   ["Datuk Nabi Muhammad SAW ialah ...", "Abdul Muttalib", "Abdullah", "Abu Talib", "Abu Lahab"],
   ["Bapa saudara yang menjaga Nabi Muhammad SAW ialah ...", "Abu Talib", "Abu Lahab", "Abu Bakar", "Umar"],
   ["Isteri pertama Nabi Muhammad SAW ialah ...", "Saidatina Khadijah", "Saidatina Aisyah", "Saidatina Fatimah", "Aminah"],
   ["Hari kelahiran Nabi Muhammad SAW disambut sebagai ...", "Maulidur Rasul", "Aidilfitri", "Aidiladha", "Awal Muharam"]
  ]},
  { t: "Adab & Jawi", q: [
   ["Sebelum makan, kita membaca ...", "Bismillah", "Alhamdulillah", "Astaghfirullah", "Subhanallah"],
   ["Selepas makan, kita mengucapkan ...", "Alhamdulillah", "Bismillah", "Insya-Allah", "Astaghfirullah"],
   ["Kita makan menggunakan tangan ...", "kanan", "kiri", "kedua-dua tangan", "mana-mana sahaja"],
   ["Ketika masuk ke tandas, kita mendahulukan kaki ...", "kiri", "kanan", "kedua-dua kaki", "mana-mana sahaja"],
   ["Ketika masuk ke masjid, kita mendahulukan kaki ...", "kanan", "kiri", "kedua-dua kaki", "mana-mana sahaja"],
   ["Apabila diberi salam, kita menjawab ...", "Waalaikumussalam", "Terima kasih", "Selamat pagi", "Alhamdulillah"],
   ["Adab yang baik kepada ibu bapa ialah ...", "bercakap dengan lembut", "meninggikan suara", "membantah", "tidak mendengar kata"],
   ["Huruf Jawi ini ialah ...", "ca", "ja", "ha", "nga", {v: "ar:چ"}],
   ["Huruf Jawi ini ialah ...", "nga", "ain", "ghain", "pa", {v: "ar:ڠ"}],
   ["Huruf Jawi ini ialah ...", "pa", "fa", "qaf", "nga", {v: "ar:ڤ"}]
  ]}
 ]
},
{
 id: "sn", name: "Sains", glyph: "🌱", lang: "ms", hue: "teal",
 topics: [
  { t: "Bilik Sains & Kemahiran", q: [
   ["Sebelum masuk ke bilik sains, kita mesti ...", "mendapat kebenaran guru", "berlari masuk", "membawa makanan", "bermain kejar-kejar"],
   ["Kita tidak boleh ___ di dalam bilik sains.", "makan dan minum", "mendengar arahan guru", "duduk dengan tertib", "membasuh tangan"],
   ["Selepas menjalankan aktiviti sains, kita mesti ...", "membasuh tangan", "terus makan", "membuang sampah merata-rata", "meninggalkan alatan bersepah"],
   ["Jika berlaku kemalangan di bilik sains, kita mesti ...", "memberitahu guru dengan segera", "diam sahaja", "lari pulang", "ketawa"],
   ["Menggunakan pancaindera untuk mengetahui sesuatu dipanggil ...", "memerhati", "mengukur", "mengelas", "meramal"],
   ["Mengumpulkan objek mengikut ciri yang sama dipanggil ...", "mengelas", "memerhati", "berkomunikasi", "mengukur"],
   ["Kanta pembesar digunakan untuk ...", "melihat benda kecil dengan jelas", "mengukur panjang", "menimbang", "mendengar bunyi", {v: "🔍"}],
   ["Alat untuk mengukur suhu badan ialah ...", "termometer", "pembaris", "penimbang", "jam"],
   ["Bahan yang tidak dikenali di bilik sains mesti ...", "tidak dirasa atau dihidu", "dirasa", "diminum", "dibawa pulang"],
   ["Menyampaikan hasil pemerhatian melalui lukisan atau cerita dipanggil ...", "berkomunikasi", "mengelas", "mengukur", "memerhati"]
  ]},
  { t: "Pancaindera", q: [
   ["Berapakah bilangan pancaindera manusia?", "5", "4", "6", "3"],
   ["Mata digunakan untuk ...", "melihat", "mendengar", "menghidu", "merasa", {v: "👁️"}],
   ["Telinga digunakan untuk ...", "mendengar", "melihat", "merasa", "menyentuh", {v: "👂"}],
   ["Hidung digunakan untuk ...", "menghidu", "mendengar", "melihat", "merasa", {v: "👃"}],
   ["Lidah digunakan untuk ...", "merasa", "menghidu", "mendengar", "melihat", {v: "👅"}],
   ["Kulit digunakan untuk ...", "menyentuh", "melihat", "mendengar", "menghidu", {v: "✋"}],
   ["Kita tahu bunga itu wangi dengan menggunakan ...", "hidung", "mata", "telinga", "kulit"],
   ["Kita tahu gula itu manis dengan menggunakan ...", "lidah", "hidung", "mata", "telinga"],
   ["Kita tahu air itu panas atau sejuk dengan menggunakan ...", "kulit", "telinga", "mata", "hidung"],
   ["Kita dapat mendengar bunyi loceng dengan menggunakan ...", "telinga", "lidah", "kulit", "hidung", {v: "🔔"}]
  ]},
  { t: "Benda Hidup", q: [
   ["Yang manakah benda hidup?", "kucing", "batu", "kerusi", "bola"],
   ["Yang manakah benda bukan hidup?", "kereta", "pokok", "ikan", "burung"],
   ["Salah satu ciri benda hidup ialah ...", "bernafas", "tidak membesar", "tidak memerlukan makanan", "tidak memerlukan air"],
   ["Benda hidup memerlukan ___ untuk terus hidup.", "makanan, air dan udara", "mainan", "telefon", "kasut"],
   ["Benda hidup akan ___ apabila semakin dewasa.", "membesar", "mengecil", "berhenti bernafas", "menjadi batu"],
   ["Manusia, haiwan dan tumbuhan ialah ...", "benda hidup", "benda bukan hidup", "mesin", "permainan"],
   ["Anak kucing akan membesar menjadi ...", "kucing", "harimau", "anjing", "arnab"],
   ["Benda hidup boleh membiak. Maksudnya, benda hidup boleh ...", "menghasilkan anak", "tidur", "bermain", "berlari"],
   ["Yang manakah bukan benda hidup?", "awan", "rumput", "cicak", "cendawan"],
   ["Tumbuhan ialah benda hidup kerana tumbuhan ...", "membesar", "berwarna hijau", "tidak bergerak", "tidak bercakap"]
  ]},
  { t: "Haiwan", q: [
   ["Ikan bergerak di dalam air menggunakan ...", "sirip", "kaki", "sayap", "paruh", {v: "🐠"}],
   ["Burung terbang menggunakan ...", "sayap", "sirip", "sisik", "belalai", {v: "🐦"}],
   ["Badan ikan dilitupi oleh ...", "sisik", "bulu pelepah", "rambut", "tempurung"],
   ["Badan ayam dilitupi oleh ...", "bulu pelepah", "sisik", "tempurung", "kulit licin", {v: "🐓"}],
   ["Badan kucing dilitupi oleh ...", "bulu", "sisik", "bulu pelepah", "tempurung"],
   ["Badan kura-kura dilindungi oleh ...", "tempurung", "bulu", "sisik ikan", "sayap", {v: "🐢"}],
   ["Burung mematuk makanan menggunakan ...", "paruh", "gigi", "sirip", "ekor"],
   ["Gajah menggunakan ___ untuk mengambil makanan.", "belalai", "sirip", "paruh", "sayap", {v: "🐘"}],
   ["Haiwan manakah mempunyai sayap?", "rama-rama", "ikan", "kucing", "ular"],
   ["Haiwan manakah tidak mempunyai kaki?", "ular", "ayam", "kucing", "katak"]
  ]},
  { t: "Tumbuhan", q: [
   ["Bahagian tumbuhan yang menyerap air dari tanah ialah ...", "akar", "daun", "bunga", "buah"],
   ["Bahagian tumbuhan yang biasanya berwarna hijau dan nipis ialah ...", "daun", "akar", "biji benih", "bunga"],
   ["Bahagian yang menyokong tumbuhan supaya tegak ialah ...", "batang", "daun", "bunga", "buah"],
   ["Tumbuhan yang mengeluarkan bunga dipanggil tumbuhan ...", "berbunga", "tidak berbunga", "plastik", "kering"],
   ["Yang manakah tumbuhan tidak berbunga?", "paku pakis", "pokok bunga raya", "pokok mangga", "pokok padi"],
   ["Tumbuhan memerlukan ___ untuk hidup.", "air, cahaya matahari dan udara", "gula dan garam", "mainan", "kegelapan"],
   ["Buah terhasil daripada ...", "bunga", "akar", "daun", "batang"],
   ["Biji benih yang ditanam akan tumbuh menjadi ...", "anak pokok", "batu", "bunga plastik", "cacing"],
   ["Lumut ialah tumbuhan ...", "tidak berbunga", "berbunga", "berbuah", "berduri"],
   ["Pokok kelapa ditanam menggunakan ...", "buah kelapa", "daun", "akar", "bunga"]
  ]},
  { t: "Magnet", q: [
   ["Magnet menarik objek yang diperbuat daripada ...", "besi", "kayu", "plastik", "kertas"],
   ["Yang manakah akan ditarik oleh magnet?", "paku besi", "pemadam", "kayu aiskrim", "kertas"],
   ["Yang manakah tidak ditarik oleh magnet?", "kertas", "paku besi", "klip kertas besi", "jarum peniti besi"],
   ["Magnet mempunyai dua kutub, iaitu ...", "kutub utara dan kutub selatan", "kutub atas dan kutub bawah", "kutub kanan dan kutub kiri", "kutub depan dan kutub belakang"],
   ["Dua kutub magnet yang sama akan ...", "menolak", "menarik", "melekat", "hilang"],
   ["Kutub utara dan kutub selatan magnet akan ...", "menarik", "menolak", "pecah", "cair"],
   ["Daya tarikan magnet paling kuat di bahagian ...", "kutub", "tengah", "mana-mana sahaja", "tiada"],
   ["Magnet berbentuk seperti ini dipanggil magnet ...", "ladam", "bar", "bulat", "cincin", {v: "🧲"}],
   ["Contoh kegunaan magnet ialah ...", "menutup pintu peti sejuk", "memasak nasi", "mengukur suhu", "menyiram pokok"],
   ["Magnet masih boleh menarik klip besi melalui sehelai kertas nipis.", "Betul", "Salah"]
  ]},
  { t: "Penyerapan", q: [
   ["Yang manakah boleh menyerap air?", "span", "plastik", "kaca", "besi"],
   ["Yang manakah tidak menyerap air?", "beg plastik", "tuala", "tisu", "kapas"],
   ["Bahan untuk mengelap badan selepas mandi ialah ...", "tuala", "plastik", "kerajang aluminium", "getah"],
   ["Baju hujan diperbuat daripada bahan yang ...", "kalis air", "menyerap air", "mudah koyak", "berat"],
   ["Tisu digunakan untuk mengelap air kerana tisu ...", "menyerap air", "kalis air", "keras", "berat"],
   ["Payung diperbuat daripada bahan yang ...", "kalis air", "menyerap air", "mudah basah", "lembik", {v: "☂️"}],
   ["Bahan manakah boleh menyerap air?", "span", "duit syiling", "sudu besi", "batu kelikir"],
   ["Kapas boleh ...", "menyerap air", "menolak air", "menarik besi", "mengeluarkan cahaya"],
   ["Kasut but hujan diperbuat daripada ...", "getah", "kain kapas", "kertas", "span"],
   ["Lampin bayi dapat menyerap ...", "air", "cahaya", "bunyi", "udara"]
  ]},
  { t: "Tanah", q: [
   ["Tanah yang paling sesuai untuk menanam pokok ialah tanah ...", "kebun", "pasir", "liat", "berbatu"],
   ["Tanah yang digunakan untuk membuat pasu dan tembikar ialah tanah ...", "liat", "pasir", "kebun", "berbatu"],
   ["Tanah pasir banyak terdapat di ...", "pantai", "sawah padi", "kebun bunga", "dalam pasu"],
   ["Air mengalir paling cepat melalui tanah ...", "pasir", "liat", "kebun"],
   ["Tanah liat dapat menyimpan air dengan ...", "banyak", "sedikit", "tidak dapat menyimpan air"],
   ["Tanah kebun biasanya berwarna ...", "hitam", "putih", "merah jambu", "biru"],
   ["Daun dan ranting reput di dalam tanah kebun dipanggil ...", "humus", "pasir", "batu", "plastik"],
   ["Haiwan yang hidup di dalam tanah dan menggemburkan tanah ialah ...", "cacing", "ikan", "burung", "kucing"],
   ["Tanah yang terdiri daripada butiran besar dan kasar ialah tanah ...", "pasir", "liat", "kebun"],
   ["Cara yang selamat untuk mengenal jenis tanah ialah ...", "memerhati dan menyentuh", "merasa dengan lidah", "memakannya", "membakarnya"]
  ]},
  { t: "Binaan", q: [
   ["Bongkah yang berbentuk seperti bola ialah ...", "sfera", "kubus", "kon", "kuboid"],
   ["Bentuk manakah paling stabil untuk dijadikan tapak binaan?", "kubus", "sfera", "kon terbalik", "silinder yang dibaringkan"],
   ["Bentuk manakah boleh bergolek?", "silinder", "kubus", "kuboid", "piramid"],
   ["Bentuk asas binaan ialah kubus, kuboid, silinder, kon, sfera dan ...", "piramid", "bintang", "hati", "bulan sabit"],
   ["Bahan terpakai yang sesuai untuk membina model rumah ialah ...", "kotak", "air", "pasir basah", "aiskrim"],
   ["Sebelum membina model, kita perlu ...", "membuat lakaran", "membuang bahan", "tidur", "makan"],
   ["Binaan yang kukuh tidak ...", "mudah runtuh", "berwarna", "tinggi", "cantik"],
   ["Bumbung rumah ini berbentuk ...", "segi tiga", "bulatan", "segi empat sama", "bintang", {v: "🏠"}],
   ["Kubus mempunyai ___ permukaan rata.", "6", "4", "8", "5"],
   ["Sfera mempunyai permukaan ...", "melengkung", "rata", "tajam", "bersudut"]
  ]},
  { t: "Jaga Diri & Kesihatan", q: [
   ["Kita tidak boleh membaca di tempat yang ...", "gelap", "terang", "bersih", "tenang"],
   ["Untuk menjaga gigi, kita perlu ...", "memberus gigi selepas makan", "makan banyak gula-gula", "tidur tanpa memberus gigi", "menggigit benda keras"],
   ["Bunyi yang terlalu kuat boleh merosakkan ...", "telinga", "hidung", "lidah", "rambut"],
   ["Kita tidak boleh melihat terus ke arah ...", "matahari", "buku", "papan putih", "pokok"],
   ["Apabila bersin, kita perlu ...", "menutup mulut dan hidung", "bersin ke arah kawan", "menjerit", "berlari"],
   ["Makanan yang baik untuk kesihatan ialah ...", "buah-buahan dan sayur-sayuran", "gula-gula", "minuman bergas", "kerepek"],
   ["Kita perlu minum ___ yang cukup setiap hari.", "air kosong", "air bergas", "kopi", "sirap"],
   ["Kita mencuci tangan dengan sabun untuk ...", "membuang kuman", "membazir air", "bermain buih", "mewarnakan tangan"],
   ["Kulit kita boleh terbakar jika terlalu lama berada di bawah ...", "matahari terik", "bulan", "lampu tidur", "pokok rendang"],
   ["Tidur yang cukup membantu badan menjadi ...", "sihat dan cergas", "lemah", "sakit", "mengantuk sepanjang hari"]
  ]}
 ]
},
{
 id: "bi", name: "Bahasa Inggeris", glyph: "ABC", lang: "en", hue: "sun",
 topics: [
  { t: "Greetings & Me", q: [
   ["How do you greet your teacher in the morning?", "Good morning, teacher!", "Good night, teacher!", "Goodbye, teacher!", "Happy birthday, teacher!"],
   ["What is your name?", "My name is Sumayyah.", "I am seven years old.", "I am fine.", "It is red."],
   ["How are you?", "I'm fine, thank you.", "My name is Ali.", "I'm seven.", "It's a cat."],
   ["How old are you?", "I'm seven years old.", "I'm fine.", "My name is Aina.", "It's blue."],
   ["We say ___ when we leave.", "Goodbye", "Hello", "Good morning", "Thank you"],
   ["Someone gives you a present. You say ...", "Thank you", "Sorry", "Goodbye", "Hello"],
   ["We say ___ when we make a mistake.", "Sorry", "Thank you", "Hello", "Good morning"],
   ["We say 'Good night' at ...", "night", "morning", "noon", "lunch time"],
   ["We say 'Hello' to ...", "greet someone", "say sorry", "eat food", "go to sleep"],
   ["Choose the correct sentence.", "I am a pupil.", "I is a pupil.", "I are a pupil.", "Me am a pupil."]
  ]},
  { t: "Alphabet & Phonics", q: [
   ["'Apple' starts with the letter ...", "a", "e", "p", "o", {v: "🍎"}],
   ["Which word starts with 'b'?", "bee", "cat", "dog", "ant"],
   ["What letter comes after 'c'?", "d", "b", "e", "f"],
   ["Which letter is a vowel?", "e", "b", "t", "m"],
   ["Which word starts with the same sound as 'cat'?", "cap", "hat", "mat", "bat", {v: "🐱"}],
   ["Which word rhymes with 'cat'?", "hat", "cup", "dog", "pen"],
   ["Which word rhymes with 'pen'?", "hen", "pin", "pan", "pot"],
   ["How many letters are there in the word 'dog'?", "3", "2", "4", "5"],
   ["What is the capital letter of 'g'?", "G", "Q", "J", "C"],
   ["'Zebra' starts with the letter ...", "z", "s", "x", "e", {v: "🦓"}]
  ]},
  { t: "Numbers", q: [
   ["Which number is 'five'?", "5", "4", "6", "9"],
   ["How do you spell 3?", "three", "tree", "thee", "tri"],
   ["How many stars are there?", "eight", "seven", "nine", "six", {v: "⭐⭐⭐⭐⭐⭐⭐⭐"}],
   ["What number comes after 'nine'?", "ten", "eight", "eleven", "seven"],
   ["Two plus two is ...", "four", "three", "five", "two"],
   ["Which number is 'twelve'?", "12", "20", "2", "21"],
   ["How many legs does a cat have?", "four", "two", "six", "eight"],
   ["Which number is 'fifteen'?", "15", "50", "5", "51"],
   ["Which number is 'twenty'?", "20", "12", "2", "200"],
   ["How many fingers are there on one hand?", "five", "four", "ten", "six", {v: "🖐️"}]
  ]},
  { t: "Colours", q: [
   ["What colour is a banana?", "yellow", "blue", "purple", "black", {v: "🍌"}],
   ["What colour is the sky on a sunny day?", "blue", "green", "red", "brown"],
   ["What colour is a strawberry?", "red", "green", "blue", "white", {v: "🍓"}],
   ["Leaves are usually ...", "green", "pink", "orange", "black", {v: "🌿"}],
   ["What colour is snow?", "white", "black", "red", "green"],
   ["Red and yellow make ...", "orange", "green", "purple", "blue"],
   ["Blue and yellow make ...", "green", "orange", "pink", "red"],
   ["What colour is an elephant?", "grey", "pink", "orange", "yellow", {v: "🐘"}],
   ["Chocolate is usually ...", "brown", "blue", "purple", "green", {v: "🍫"}],
   ["Which one is a colour?", "pink", "cake", "pen", "run"]
  ]},
  { t: "In the Classroom", q: [
   ["What is this?", "a pencil", "a ruler", "an eraser", "a book", {v: "✏️"}],
   ["What is this?", "a ruler", "a pencil", "a bag", "a chair", {v: "📏"}],
   ["What is this?", "a bag", "a box", "a book", "a desk", {v: "🎒"}],
   ["What is this?", "a book", "a bag", "a pen", "a door", {v: "📕"}],
   ["We use an ___ to remove pencil marks.", "eraser", "ruler", "crayon", "glue"],
   ["We sit on a ___.", "chair", "board", "bag", "pencil case"],
   ["We use ___ to stick paper together.", "glue", "scissors", "a ruler", "an eraser"],
   ["What are these?", "scissors", "glue", "crayons", "pencils", {v: "✂️"}],
   ["Choose the correct one.", "an eraser", "a eraser", "an ruler", "an book"],
   ["The teacher writes on the ___.", "whiteboard", "floor", "bag", "chair"]
  ]},
  { t: "Animals", q: [
   ["What animal is this?", "dog", "cat", "cow", "goat", {v: "🐶"}],
   ["What animal is this?", "cow", "horse", "sheep", "duck", {v: "🐄"}],
   ["What animal is this?", "duck", "hen", "bird", "fish", {v: "🦆"}],
   ["What animal is this?", "monkey", "tiger", "lion", "bear", {v: "🐒"}],
   ["Which animal can fly?", "bird", "fish", "cat", "cow"],
   ["Which animal lives in water?", "fish", "tiger", "goat", "chicken"],
   ["A cat says ...", "meow", "woof", "moo", "quack"],
   ["A cow says ...", "moo", "meow", "woof", "quack"],
   ["What animal is this?", "tiger", "lion", "cat", "zebra", {v: "🐯"}],
   ["Which animal is very big?", "elephant", "ant", "mouse", "rabbit"]
  ]},
  { t: "Family & My Body", q: [
   ["My father's wife is my ...", "mother", "sister", "grandmother", "brother"],
   ["My father's father is my ...", "grandfather", "uncle", "brother", "cousin"],
   ["My parents' son is my ...", "brother", "sister", "mother", "father"],
   ["My parents' daughter is my ...", "sister", "brother", "father", "uncle"],
   ["We see with our ...", "eyes", "ears", "nose", "hands", {v: "👀"}],
   ["We hear with our ...", "ears", "eyes", "mouth", "feet", {v: "👂"}],
   ["We walk with our ...", "legs", "ears", "eyes", "nose"],
   ["How many eyes do you have?", "two", "one", "three", "four"],
   ["We smell with our ...", "nose", "mouth", "ears", "hands", {v: "👃"}],
   ["We clap with our ...", "hands", "feet", "eyes", "ears", {v: "👏"}]
  ]},
  { t: "Food & Fruits", q: [
   ["What is this?", "rice", "bread", "noodles", "egg", {v: "🍚"}],
   ["What is this?", "an egg", "bread", "milk", "a cake", {v: "🥚"}],
   ["What is this?", "bread", "rice", "cake", "banana", {v: "🍞"}],
   ["What is this?", "milk", "water", "juice", "tea", {v: "🥛"}],
   ["What fruit is this?", "watermelon", "papaya", "pineapple", "durian", {v: "🍉"}],
   ["What fruit is this?", "pineapple", "mango", "coconut", "orange", {v: "🍍"}],
   ["I am thirsty. I want some ___.", "water", "rice", "bread", "cake"],
   ["I am hungry. I want to ___.", "eat", "sleep", "run", "sing"],
   ["Which is healthy food?", "vegetables", "sweets", "chips", "soft drinks"],
   ["What fruit is this?", "orange", "apple", "banana", "papaya", {v: "🍊"}]
  ]},
  { t: "Toys & Actions", q: [
   ["What is this?", "a ball", "a doll", "a kite", "a car", {v: "⚽"}],
   ["What is this?", "a balloon", "a ball", "a kite", "a car", {v: "🎈"}],
   ["What is this?", "a teddy bear", "a robot", "a doll", "a ball", {v: "🧸"}],
   ["The cat is ___ the box. (inside)", "in", "on", "under", "behind"],
   ["The book is ___ the table. (on top)", "on", "in", "under", "behind"],
   ["The ball is ___ the chair. (below)", "under", "on", "in", "above"],
   ["What is he doing?", "swimming", "running", "eating", "reading", {v: "🏊"}],
   ["Birds can ___.", "fly", "read", "write", "cook"],
   ["I ___ my teeth every morning.", "brush", "eat", "kick", "throw"],
   ["Fish can ___.", "swim", "fly", "walk", "climb", {v: "🐟"}]
  ]},
  { t: "Days, Weather & Feelings", q: [
   ["How many days are there in a week?", "seven", "five", "six", "ten"],
   ["What day comes after Monday?", "Tuesday", "Sunday", "Wednesday", "Friday"],
   ["What day comes before Saturday?", "Friday", "Sunday", "Thursday", "Monday"],
   ["What is the weather like?", "sunny", "rainy", "windy", "cloudy", {v: "☀️"}],
   ["What is the weather like?", "rainy", "sunny", "snowy", "hot", {v: "🌧️"}],
   ["How does he feel?", "happy", "sad", "angry", "sleepy", {v: "😀"}],
   ["How does she feel?", "sad", "happy", "hungry", "excited", {v: "😢"}],
   ["How does he feel?", "sleepy", "happy", "angry", "hungry", {v: "😴"}],
   ["Which word is a day of the week?", "Sunday", "sunny", "sugar", "summer"],
   ["How does he feel?", "angry", "happy", "sleepy", "sad", {v: "😡"}]
  ]}
 ]
}
];

var PASSAGES = {
 1: "Aminah mempunyai seekor kucing bernama Comel. Bulu Comel berwarna putih. Setiap pagi, Aminah memberi Comel makan ikan. Comel suka bermain bola di halaman rumah."
};

