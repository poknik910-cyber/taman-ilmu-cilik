/* Taman Ilmu Cilik — kandungan game utama
   Hak milik poknik910@gmail.com */

/* ---------- Huruf Hijaiyah (Alif Ba Ta) ---------- */
var HIJAIYAH = [
  ["ا","alif"],["ب","ba"],["ت","ta"],["ث","tsa"],["ج","jim"],["ح","ha"],["خ","kho"],["د","dal"],
  ["ذ","zal"],["ر","ro"],["ز","zai"],["س","sin"],["ش","syin"],["ص","sod"],["ض","dhod"],["ط","tho"],
  ["ظ","zho"],["ع","ain"],["غ","ghain"],["ف","fa"],["ق","qof"],["ك","kaf"],["ل","lam"],["م","mim"],
  ["ن","nun"],["و","wau"],["ه","ha"],["لا","lam alif"],["ء","hamzah"],["ي","ya"]
];

/* ---------- Iqra' 1: huruf berbaris atas (fathah) ----------
   [huruf berbaris, bunyi, tempat sebutan (makhraj) ringkas] */
var IQRA = [
  ["أَ","a","Pangkal halkum (kerongkong paling dalam)."],
  ["بَ","ba","Dua bibir dirapatkan, kemudian dibuka."],
  ["تَ","ta","Hujung lidah menyentuh pangkal gigi atas."],
  ["ثَ","tsa","Hujung lidah di hujung gigi atas, lidah keluar sedikit."],
  ["جَ","ja","Tengah lidah menyentuh lelangit."],
  ["حَ","ha","Tengah halkum. Bunyi berdesir, tanpa garau."],
  ["خَ","kho","Hujung halkum (dekat mulut). Bunyi garau."],
  ["دَ","da","Hujung lidah menyentuh pangkal gigi atas."],
  ["ذَ","dza","Hujung lidah di hujung gigi atas, lidah keluar sedikit."],
  ["رَ","ro","Hujung lidah ke lelangit. Bunyi tebal."],
  ["زَ","za","Hujung lidah dekat gigi bawah. Bunyi berdesing."],
  ["سَ","sa","Hujung lidah dekat gigi bawah. Bunyi berdesir."],
  ["شَ","sya","Tengah lidah ke lelangit. Bunyi angin berhembus."],
  ["صَ","sho","Hujung lidah dekat gigi bawah. Bunyi tebal."],
  ["ضَ","dho","Tepi lidah menyentuh geraham atas. Bunyi tebal."],
  ["طَ","tho","Hujung lidah ke pangkal gigi atas. Bunyi tebal."],
  ["ظَ","zho","Hujung lidah di hujung gigi atas. Bunyi tebal."],
  ["عَ","'a","Tengah halkum. Bunyi tertekan dari kerongkong."],
  ["غَ","gho","Hujung halkum. Bunyi garau, tebal."],
  ["فَ","fa","Hujung gigi atas menyentuh bibir bawah."],
  ["قَ","qo","Pangkal lidah ke lelangit lembut. Bunyi tebal."],
  ["كَ","ka","Pangkal lidah (lebih ke depan dari qof). Bunyi nipis."],
  ["لَ","la","Tepi hujung lidah menyentuh gusi atas."],
  ["مَ","ma","Dua bibir dirapatkan. Bunyi dengung."],
  ["نَ","na","Hujung lidah menyentuh gusi atas. Bunyi dengung."],
  ["وَ","wa","Dua bibir dimuncungkan."],
  ["هَ","ha","Pangkal halkum. Bunyi lembut seperti nafas."],
  ["يَ","ya","Tengah lidah ke lelangit."]
];

