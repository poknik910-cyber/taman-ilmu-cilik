/* Taman Ilmu Cilik — Bilik Darjah
   Prasekolah ikut KSPK, Tahun 1–2 ikut DSKP KSSR (KPM). Pendidikan Islam ikut KSSR & sukatan KAFA (JAKIM).
   Format soalan: [soalan, JAWAPAN, salah..., {v: visual, ar: pilihan Arab}]
   g = jenis game: belon | tangkap | kuiz ; gen = topik yang dijana automatik
   Hak milik poknik910@gmail.com */

var LEVELS = [["pra","Prasekolah"],["t1","Tahun 1"],["t2","Tahun 2"]];

/* Kosa kata Bahasa Arab: [arab, maksud, emoji] */
var ARAB = {
  salam: [["السَّلَامُ عَلَيْكُمْ","Assalamualaikum","👋"],["وَعَلَيْكُمُ السَّلَامُ","Waalaikumussalam","🤝"],["صَبَاحُ الْخَيْرِ","Selamat pagi","🌅"],["مَسَاءُ الْخَيْرِ","Selamat petang","🌇"],["شُكْرًا","Terima kasih","🙏"],["عَفْوًا","Sama-sama","😊"],["مَا اسْمُكَ؟","Siapa nama kamu?","❓"],["اِسْمِيْ","Nama saya","🙋"]],
  keluarga: [["أَبٌ","bapa","👨"],["أُمٌّ","ibu","👩"],["أَخٌ","saudara lelaki","👦"],["أُخْتٌ","saudara perempuan","👧"],["جَدٌّ","datuk","👴"],["جَدَّةٌ","nenek","👵"],["طِفْلٌ","bayi","👶"],["أُسْرَةٌ","keluarga","👨‍👩‍👧"]],
  nombor: [["وَاحِدٌ","satu","1"],["اِثْنَانِ","dua","2"],["ثَلَاثَةٌ","tiga","3"],["أَرْبَعَةٌ","empat","4"],["خَمْسَةٌ","lima","5"],["سِتَّةٌ","enam","6"],["سَبْعَةٌ","tujuh","7"],["ثَمَانِيَةٌ","lapan","8"],["تِسْعَةٌ","sembilan","9"],["عَشَرَةٌ","sepuluh","10"]],
  warna: [["أَحْمَرُ","merah","🍎"],["أَزْرَقُ","biru","💙"],["أَخْضَرُ","hijau","🍀"],["أَصْفَرُ","kuning","🍋"],["أَبْيَضُ","putih","🥛"],["أَسْوَدُ","hitam","⚫"]],
  haiwan: [["قِطَّةٌ","kucing","🐱"],["كَلْبٌ","anjing","🐶"],["أَسَدٌ","singa","🦁"],["فِيْلٌ","gajah","🐘"],["جَمَلٌ","unta","🐪"],["حِصَانٌ","kuda","🐎"],["بَقَرَةٌ","lembu","🐄"],["دَجَاجَةٌ","ayam","🐔"],["سَمَكَةٌ","ikan","🐟"],["طَائِرٌ","burung","🐦"]],
  buah: [["تُفَّاحَةٌ","epal","🍎"],["مَوْزٌ","pisang","🍌"],["بُرْتُقَالٌ","oren","🍊"],["عِنَبٌ","anggur","🍇"],["بِطِّيْخٌ","tembikai","🍉"],["تَمْرٌ","kurma","🌴"]],
  badan: [["رَأْسٌ","kepala","🙂"],["عَيْنٌ","mata","👁️"],["أُذُنٌ","telinga","👂"],["أَنْفٌ","hidung","👃"],["فَمٌ","mulut","👄"],["يَدٌ","tangan","✋"],["رِجْلٌ","kaki","🦶"],["شَعْرٌ","rambut","💇"]],
  sekolah: [["كِتَابٌ","buku","📘"],["قَلَمٌ","pen","🖊️"],["كُرْسِيٌّ","kerusi","🪑"],["مَكْتَبٌ","meja","🗄️"],["حَقِيْبَةٌ","beg","🎒"],["مُعَلِّمٌ","guru","👨‍🏫"],["طَالِبٌ","murid","🧑‍🎓"],["مَدْرَسَةٌ","sekolah","🏫"]],
  hari: [["يَوْمُ الْأَحَدِ","Ahad","1"],["يَوْمُ الْإِثْنَيْنِ","Isnin","2"],["يَوْمُ الثُّلَاثَاءِ","Selasa","3"],["يَوْمُ الْأَرْبِعَاءِ","Rabu","4"],["يَوْمُ الْخَمِيْسِ","Khamis","5"],["يَوْمُ الْجُمُعَةِ","Jumaat","6"],["يَوْمُ السَّبْتِ","Sabtu","7"]],
  rumah: [["بَيْتٌ","rumah","🏠"],["بَابٌ","pintu","🚪"],["سَرِيْرٌ","katil","🛏️"],["مَطْبَخٌ","dapur","🍳"],["مَاءٌ","air","💧"]]
};