/* ---------- Jawi: 37 huruf (Pedoman DBP) [huruf, nama, bunyi] ---------- */
var JAWI = [
  ["ا","alif","a"],["ب","ba","b"],["ت","ta","t"],["ة","ta marbutah","t / h"],["ث","sa","s"],["ج","jim","j"],
  ["چ","ca","c"],["ح","ha","h"],["خ","kha","kh"],["د","dal","d"],["ذ","zal","z"],["ر","ra","r"],
  ["ز","zai","z"],["س","sin","s"],["ش","syin","sy"],["ص","sad","s"],["ض","dad","d"],["ط","ta","t"],
  ["ظ","za","z"],["ع","ain","a"],["غ","ghain","gh"],["ڠ","nga","ng"],["ف","fa","f"],["ڤ","pa","p"],
  ["ق","qaf","q / k"],["ک","kaf","k"],["ݢ","ga","g"],["ل","lam","l"],["م","mim","m"],["ن","nun","n"],
  ["و","wau","w / u / o"],["ۏ","va","v"],["ه","ha","h"],["ء","hamzah","a"],["ي","ya","y / i / e"],
  ["ى","ye","e"],["ڽ","nya","ny"]
];

/* ---------- Perkataan Jawi: [rumi, jawi, emoji, suku kata] ---------- */
var JAWI_WORDS = [
  ["bola","بولا","⚽",["بو","لا"]],["buku","بوکو","📘",["بو","کو"]],["baju","باجو","👕",["با","جو"]],
  ["kaki","کاکي","🦶",["کا","کي"]],["roti","روتي","🍞",["رو","تي"]],["susu","سوسو","🥛",["سو","سو"]],
  ["kuda","کودا","🐎",["کو","دا"]],["rusa","روسا","🦌",["رو","سا"]],["gigi","ݢيݢي","🦷",["ݢي","ݢي"]],
  ["guru","ݢورو","👩‍🏫",["ݢو","رو"]],["topi","توڤي","🧢",["تو","ڤي"]],["meja","ميجا","🪑",["مي","جا"]],
  ["nasi","ناسي","🍚",["نا","سي"]],["bunga","بوڠا","🌺",["بو","ڠا"]],["ibu","ايبو","👩",["اي","بو"]],
  ["ikan","ايکن","🐟",["اي","کن"]],["ayam","ايم","🐔",["ا","يم"]],["ular","اولر","🐍",["او","لر"]],
  ["rumah","رومه","🏠",["رو","مه"]],["gajah","ݢاجه","🐘",["ݢا","جه"]],["pisang","ڤيسڠ","🍌",["ڤي","سڠ"]],
  ["kucing","کوچيڠ","🐱",["کو","چيڠ"]],["cawan","چاون","☕",["چا","ون"]],["lampu","لمڤو","💡",["لم","ڤو"]],
  ["epal","ايڤل","🍎",["اي","ڤل"]],["kereta","کريتا","🚗",["ک","ري","تا"]],["sekolah","سکوله","🏫",["س","کو","له"]]
];

/* ---------- Wuduk (tertib dengan sunat, untuk kanak-kanak) ---------- */
var WUDUK = [
  ["Niat & baca Bismillah","Berniat di dalam hati: aku berwuduk kerana Allah."],
  ["Basuh kedua tapak tangan","Basuh hingga celah jari, 3 kali."],
  ["Berkumur-kumur","Masukkan air ke mulut dan kumur, 3 kali."],
  ["Masukkan air ke hidung","Sedut air sedikit dan hembus keluar, 3 kali."],
  ["Basuh muka","Dari dahi hingga dagu, telinga ke telinga."],
  ["Basuh tangan hingga siku","Mula tangan kanan, kemudian kiri."],
  ["Sapu kepala","Sapu air pada sebahagian kepala."],
  ["Basuh telinga","Sapu bahagian dalam dan luar telinga."],
  ["Basuh kaki hingga buku lali","Mula kaki kanan, kemudian kiri."],
  ["Baca doa selepas wuduk","Menghadap kiblat dan tadah tangan."]
];
var WUDUK_FARDU = ["Niat","Basuh muka","Basuh tangan hingga siku","Sapu sebahagian kepala","Basuh kaki hingga buku lali","Tertib (ikut susunan)"];