var SUBJECT_META = [
  { id: "bm", name: "Bahasa Melayu", glyph: "Aa", hue: "coral", lang: "ms" },
  { id: "bi", name: "English", glyph: "ABC", hue: "sun", lang: "en" },
  { id: "mt", name: "Matematik", glyph: "1+2", hue: "sky", lang: "ms" },
  { id: "sn", name: "Sains", glyph: "🔬", hue: "leaf", lang: "ms" },
  { id: "jw", name: "Jawi", glyph: "جاوي", hue: "paper", lang: "ms", arGlyph: true },
  { id: "ar", name: "Bahasa Arab", glyph: "عربي", hue: "grape", lang: "ms", arGlyph: true },
  { id: "pi", name: "Pendidikan Islam & Fardu Ain", glyph: "🕌", hue: "ink", lang: "ms", wide: true }
];

/* ================= PRASEKOLAH (KSPK) ================= */
var PRA = {
  bm: [
    { t: "Huruf vokal", g: "belon", q: [
      ["Huruf vokal yang pertama ialah ...","a","b","c"],["'ayam' bermula dengan huruf ...","a","e","o",{v:"🐔"}],
      ["'ikan' bermula dengan huruf ...","i","u","a",{v:"🐟"}],["'ular' bermula dengan huruf ...","u","o","i",{v:"🐍"}],
      ["'oren' bermula dengan huruf ...","o","u","e",{v:"🍊"}],["'emak' bermula dengan huruf ...","e","a","i",{v:"👩"}],
      ["Yang manakah huruf vokal?","e","m","t"],["Yang manakah huruf vokal?","o","p","s"],["Berapakah huruf vokal?","5","3","7"],["'ubi' bermula dengan huruf ...","u","a","i",{v:"🍠"}]
    ]},
    { t: "Kenal huruf A–Z", gen: "abjad" },
    { t: "Suku kata mudah", g: "keretapi" },
    { t: "Gambar & perkataan", g: "tangkap", q: [
      ["Ini gambar ...","bola","buku","baju",{v:"⚽"}],["Ini gambar ...","kucing","kuda","katak",{v:"🐱"}],
      ["Ini gambar ...","rumah","roti","rusa",{v:"🏠"}],["Ini gambar ...","pisang","payung","pintu",{v:"🍌"}],
      ["Ini gambar ...","kereta","kapal","kasut",{v:"🚗"}],["Ini gambar ...","matahari","bulan","bintang",{v:"☀️"}],
      ["Ini gambar ...","gajah","harimau","singa",{v:"🐘"}],["Ini gambar ...","susu","sudu","sabun",{v:"🥛"}],
      ["Ini gambar ...","topi","tali","tikar",{v:"🧢"}],["Ini gambar ...","bunga","burung","bola",{v:"🌺"}]
    ]},
    { t: "Warna", g: "belon", q: [
      ["Warna epal ini ialah ...","merah","biru","hijau",{v:"🍎"}],["Warna daun ialah ...","hijau","ungu","merah",{v:"🍃"}],
      ["Warna pisang masak ialah ...","kuning","biru","hitam",{v:"🍌"}],["Warna langit pada siang hari ialah ...","biru","merah","coklat"],
      ["Warna susu ialah ...","putih","hitam","hijau",{v:"🥛"}],["Warna oren ialah ...","jingga","biru","ungu",{v:"🍊"}],
      ["Warna anggur ini ialah ...","ungu","kuning","putih",{v:"🍇"}],["Warna arang ialah ...","hitam","putih","kuning"]
    ]}
  ],
  bi: [
    { t: "Letters & sounds", gen: "phonics" },
    { t: "Animals", g: "belon", q: [
      ["What animal is this?","cat","dog","cow",{v:"🐱"}],["What animal is this?","dog","cat","duck",{v:"🐶"}],
      ["What animal is this?","duck","hen","fish",{v:"🦆"}],["What animal is this?","fish","bird","frog",{v:"🐟"}],
      ["What animal is this?","cow","goat","horse",{v:"🐄"}],["What animal is this?","bird","bee","bat",{v:"🐦"}],
      ["What animal is this?","lion","tiger","bear",{v:"🦁"}],["What animal is this?","frog","fish","fox",{v:"🐸"}]
    ]},
    { t: "Colours", g: "tangkap", q: [
      ["What colour is it?","red","blue","green",{v:"🍎"}],["What colour is it?","yellow","red","black",{v:"🍌"}],
      ["What colour is it?","green","pink","white",{v:"🍀"}],["What colour is it?","orange","purple","grey",{v:"🍊"}],
      ["What colour is it?","white","black","blue",{v:"🥛"}],["What colour is it?","purple","yellow","red",{v:"🍇"}],
      ["What colour is the sky?","blue","brown","pink"],["What colour is it?","brown","green","orange",{v:"🍫"}]
    ]},
    { t: "Numbers 1 to 10", gen: "ennum" },
    { t: "Greetings", g: "kuiz", q: [
      ["In the morning we say ...","Good morning","Good night","Goodbye"],["When we leave we say ...","Goodbye","Hello","Thank you"],
      ["Someone helps you. You say ...","Thank you","Sorry","Hello"],["At night before sleeping we say ...","Good night","Good morning","Hello"],
      ["You make a mistake. You say ...","Sorry","Thank you","Goodbye"],["We meet a friend. We say ...","Hello","Goodbye","Sorry"]
    ]}
  ],
  mt: [
    { t: "Kira hingga 10", gen: "count10" },
    { t: "Lebih banyak, lebih sedikit", gen: "more10" },
    { t: "Tambah hingga 10", gen: "add10" },
    { t: "Tolak dalam 10", gen: "sub10" },
    { t: "Bentuk", gen: "shapes" }
  ],
  sn: [
    { t: "Pancaindera", g: "tangkap", q: [
      ["Kita melihat dengan ...","mata","telinga","hidung",{v:"👁️"}],["Kita mendengar dengan ...","telinga","mata","lidah",{v:"👂"}],
      ["Kita menghidu dengan ...","hidung","tangan","mata",{v:"👃"}],["Kita merasa dengan ...","lidah","telinga","kaki",{v:"👅"}],
      ["Kita menyentuh dengan ...","kulit","mata","hidung",{v:"✋"}],["Bunga yang wangi kita hidu dengan ...","hidung","mata","lidah",{v:"🌹"}],
      ["Gula yang manis kita rasa dengan ...","lidah","kulit","telinga",{v:"🍭"}],["Bunyi loceng kita dengar dengan ...","telinga","mata","hidung",{v:"🔔"}]
    ]},
    { t: "Benda hidup & bukan hidup", g: "kebun", sort: "hidup" },
    { t: "Tumbuhan", g: "kebun", sort: "tanam" },
    { t: "Haiwan & makanannya", g: "kuiz", q: [
      ["Arnab suka makan ...","lobak","ikan","daging",{v:"🐰"}],["Kucing suka makan ...","ikan","rumput","daun",{v:"🐱"}],
      ["Lembu makan ...","rumput","ikan","nasi",{v:"🐄"}],["Monyet suka makan ...","pisang","batu","pasir",{v:"🐒"}],
      ["Ayam makan ...","bijirin","daging","ais",{v:"🐔"}],["Panda makan ...","buluh","ikan","roti",{v:"🐼"}]
    ]},
    { t: "Cuaca", g: "belon", q: [
      ["Cuaca dalam gambar ialah ...","cerah","hujan","berangin",{v:"☀️"}],["Cuaca dalam gambar ialah ...","hujan","cerah","bersalji",{v:"🌧️"}],
      ["Bila hujan, kita guna ...","payung","topi renang","kasut sukan",{v:"☂️"}],["Selepas hujan kadang-kadang muncul ...","pelangi","bintang","bulan",{v:"🌈"}],
      ["Bila panas terik, kita perlu minum ...","air","gula-gula","kopi"],["Awan gelap tanda akan ...","hujan","panas","salji",{v:"☁️"}]
    ]}
  ],
  jw: [
    { t: "Huruf Jawi 1–12", gen: "jawiL", from: 0, to: 12 },
    { t: "Huruf Jawi 13–24", gen: "jawiL", from: 12, to: 24 },
    { t: "Huruf Jawi 25–37", gen: "jawiL", from: 24, to: 37 },
    { t: "Surih huruf", g: "surih" }
  ],
  ar: [
    { t: "Salam & ucapan", gen: "arab", set: "salam" },
    { t: "Keluarga", gen: "arab", set: "keluarga" },
    { t: "Nombor 1–10", gen: "arab", set: "nombor" },
    { t: "Warna", gen: "arab", set: "warna" }
  ],
  pi: [
    { t: "Rukun Iman", g: "kuiz", q: [
      ["Berapakah Rukun Iman?","6","5","4"],["Rukun Iman pertama: beriman kepada ...","Allah","malaikat","kitab"],
      ["Rukun Iman kedua: beriman kepada ...","malaikat","rasul","kitab"],["Siapakah yang mencipta kita?","Allah","manusia","malaikat"],
      ["Allah itu ... (satu)","Esa","dua","ramai"],["Malaikat yang menyampaikan wahyu ialah ...","Jibril","Mikail","Israfil"]
    ]},
    { t: "Rukun Islam", g: "kuiz", q: [
      ["Berapakah Rukun Islam?","5","6","3"],["Rukun Islam pertama ialah ...","mengucap dua kalimah syahadah","solat","puasa"],
      ["Rukun Islam kedua ialah ...","menunaikan solat","puasa","zakat"],["Kita berpuasa pada bulan ...","Ramadan","Syawal","Rejab"],
      ["Haji dilakukan di ...","Makkah","Kuala Lumpur","Kaherah"],["Rukun Islam keempat ialah ...","mengeluarkan zakat","haji","solat"]
    ]},
    { t: "Kenali Nabi Muhammad SAW", g: "kuiz", q: [
      ["Nabi terakhir ialah ...","Nabi Muhammad SAW","Nabi Adam AS","Nabi Isa AS"],["Nabi Muhammad SAW lahir di ...","Makkah","Madinah","Taif"],
      ["Ibu Nabi Muhammad SAW bernama ...","Aminah","Khadijah","Fatimah"],["Bapa Nabi Muhammad SAW bernama ...","Abdullah","Abu Talib","Abu Bakar"],
      ["Nabi pertama ialah ...","Nabi Adam AS","Nabi Nuh AS","Nabi Ibrahim AS"],["Kitab yang diturunkan kepada Nabi Muhammad SAW ialah ...","Al-Quran","Taurat","Injil"]
    ]},
    { t: "Adab harian", g: "tangkap", q: [
      ["Sebelum makan kita baca ...","Bismillah","Alhamdulillah","Subhanallah"],["Selepas makan kita ucap ...","Alhamdulillah","Bismillah","Astaghfirullah"],
      ["Kita makan dengan tangan ...","kanan","kiri","dua-dua"],["Masuk tandas dengan kaki ...","kiri","kanan","dua-dua"],
      ["Jumpa kawan kita ucap ...","Assalamualaikum","Selamat tinggal","Maaf"],["Bersin kita ucap ...","Alhamdulillah","Subhanallah","Bismillah"]
    ]}
  ]
};

/* ================= TAHUN 2 (DSKP KSSR) ================= */
var T2 = {
  bm: [
    { t: "Imbuhan awalan", g: "kuiz", q: [
      ["Adik ___ susu. (minum)","meminum","diminum","berminum"],["Ayah ___ kereta. (basuh)","membasuh","berbasuh","dibasuh"],
      ["Kakak ___ di padang. (lari)","berlari","melari","dilari"],["Buku itu ___ oleh Ali. (baca)","dibaca","membaca","berbaca"],
      ["Ibu ___ nasi goreng. (masak)","memasak","bermasak","termasak"],["Kami ___ di tepi pantai. (main)","bermain","memain","dimain"],
      ["Surat itu ___ oleh guru. (tulis)","ditulis","menulis","bertulis"],["Adik ___ gambar. (lukis)","melukis","berlukis","dilukis"]
    ]},
    { t: "Kata kerja & kata adjektif", g: "belon", q: [
      ["Yang manakah kata kerja?","menyanyi","cantik","meja"],["Yang manakah kata adjektif?","tinggi","berlari","buku"],
      ["Bunga itu sangat ___.","harum","membaca","pensel"],["Pak cik ___ rumput di halaman.","memotong","besar","merah"],
      ["Gajah itu ___.","besar","menulis","semalam"],["Ais itu ___.","sejuk","panas","berlari"],
      ["Murid-murid ___ lagu Negaraku.","menyanyikan","merdu","kuat"],["Kain sutera itu ___.","lembut","kasar","keras"]
    ]},
    { t: "Kata hubung & kata sendi", g: "kuiz", q: [
      ["Saya suka epal ___ oren.","dan","di","ke"],["Adik menangis ___ jatuh.","kerana","tetapi","atau"],
      ["Ali pergi ___ sekolah.","ke","di","dari"],["Buku itu ___ atas meja.","di","ke","dari"],
      ["Ayah balik ___ pejabat.","dari","di","ke"],["Saya mahu makan ___ kenyang.","tetapi","dan","kerana"],
      ["Kamu mahu teh ___ kopi?","atau","dan","kerana"],["Ibu memberi hadiah ___ adik.","kepada","di","dari"]
    ]},
    { t: "Simpulan bahasa", g: "kuiz", q: [
      ["'Buah hati' bermaksud ...","orang yang disayangi","buah yang manis","hati yang sakit"],["'Ringan tulang' bermaksud ...","rajin","kurus","malas"],
      ["'Panjang tangan' bermaksud ...","suka mencuri","tangan panjang","suka menolong"],["'Kaki bangku' bermaksud ...","tidak pandai main bola","kaki meja","suka duduk"],
      ["'Besar kepala' bermaksud ...","degil","bijak","rajin"],["'Mulut murai' bermaksud ...","suka bercakap","suka makan","suka menyanyi"],
      ["'Ringan mulut' bermaksud ...","suka menegur / bertanya","pendiam","suka makan"],["'Cakar ayam' bermaksud ...","tulisan buruk","kaki ayam","makanan ayam"]
    ]},
    { t: "Tanda baca", g: "tangkap", q: [
      ["Ayat penyata diakhiri dengan ...",".","?","!"],["Ayat tanya diakhiri dengan ...","?",".",","],
      ["Ayat seruan diakhiri dengan ...","!","?","."],["Tanda untuk memisahkan senarai ialah ...",",","?","!"],
      ["Wah, cantiknya bunga itu__","!","?","."],["Siapakah nama kamu__","?",".","!"],
      ["Saya suka membaca buku__",".","?","!"],["Huruf pertama ayat ditulis dengan huruf ...","besar","kecil","condong"]
    ]}
  ],
  bi: [
    { t: "Days of the week", g: "kuiz", q: [
      ["How many days are there in a week?","seven","five","ten"],["What day comes after Monday?","Tuesday","Sunday","Friday"],
      ["What day comes after Thursday?","Friday","Monday","Wednesday"],["What day comes before Sunday?","Saturday","Monday","Friday"],
      ["Muslims go to the mosque for Jumaat prayer on ...","Friday","Monday","Tuesday"],["What day comes after Wednesday?","Thursday","Tuesday","Saturday"]
    ]},
    { t: "Food & drinks", g: "belon", q: [
      ["What is this?","rice","bread","egg",{v:"🍚"}],["What is this?","bread","cake","milk",{v:"🍞"}],["What is this?","egg","ball","apple",{v:"🥚"}],
      ["What is this?","milk","juice","tea",{v:"🥛"}],["What is this?","noodles","rice","soup",{v:"🍜"}],["What is this?","cake","bread","fish",{v:"🍰"}],
      ["What is this?","watermelon","grapes","orange",{v:"🍉"}],["What is this?","carrot","banana","corn",{v:"🥕"}]
    ]},
    { t: "Feelings", g: "tangkap", q: [
      ["How does he feel?","happy","sad","angry",{v:"😀"}],["How does she feel?","sad","happy","sleepy",{v:"😢"}],
      ["How does he feel?","angry","happy","hungry",{v:"😠"}],["How does she feel?","sleepy","angry","happy",{v:"😴"}],
      ["How does he feel?","scared","happy","sleepy",{v:"😨"}],["How does she feel?","surprised","sad","sleepy",{v:"😮"}]
    ]},
    { t: "One & many (plurals)", g: "belon", q: [
      ["one cat, two ...","cats","cat","cates"],["one box, three ...","boxes","boxs","box"],["one bus, two ...","buses","buss","bus"],
      ["one book, four ...","books","bookes","book"],["one baby, two ...","babies","babys","baby"],["one apple, five ...","apples","apple","applees"],
      ["one dish, two ...","dishes","dishs","dish"],["one pen, six ...","pens","penes","pen"]
    ]},
    { t: "a / an, is / are", g: "kuiz", q: [
      ["___ apple","an","a","the two"],["___ ball","a","an","two"],["___ egg","an","a","many"],["___ cat","a","an","many"],
      ["The cat ___ sleeping.","is","are","am"],["The birds ___ flying.","are","is","am"],["I ___ happy.","am","is","are"],["They ___ my friends.","are","is","am"]
    ]}
  ],
  mt: [
    { t: "Nombor hingga 1000", gen: "num1000" },
    { t: "Tambah (mengumpul semula)", gen: "add100r" },
    { t: "Tolak (mengumpul semula)", gen: "sub100r" },
    { t: "Darab 2, 5, 10", gen: "mul" },
    { t: "Bahagi", gen: "div" },
    { t: "Wang hingga RM100", gen: "money2" },
    { t: "Masa: jam & setengah jam", gen: "time2" }
  ],
  sn: [
    { t: "Kemahiran saintifik", g: "kuiz", q: [
      ["Menggunakan pancaindera untuk mengetahui sesuatu dipanggil ...","memerhati","mengelas","meramal"],
      ["Mengumpul benda yang sama ciri dipanggil ...","mengelas","mengukur","memerhati"],
      ["Menjangka apa akan berlaku dipanggil ...","meramal","mengukur","mengelas"],
      ["Alat untuk mengukur panjang ialah ...","pembaris","jam","termometer"],
      ["Alat untuk mengukur masa ialah ...","jam randik","pembaris","penimbang"],
      ["Menceritakan hasil kajian dipanggil ...","berkomunikasi","mengelas","meramal"]
    ]},
    { t: "Tumbesaran manusia", g: "tangkap", q: [
      ["Kita semakin ___ apabila umur bertambah.","tinggi","pendek","kecil"],["Untuk membesar dengan sihat, kita perlu ...","makanan seimbang","gula-gula","minuman bergas"],
      ["Bayi akan membesar menjadi ...","kanak-kanak","bayi","haiwan"],["Gigi susu akan diganti dengan gigi ...","kekal","palsu","emas"],
      ["Berat badan kita diukur dengan ...","penimbang","pembaris","jam"],["Tidur yang cukup membantu kita ...","membesar","sakit","lemah"]
    ]},
    { t: "Haiwan bertelur & beranak", g: "kebun", sort: "telur" },
    { t: "Keperluan tumbuhan", g: "kebun", sort: "tanam" },
    { t: "Bahan: terapung & tenggelam", g: "kebun", sort: "apung" },
    { t: "Cahaya & bayang-bayang", g: "kuiz", q: [
      ["Bayang-bayang terbentuk apabila cahaya ...","dihalang","dipantul","dipanaskan"],["Sumber cahaya semula jadi ialah ...","matahari","lampu suluh","lilin"],
      ["Waktu tengah hari, bayang-bayang kita paling ...","pendek","panjang","besar"],["Bahan yang tidak boleh ditembusi cahaya ialah ...","kayu","kaca jernih","air jernih"],
      ["Kita tidak boleh melihat terus ke arah ...","matahari","bulan","pokok"],["Bayang-bayang kita berada ___ sumber cahaya.","bertentangan dengan","sama arah dengan","di atas"]
    ]}
  ],
  jw: [
    { t: "Suku kata terbuka", gen: "jawiSyl" },
    { t: "Baca perkataan Jawi", gen: "jawiRead" },
    { t: "Tulis rumi ke Jawi", gen: "jawiWrite" },
    { t: "Surih huruf", g: "surih" }
  ],
  ar: [
    { t: "Haiwan", gen: "arab", set: "haiwan" },
    { t: "Buah-buahan", gen: "arab", set: "buah" },
    { t: "Anggota badan", gen: "arab", set: "badan" },
    { t: "Di sekolah", gen: "arab", set: "sekolah" },
    { t: "Hari dalam seminggu", gen: "arab", set: "hari" },
    { t: "Di rumah", gen: "arab", set: "rumah" }
  ],
  pi: [
    { t: "Solat fardu", g: "kuiz", q: [
      ["Berapakah solat fardu sehari semalam?","5","3","7"],["Solat Subuh ___ rakaat.","2","3","4"],["Solat Maghrib ___ rakaat.","3","2","4"],
      ["Solat Zohor ___ rakaat.","4","2","3"],["Jumlah rakaat solat fardu sehari ialah ...","17","15","20"],["Kita solat menghadap ...","kiblat","matahari","pintu"],
      ["Seruan untuk solat dipanggil ...","azan","doa","zikir"],["Solat Jumaat dilakukan pada hari ...","Jumaat","Isnin","Ahad"]
    ]},
    { t: "Puasa Ramadan", g: "tangkap", q: [
      ["Umat Islam berpuasa pada bulan ...","Ramadan","Syawal","Muharam"],["Makan sebelum subuh dipanggil ...","sahur","berbuka","iftar petang"],
      ["Kita berbuka puasa ketika ...","Maghrib","Zohor","Asar"],["Selepas sebulan berpuasa kita sambut ...","Aidilfitri","Aidiladha","Maulidur Rasul"],
      ["Malam yang lebih baik daripada seribu bulan ialah ...","Lailatulqadar","Nisfu Syaaban","Israk Mikraj"],["Zakat yang dibayar pada bulan Ramadan ialah zakat ...","fitrah","harta","emas"]
    ]},
    { t: "Kitab & rasul", g: "kuiz", q: [
      ["Taurat diturunkan kepada ...","Nabi Musa AS","Nabi Isa AS","Nabi Daud AS"],["Zabur diturunkan kepada ...","Nabi Daud AS","Nabi Musa AS","Nabi Isa AS"],
      ["Injil diturunkan kepada ...","Nabi Isa AS","Nabi Daud AS","Nabi Musa AS"],["Al-Quran diturunkan kepada ...","Nabi Muhammad SAW","Nabi Musa AS","Nabi Nuh AS"],
      ["Bilangan rasul yang wajib diketahui ialah ...","25","10","4"],["Nabi yang membina bahtera ialah ...","Nabi Nuh AS","Nabi Yunus AS","Nabi Musa AS"]
    ]},
    { t: "Sirah: keluarga Nabi SAW", g: "kuiz", q: [
      ["Isteri pertama Nabi Muhammad SAW ialah ...","Saidatina Khadijah","Saidatina Aisyah","Saidatina Fatimah"],["Datuk Nabi SAW ialah ...","Abdul Muttalib","Abu Talib","Abdullah"],
      ["Bapa saudara yang menjaga Nabi SAW ialah ...","Abu Talib","Abu Lahab","Abu Bakar"],["Ibu susuan Nabi SAW ialah ...","Halimatus Saadiah","Aminah","Khadijah"],
      ["Puteri Nabi SAW yang berkahwin dengan Saidina Ali ialah ...","Saidatina Fatimah","Saidatina Aisyah","Saidatina Hafsah"],["Nabi SAW dilahirkan pada Tahun ...","Gajah","Kuda","Unta"]
    ]},
    { t: "Akhlak mulia", g: "belon", q: [
      ["Kita bercakap dengan ibu bapa secara ...","lembut","kasar","menjerit"],["Jika berjanji kita mesti ...","tepati","lupakan","mungkiri"],
      ["Bila kawan susah, kita ...","tolong","ketawakan","tinggalkan"],["Bila buat salah, kita ...","minta maaf","diam","marah"],
      ["Jiran yang sakit, kita ...","ziarah","abaikan","ejek"],["Bercakap benar dipanggil ...","jujur","bohong","sombong"]
    ]}
  ]
};