/* ---------- Pergerakan solat: [nama, pose, keterangan] ---------- */
var SOLAT = [
  ["Niat (berdiri tegak)","berdiri","Berdiri betul menghadap kiblat dan berniat di dalam hati."],
  ["Takbiratul Ihram","takbir","Angkat kedua tangan sambil sebut Allahu Akbar."],
  ["Baca Al-Fatihah","qiyam","Tangan kanan di atas tangan kiri, baca Al-Fatihah."],
  ["Rukuk","rukuk","Tunduk, tangan di lutut, belakang lurus."],
  ["Iktidal","berdiri","Bangun berdiri semula dengan tenang."],
  ["Sujud","sujud","Dahi, hidung, tapak tangan, lutut dan jari kaki di lantai."],
  ["Duduk antara dua sujud","duduk","Duduk tenang sebentar."],
  ["Sujud kali kedua","sujud","Sujud sekali lagi."],
  ["Tahiyat akhir","duduk","Duduk dan baca tahiyat akhir serta selawat."],
  ["Salam","salam","Toleh ke kanan, kemudian ke kiri, sambil memberi salam."]
];

/* ---------- 3 bahasa: [emoji, BM, English, Arab] ---------- */
var TRI = [
  ["🐱","kucing","cat","قِطَّةٌ"],["🐔","ayam","chicken","دَجَاجَةٌ"],["🐟","ikan","fish","سَمَكَةٌ"],
  ["🐦","burung","bird","طَائِرٌ"],["🐎","kuda","horse","حِصَانٌ"],["🐪","unta","camel","جَمَلٌ"],
  ["🐘","gajah","elephant","فِيْلٌ"],["🦁","singa","lion","أَسَدٌ"],["🐄","lembu","cow","بَقَرَةٌ"],
  ["🍎","epal","apple","تُفَّاحَةٌ"],["🍌","pisang","banana","مَوْزٌ"],["💧","air","water","مَاءٌ"],
  ["🥛","susu","milk","حَلِيْبٌ"],["🍞","roti","bread","خُبْزٌ"],["📘","buku","book","كِتَابٌ"],
  ["✏️","pensel","pencil","قَلَمٌ"],["🏠","rumah","house","بَيْتٌ"],["🚪","pintu","door","بَابٌ"],
  ["🪑","kerusi","chair","كُرْسِيٌّ"],["🕌","masjid","mosque","مَسْجِدٌ"],["🏫","sekolah","school","مَدْرَسَةٌ"],
  ["☀️","matahari","sun","شَمْسٌ"],["🌙","bulan","moon","قَمَرٌ"],["⭐","bintang","star","نَجْمٌ"],
  ["🌳","pokok","tree","شَجَرَةٌ"],["🌹","bunga","flower","وَرْدَةٌ"],["🚗","kereta","car","سَيَّارَةٌ"],
  ["👁️","mata","eye","عَيْنٌ"],["✋","tangan","hand","يَدٌ"],["👂","telinga","ear","أُذُنٌ"]
];

/* ---------- Cerita Nabi Nuh a.s. (berdasarkan Al-Quran: Hud 11:25–48, Al-Ankabut 29:14) ---------- */
var NUH = {
  intro: [
    "Nabi Nuh alaihissalam ialah seorang nabi yang sangat sabar.",
    "Baginda mengajak kaumnya menyembah Allah selama 950 tahun, tetapi ramai yang tidak mahu dengar.",
    "Allah memerintahkan Nabi Nuh membina sebuah bahtera yang besar.",
    "Allah berfirman: bawalah ke dalam bahtera itu sepasang daripada setiap jenis haiwan."
  ],
  animals: [["🐘","gajah"],["🦁","singa"],["🐎","kuda"],["🐄","lembu"],["🐪","unta"],["🐐","kambing"],["🐇","arnab"],["🐦","burung"]],
  after: [
    "Hujan turun dengan sangat lebat dan air memancut keluar dari bumi. Banjir besar melanda.",
    "Bahtera Nabi Nuh belayar di atas ombak setinggi gunung. Semua yang beriman selamat.",
    "Akhirnya air surut dan bahtera berlabuh di atas Bukit Judi. Alhamdulillah!"
  ],
  lesson: "Pengajaran: sentiasa sabar, taat kepada Allah dan sayangi haiwan."
};

/* ---------- Puzzle adab: seret jawapan ke sasaran ----------
   q: soalan, scene: watak/latar, target: label sasaran, ans: jawapan, wrong: pilihan lain,
   doa: [arab, maksud] hadiah */
var ADAB = [
  { q: "Sebelum makan, baca apa?", scene: "makan", target: "mulut", ans: "Bismillah", wrong: ["Alhamdulillah","Subhanallah"],
    doa: ["اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ","Ya Allah, berkatilah rezeki yang Engkau kurniakan kepada kami dan peliharalah kami daripada azab neraka."] },
  { q: "Selepas makan, ucap apa?", scene: "makan", target: "mulut", ans: "Alhamdulillah", wrong: ["Bismillah","Astaghfirullah"],
    doa: ["اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ","Segala puji bagi Allah yang memberi kami makan dan minum serta menjadikan kami orang Islam."] },
  { q: "Kita makan dengan tangan yang mana?", scene: "makan", target: "pinggan", ans: "Tangan kanan", wrong: ["Tangan kiri"], doa: null },
  { q: "Masuk tandas, kaki mana dahulu?", scene: "tandas", target: "pintu", ans: "Kaki kiri", wrong: ["Kaki kanan"],
    doa: ["اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ","Ya Allah, aku berlindung dengan-Mu daripada syaitan jantan dan syaitan betina."] },
  { q: "Keluar tandas, kaki mana dahulu?", scene: "tandas", target: "pintu", ans: "Kaki kanan", wrong: ["Kaki kiri"],
    doa: ["غُفْرَانَكَ","Aku memohon keampunan-Mu (ya Allah)."] },
  { q: "Masuk masjid, kaki mana dahulu?", scene: "masjid", target: "pintu", ans: "Kaki kanan", wrong: ["Kaki kiri"],
    doa: ["اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ","Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu."] },
  { q: "Sebelum tidur, baca doa apa?", scene: "tidur", target: "mulut", ans: "Doa tidur", wrong: ["Doa makan","Doa naik kenderaan"],
    doa: ["بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَأَمُوْتُ","Dengan nama-Mu ya Allah, aku hidup dan aku mati."] },
  { q: "Bangun tidur, ucap apa?", scene: "tidur", target: "mulut", ans: "Alhamdulillah", wrong: ["Bismillah","Insya-Allah"],
    doa: ["اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ","Segala puji bagi Allah yang menghidupkan kami selepas mematikan kami, dan kepada-Nya kami kembali."] },
  { q: "Jumpa kawan, ucap apa?", scene: "kawan", target: "mulut", ans: "Assalamualaikum", wrong: ["Selamat tinggal","Terima kasih"], doa: null },
  { q: "Bila bersin, ucap apa?", scene: "bersin", target: "mulut", ans: "Alhamdulillah", wrong: ["Subhanallah","Astaghfirullah"], doa: null },
  { q: "Mahu keluar rumah, baca apa?", scene: "rumah", target: "mulut", ans: "Bismillah", wrong: ["Alhamdulillah","Subhanallah"],
    doa: ["بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ","Dengan nama Allah, aku berserah kepada Allah. Tiada daya dan kekuatan melainkan dengan Allah."] },
  { q: "Naik kereta, baca doa apa?", scene: "kereta", target: "mulut", ans: "Doa naik kenderaan", wrong: ["Doa tidur","Doa makan"],
    doa: ["سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِيْنَ","Maha Suci Allah yang memudahkan kenderaan ini untuk kami, sedangkan kami tidak mampu menguasainya."] }
];

/* ---------- Kedai runcit ---------- */
var KEDAI_ITEMS = [["🍎","epal"],["🍌","pisang"],["🥚","telur"],["🍞","roti"],["🍊","oren"],["🥕","lobak"],["🍬","gula-gula"],["🥤","jus"]];
var KEDAI_NAMES = ["Abu","Aminah","Ali","Siti","Hakim","Aisyah","Umar","Fatimah"];
var COINS = [[10,"10 sen"],[20,"20 sen"],[50,"50 sen"],[100,"RM1"],[500,"RM5"]];