/* Isih untuk game Kebun: [emoji, label, kumpulan 0/1] */
var SORTS = {
  hidup: { bins: ["Benda hidup","Bukan hidup"], items: [["🐱","kucing",0],["🌳","pokok",0],["🐟","ikan",0],["🐦","burung",0],["🌻","bunga",0],["🐜","semut",0],["🧱","bata",1],["🚗","kereta",1],["⚽","bola",1],["🪑","kerusi",1],["📱","telefon",1],["☁️","awan",1]] },
  tanam: { bins: ["Tumbuhan perlu","Tidak perlu"], items: [["💧","air",0],["☀️","cahaya matahari",0],["💨","udara",0],["🌍","tanah",0],["🍬","gula-gula",1],["🧸","mainan",1],["📺","televisyen",1],["🥤","air bergas",1]] },
  telur: { bins: ["Bertelur","Beranak"], items: [["🐔","ayam",0],["🐢","penyu",0],["🐍","ular",0],["🐊","buaya",0],["🐦","burung",0],["🐱","kucing",1],["🐄","lembu",1],["🐘","gajah",1],["🐰","arnab",1],["🐐","kambing",1]] },
  apung: { bins: ["Terapung","Tenggelam"], items: [["🥢","penyepit kayu",0],["🍃","daun",0],["🦆","itik getah",0],["🏐","bola plastik",0],["🧽","span",0],["🧱","bata",1],["🔑","kunci besi",1],["🥄","sudu besi",1],["🔩","skru besi",1],["⚓","sauh",1]] }
};
