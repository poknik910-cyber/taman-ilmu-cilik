/* Taman Ilmu Cilik — Tahun 3 hingga Tahun 6 (tema DSKP KSSR, KPM; Pendidikan Islam ikut KSSR & KAFA JAKIM)
   Hak milik poknik910@gmail.com */
LEVELS.push(["t3","Tahun 3"],["t4","Tahun 4"],["t5","Tahun 5"],["t6","Tahun 6"]);

ARAB.makanan = [["أَرُزٌّ","nasi","🍚"],["خُبْزٌ","roti","🍞"],["لَحْمٌ","daging","🥩"],["بَيْضَةٌ","telur","🥚"],["سَمَكٌ","ikan","🐟"],["عَسَلٌ","madu","🍯"],["شَايٌ","teh","🍵"],["حَلِيْبٌ","susu","🥛"]];
ARAB.pakaian = [["قَمِيْصٌ","baju","👕"],["سِرْوَالٌ","seluar","👖"],["حِذَاءٌ","kasut","👟"],["قَلَنْسُوَةٌ","kopiah","🧢"],["خِمَارٌ","tudung","🧕"],["جَوْرَبٌ","stokin","🧦"]];
ARAB.tempat = [["مَسْجِدٌ","masjid","🕌"],["مَدْرَسَةٌ","sekolah","🏫"],["مُسْتَشْفًى","hospital","🏥"],["سُوْقٌ","pasar","🛒"],["مَكْتَبَةٌ","perpustakaan","📚"],["حَدِيْقَةٌ","taman","🌳"]];
ARAB.kerja = [["طَبِيْبٌ","doktor","👨‍⚕️"],["مُعَلِّمٌ","guru","👨‍🏫"],["شُرْطِيٌّ","polis","👮"],["فَلَّاحٌ","petani","👨‍🌾"],["طَبَّاخٌ","tukang masak","👨‍🍳"],["مُهَنْدِسٌ","jurutera","👷"]];
ARAB.fiil = [["يَأْكُلُ","makan","🍽️"],["يَشْرَبُ","minum","🥤"],["يَكْتُبُ","menulis","✍️"],["يَقْرَأُ","membaca","📖"],["يَنَامُ","tidur","😴"],["يَلْعَبُ","bermain","⚽"],["يُصَلِّيْ","solat","🕌"],["يَذْهَبُ","pergi","🚶"]];
ARAB.sifat = [["كَبِيْرٌ","besar","🐘"],["صَغِيْرٌ","kecil","🐜"],["طَوِيْلٌ","panjang / tinggi","🦒"],["قَصِيْرٌ","pendek","🐧"],["جَمِيْلٌ","cantik","🌸"],["نَظِيْفٌ","bersih","🧼"]];
ARAB.alam = [["سَمَاءٌ","langit","🌌"],["أَرْضٌ","bumi","🌍"],["بَحْرٌ","laut","🌊"],["جَبَلٌ","gunung","⛰️"],["مَطَرٌ","hujan","🌧️"],["نَهْرٌ","sungai","🏞️"]];
ARAB.bulan = [["مُحَرَّمٌ","Muharam","1"],["صَفَرٌ","Safar","2"],["رَبِيْعُ الْأَوَّلِ","Rabiulawal","3"],["رَجَبٌ","Rejab","7"],["شَعْبَانُ","Syaaban","8"],["رَمَضَانُ","Ramadan","9"],["شَوَّالٌ","Syawal","10"],["ذُو الْحِجَّةِ","Zulhijah","12"]];
ARAB.campur = ARAB.keluarga.concat(ARAB.haiwan, ARAB.sekolah, ARAB.makanan, ARAB.badan);

JAWI_WORDS.push(
  ["kerusi","کروسي","🪑",["ک","رو","سي"]],["buaya","بواي","🐊",["بو","اي"]],["harimau","هريماو","🐯",["ه","ري","ماو"]],
  ["kelapa","کلاڤ","🥥",["ک","لاڤ"]],["rambutan","رمبوتن","🍒",["رم","بو","تن"]],["jambatan","جمبتن","🌉",["جم","بتن"]]
);

var T3 = {
  bm: [
    { t: "Kata ganda", g: "kuiz", q: [
      ["Kanak-___ itu bermain di padang.","kanak","kanan","kanakan"],["Bunyi ___ itu mengejutkan kami. (gong)","gong-gong","gonggong","gong gong"],
      ["Ganda penuh bagi 'buku' ialah ...","buku-buku","bebuku","buku buku"],["'Sayur-mayur' ialah kata ganda ...","berentak","penuh","separa"],
      ["'Lauk-pauk' ialah kata ganda ...","berentak","penuh","separa"],["'Rama-rama' ialah kata ganda ...","penuh","berentak","separa"],
      ["Ganda separa bagi 'laki-laki' ialah ...","lelaki","lalaki","laki"],["'Kuih-muih' bermaksud ...","pelbagai jenis kuih","sebiji kuih","kuih manis"]
    ]},
    { t: "Kata sendi nama", g: "tangkap", q: [
      ["Ayah pergi ___ pejabat.","ke","di","dari"],["Hadiah itu ___ ibu.","daripada","dari","di"],["Surat itu ___ Ali.","untuk","ke","dengan"],
      ["Adik tidur ___ atas katil.","di","ke","dari"],["Ali datang ___ Kedah.","dari","daripada","kepada"],["Kakak memberi buku ___ adik.","kepada","ke","di"],
      ["Saya makan ___ sudu.","dengan","di","ke"],["Rumah itu dibina ___ kayu.","daripada","dari","ke"]
    ]},
    { t: "Ayat majmuk", g: "kuiz", q: [
      ["Ali suka membaca ___ menulis.","dan","tetapi","kerana"],["Adik mahu bermain ___ hari hujan.","tetapi","dan","atau"],
      ["Siti lapar ___ dia belum makan.","kerana","tetapi","atau"],["Kamu mahu nasi ___ mi?","atau","kerana","tetapi"],
      ["Ibu memasak ___ ayah membasuh pinggan.","manakala","kerana","atau"],["Dia rajin belajar ___ lulus dengan cemerlang.","lalu","tetapi","atau"],
      ["Gabungkan: Ali pandai. Ali rajin.","Ali pandai dan rajin.","Ali pandai rajin.","Ali pandai tetapi rajin."],["Ayat majmuk mempunyai ___ ayat tunggal atau lebih.","dua","satu","tiada"]
    ]},
    { t: "Peribahasa mudah", g: "kuiz", q: [
      ["'Bagai aur dengan tebing' bermaksud ...","saling tolong-menolong","selalu bergaduh","tinggal di tebing"],
      ["'Seperti katak di bawah tempurung' bermaksud ...","pengetahuan yang sempit","katak yang comel","suka bersembunyi"],
      ["'Air dicincang tidak akan putus' bermaksud ...","pergaduhan adik-beradik tidak lama","air tidak boleh dipotong","air sangat kuat"],
      ["'Berat sama dipikul, ringan sama dijinjing' bermaksud ...","bekerjasama susah dan senang","mengangkat barang","barang berat"],
      ["'Melentur buluh biarlah dari rebungnya' bermaksud ...","mendidik anak dari kecil","menanam buluh","memotong rebung"],
      ["'Sedikit-sedikit, lama-lama jadi bukit' bermaksud ...","berjimat lama-lama jadi banyak","bukit yang tinggi","malas bekerja"]
    ]}
  ],
  bi: [
    { t: "Past tense", g: "belon", q: [
      ["Yesterday I ___ football.","played","play","playing"],["She ___ to school yesterday.","went","goes","go"],["We ___ rice last night.","ate","eat","eating"],
      ["He ___ a book yesterday.","read","reads","reading"],["They ___ happy yesterday.","were","was","are"],["I ___ tired last night.","was","were","am"],
      ["Mother ___ a cake yesterday.","baked","bake","bakes"],["The cat ___ the milk.","drank","drink","drinking"]
    ]},
    { t: "Comparatives", g: "kuiz", q: [
      ["An elephant is ___ than a cat.","bigger","big","biggest"],["A giraffe is ___ than a dog.","taller","tall","tallest"],["A car is ___ than a bicycle.","faster","fast","fastest"],
      ["The sun is ___ than the moon.","hotter","hot","hottest"],["My bag is ___ than yours.","heavier","heavy","heaviest"],["Ali is the ___ boy in the class.","tallest","taller","tall"]
    ]},
    { t: "Jobs", g: "tangkap", q: [
      ["A ___ helps sick people.","doctor","farmer","pilot",{v:"👨‍⚕️"}],["A ___ flies a plane.","pilot","chef","teacher",{v:"✈️"}],["A ___ cooks food.","chef","nurse","police officer",{v:"👨‍🍳"}],
      ["A ___ teaches pupils.","teacher","farmer","driver",{v:"👨‍🏫"}],["A ___ grows vegetables.","farmer","doctor","pilot",{v:"👨‍🌾"}],["A ___ puts out fires.","firefighter","chef","teacher",{v:"🚒"}]
    ]},
    { t: "Prepositions of place", g: "kuiz", q: [
      ["The book is ___ the table. (top)","on","under","in"],["The cat is ___ the bed. (below)","under","on","in"],["The pencil is ___ the box. (inside)","in","on","under"],
      ["The ball is ___ the chair and the table.","between","under","on"],["The car is ___ the house. (front)","in front of","behind","under"],["The tree is ___ the school. (back)","behind","in front of","on"]
    ]}
  ],
  sn: [
    { t: "Rangka manusia", g: "kuiz", q: [
      ["Rangka melindungi organ ___ dalam badan.","lembut","keras","luar"],["Tengkorak melindungi ...","otak","jantung","perut"],["Tulang rusuk melindungi ...","jantung dan peparu","otak","kaki"],
      ["Rangka membantu kita untuk ...","bergerak","bernafas sahaja","melihat"],["Tulang belakang membolehkan kita ...","membongkok","melihat","mendengar"],["Untuk tulang yang kuat, kita perlu ...","susu dan bersenam","gula-gula","tidur lewat"]
    ]},
    { t: "Tumbuhan berbunga & tidak berbunga", g: "kebun", sort: "bunga" },
    { t: "Asid & alkali", g: "kuiz", q: [
      ["Rasa limau ialah ...","masam","manis","pahit"],["Bahan berasid rasanya ...","masam","licin","manis"],["Sabun ialah bahan ...","alkali","asid","neutral"],
      ["Air suling ialah bahan ...","neutral","asid","alkali"],["Kertas litmus biru bertukar merah dalam ...","asid","alkali","air suling"],["Kita tidak boleh merasa bahan kimia di makmal kerana ...","berbahaya","sedap","mahal"]
    ]},
    { t: "Sistem Suria", g: "belon", q: [
      ["Pusat Sistem Suria ialah ...","Matahari","Bumi","Bulan",{v:"☀️"}],["Planet yang kita diami ialah ...","Bumi","Marikh","Zuhal",{v:"🌍"}],["Planet paling dekat dengan Matahari ialah ...","Utarid","Bumi","Musytari"],
      ["Planet yang mempunyai gelang besar ialah ...","Zuhal","Bumi","Utarid",{v:"🪐"}],["Bulan beredar mengelilingi ...","Bumi","Marikh","Utarid",{v:"🌙"}],["Berapakah planet dalam Sistem Suria?","8","9","7"]
    ]}
  ],
  pi: [
    { t: "Sifat Allah", g: "kuiz", q: [
      ["Sifat Allah 'Wujud' bermaksud ...","ada","esa","kekal"],["Sifat Allah 'Qidam' bermaksud ...","sedia ada tanpa permulaan","kekal","berkuasa"],["Sifat Allah 'Baqa' bermaksud ...","kekal","ada","mendengar"],
      ["Sifat Allah 'Wahdaniyyah' bermaksud ...","Esa","melihat","hidup"],["Sifat Allah 'Sama'' bermaksud ...","mendengar","melihat","berkata-kata"],["Sifat Allah 'Basar' bermaksud ...","melihat","mendengar","mengetahui"],
      ["Berapakah sifat wajib bagi Allah?","20","10","99"],["Allah tidak menyerupai ...","makhluk","diri-Nya","sesiapa pun selain makhluk"]
    ]},
    { t: "Perkara membatalkan wuduk", g: "tangkap", q: [
      ["Yang manakah membatalkan wuduk?","keluar angin","minum air","membaca buku"],["Tidur nyenyak ___ wuduk.","membatalkan","tidak membatalkan","menambah"],
      ["Hilang akal seperti pengsan ___ wuduk.","membatalkan","tidak membatalkan","menguatkan"],["Selepas buang air kecil, wuduk ...","batal","tidak batal","bertambah"],
      ["Bersentuh kulit lelaki dan perempuan bukan mahram ___ wuduk (mazhab Syafie).","membatalkan","tidak membatalkan","menambah"],["Bercakap ___ wuduk.","tidak membatalkan","membatalkan","menguatkan"]
    ]},
    { t: "Sirah: zaman kanak-kanak Nabi SAW", g: "kuiz", q: [
      ["Nabi SAW dipelihara oleh ibu susuan di kampung Bani ...","Saad","Hasyim","Quraisy"],["Ibu Nabi SAW wafat ketika baginda berumur ...","6 tahun","10 tahun","1 tahun"],
      ["Selepas ibunya wafat, Nabi SAW dijaga oleh datuknya ...","Abdul Muttalib","Abu Talib","Abu Lahab"],["Semasa kecil, Nabi SAW pernah bekerja sebagai ...","pengembala kambing","nelayan","petani padi"],
      ["Nabi SAW digelar 'Al-Amin' yang bermaksud ...","yang dipercayai","yang kuat","yang kaya"],["Nabi SAW berniaga ke Syam bersama bapa saudaranya ...","Abu Talib","Abbas","Hamzah"]
    ]},
    { t: "Adab dengan guru", g: "belon", q: [
      ["Apabila guru bercakap, kita ...","mendengar","bermain","tidur"],["Kita memberi salam apabila ___ guru.","berjumpa","meninggalkan sekolah sahaja","marah"],
      ["Jika tidak faham, kita ___ dengan sopan.","bertanya","diam","menjerit"],["Kita mendoakan guru supaya ...","diberkati Allah","dimarahi","jatuh sakit"],
      ["Kerja rumah daripada guru mesti ...","disiapkan","dibuang","dilupakan"],["Guru mengajar kita ilmu, maka kita perlu ...","menghormati guru","mengejek guru","mengabaikan guru"]
    ]}
  ],
  mt: [{ t: "Nombor hingga 10 000", gen: "numN", max: 10000 }, { t: "Tambah & tolak 4 digit", gen: "addsubN", max: 9999 }, { t: "Darab 6, 7, 8, 9", gen: "mulT", tables: [6, 7, 8, 9] }, { t: "Bahagi dengan baki", gen: "divR", max: 9 }, { t: "Pecahan setara", gen: "fracEq" }, { t: "Wang hingga RM1000", gen: "moneyN", max: 1000 }, { t: "Masa: jam & minit", gen: "timeMin" }, { t: "Ukuran panjang (cm & m)", gen: "measure" }],
  jw: [{ t: "Baca perkataan Jawi", gen: "jawiRead" }, { t: "Tulis rumi ke Jawi", gen: "jawiWrite" }, { t: "Suku kata Jawi", gen: "jawiSyl" }, { t: "Surih huruf", g: "surih" }],
  ar: [{ t: "Makanan", gen: "arab", set: "makanan" }, { t: "Pakaian", gen: "arab", set: "pakaian" }, { t: "Tempat", gen: "arab", set: "tempat" }, { t: "Keluarga (ulang kaji)", gen: "arab", set: "keluarga" }]
};

var T4 = {
  bm: [
    { t: "Peribahasa", g: "kuiz", q: [
      ["'Bagai melepaskan anjing tersepit' bermaksud ...","menolong orang yang tidak mengenang budi","menolong anjing","anjing tersepit"],
      ["'Ada udang di sebalik batu' bermaksud ...","ada niat tersembunyi","udang di sungai","batu yang besar"],
      ["'Bulat air kerana pembetung, bulat manusia kerana muafakat' bermaksud ...","bersatu kerana berbincang","air yang bulat","manusia yang gemuk"],
      ["'Hati gajah sama dilapah, hati kuman sama dicecah' bermaksud ...","sama-sama berkongsi","makan hati gajah","kuman yang kecil"],
      ["'Malu bertanya sesat jalan' bermaksud ...","rugi jika tidak bertanya","malu berjalan","jalan yang sesat"],
      ["'Hujan emas di negeri orang, hujan batu di negeri sendiri, lebih baik di negeri sendiri' bermaksud ...","negeri sendiri lebih baik","emas lebih baik","negeri orang lebih baik"]
    ]},
    { t: "Kata adjektif bandingan", g: "tangkap", q: [
      ["Gajah ___ besar daripada kucing.","lebih","paling","sangat"],["Ali murid yang ___ tinggi dalam kelas.","paling","lebih","kurang"],["Adik ___ rajin seperti kakak.","sama","paling","lebih"],
      ["Kereta itu ___ laju daripada basikal.","lebih","paling","se-"],["Gunung Kinabalu ialah gunung yang ___ tinggi di Malaysia.","paling","lebih","kurang"],["Buku ini ___ mahal daripada buku itu.","kurang","paling","teramat"]
    ]},
    { t: "Kata majmuk", g: "belon", q: [
      ["Yang manakah kata majmuk?","kapal terbang","berlari","cantik"],["'Rumah sakit' bermaksud ...","hospital","rumah yang sakit","rumah lama"],["'Jalan raya' ialah kata ...","majmuk","ganda","kerja"],
      ["Ejaan betul ialah ...","kerjasama","kerja sama-sama","kerja-sama"],["Ejaan betul ialah ...","bumiputera","bumi putera-putera","bumi-putera"],["'Air mata' ialah kata ...","majmuk","ganda","adjektif"]
    ]},
    { t: "Ayat aktif & pasif", g: "kuiz", q: [
      ["'Ali menendang bola.' Ayat pasifnya ialah ...","Bola ditendang oleh Ali.","Ali ditendang bola.","Bola menendang Ali."],
      ["'Surat itu ditulis oleh Siti.' Ayat aktifnya ialah ...","Siti menulis surat itu.","Surat menulis Siti.","Siti ditulis surat itu."],
      ["Ayat pasif biasanya menggunakan imbuhan ...","di-","me-","ber-"],["'Ibu memasak nasi.' ialah ayat ...","aktif","pasif","tanya"],
      ["'Kucing itu diberi makan oleh adik.' ialah ayat ...","pasif","aktif","perintah"],["'Saya membaca buku.' Ayat pasifnya ialah ...","Buku saya baca.","Buku dibaca saya oleh.","Saya dibaca buku."]
    ]}
  ],
  bi: [
    { t: "Future (will)", g: "kuiz", q: [
      ["Tomorrow I ___ visit my grandmother.","will","was","did"],["Next week we ___ go to the zoo.","will","went","goes"],["It ___ rain tomorrow.","will","did","was"],
      ["She will ___ a cake tomorrow.","bake","baked","bakes"],["They will ___ football later.","play","played","plays"],["I will ___ you tomorrow.","help","helped","helps"]
    ]},
    { t: "Adjectives", g: "belon", q: [
      ["The opposite of 'hot' is ...","cold","warm","big"],["The opposite of 'happy' is ...","sad","glad","funny"],["The opposite of 'fast' is ...","slow","quick","loud"],
      ["The opposite of 'clean' is ...","dirty","neat","new"],["The opposite of 'old' is ...","new","small","long"],["The opposite of 'heavy' is ...","light","big","strong"]
    ]},
    { t: "Daily routines", g: "kuiz", q: [
      ["I ___ my teeth every morning.","brush","eat","sleep"],["I ___ breakfast at 7 o'clock.","have","brush","wash"],["I ___ to school by bus.","go","goes","going"],
      ["She ___ her homework every evening.","does","do","doing"],["We pray ___ times a day.","five","three","two"],["He ___ to bed at 10 o'clock.","goes","go","going"]
    ]},
    { t: "Countable & uncountable", g: "tangkap", q: [
      ["___ apples","many","much","a"],["___ water","much","many","an"],["___ rice","some","many","an"],["___ books","many","much","a"],["How ___ sugar do you need?","much","many","a"],["How ___ eggs are there?","many","much","an"]
    ]}
  ],
  sn: [
    { t: "Proses hidup manusia", g: "kuiz", q: [
      ["Kita bernafas menggunakan ...","peparu","perut","jantung"],["Kita menyedut gas ...","oksigen","karbon dioksida","nitrogen"],["Kita menghembus gas ...","karbon dioksida","oksigen","hidrogen"],
      ["Membuang bahan kumuh dipanggil ...","perkumuhan","pernafasan","pembiakan"],["Peluh dikeluarkan melalui ...","kulit","mata","telinga"],["Manusia membiak dengan cara ...","melahirkan anak","bertelur","membahagi diri"]
    ]},
    { t: "Haiwan melindungi diri", g: "kuiz", q: [
      ["Kura-kura melindungi diri dengan ...","cengkerang keras","bulu tebal","racun"],["Landak melindungi diri dengan ...","duri tajam","berenang","bertukar warna"],["Sesumpah melindungi diri dengan ...","menukar warna kulit","duri","cengkerang"],
      ["Sotong melindungi diri dengan ...","memancutkan dakwat","duri","bulu"],["Tenggiling melindungi diri dengan ...","menggulung badan","terbang","berenang"],["Beruang kutub hidup di tempat sejuk kerana ada ...","bulu tebal","sisik","sirip"]
    ]},
    { t: "Konduktor & penebat haba", g: "kebun", sort: "konduktor" },
    { t: "Ukuran isi padu", g: "tangkap", q: [
      ["Isi padu cecair diukur dalam ...","mililiter","sentimeter","kilogram"],["1 liter = ___ mililiter","1000","100","10"],["Alat untuk mengukur isi padu cecair ialah ...","silinder penyukat","pembaris","jam"],
      ["Sebotol air 1.5 liter = ___ ml","1500","150","15"],["Bekas manakah boleh isi paling banyak air?","baldi","cawan","sudu"],["Isi padu 3 cawan 250 ml ialah ___ ml","750","500","1000"]
    ]}
  ],
  pi: [
    { t: "Malaikat & tugasnya", g: "kuiz", q: [
      ["Malaikat yang menyampaikan wahyu ialah ...","Jibril","Mikail","Israfil"],["Malaikat yang mengagihkan rezeki dan menurunkan hujan ialah ...","Mikail","Jibril","Izrail"],
      ["Malaikat yang meniup sangkakala ialah ...","Israfil","Izrail","Munkar"],["Malaikat yang mencabut nyawa ialah ...","Izrail","Israfil","Ridwan"],
      ["Malaikat yang menyoal di dalam kubur ialah ...","Munkar dan Nakir","Raqib dan Atid","Malik dan Ridwan"],["Malaikat penjaga pintu syurga ialah ...","Ridwan","Malik","Mikail"],
      ["Malaikat penjaga pintu neraka ialah ...","Malik","Ridwan","Jibril"],["Malaikat dicipta daripada ...","cahaya","tanah","api"]
    ]},
    { t: "Solat sunat", g: "tangkap", q: [
      ["Solat sunat pada waktu pagi selepas matahari naik ialah solat ...","Dhuha","Tarawih","Witir"],["Solat sunat pada malam bulan Ramadan ialah solat ...","Tarawih","Dhuha","Hajat"],
      ["Solat sunat penutup solat malam ialah solat ...","Witir","Dhuha","Tahiyatul masjid"],["Solat sunat apabila masuk masjid ialah solat ...","Tahiyatul masjid","Dhuha","Witir"],
      ["Solat sunat sebelum atau selepas solat fardu dipanggil solat ...","rawatib","jenazah","hajat"],["Solat sunat dua hari raya ialah solat ...","Aidilfitri dan Aidiladha","Dhuha","Tarawih"]
    ]},
    { t: "Hijrah Nabi SAW", g: "kuiz", q: [
      ["Nabi SAW berhijrah dari Makkah ke ...","Madinah","Taif","Syam"],["Sahabat yang menemani Nabi SAW berhijrah ialah ...","Saidina Abu Bakar","Saidina Umar","Saidina Ali"],
      ["Nabi SAW dan Abu Bakar bersembunyi di Gua ...","Thur","Hira","Uhud"],["Sahabat yang tidur di katil Nabi SAW pada malam hijrah ialah ...","Saidina Ali","Saidina Uthman","Saidina Umar"],
      ["Masjid pertama dibina oleh Nabi SAW ialah Masjid ...","Quba","Nabawi","Haram"],["Kalendar Islam dimulakan dengan peristiwa ...","Hijrah","Israk Mikraj","Fathu Makkah"]
    ]},
    { t: "Zakat", g: "belon", q: [
      ["Zakat ialah Rukun Islam yang ke- ...","4","2","5"],["Zakat yang wajib pada bulan Ramadan ialah zakat ...","fitrah","harta","emas"],["Zakat fitrah dibayar sebelum solat ...","Aidilfitri","Jumaat","Tarawih"],
      ["Golongan yang menerima zakat dipanggil ...","asnaf","imam","jemaah"],["Bilangan golongan asnaf ialah ...","8","5","10"],["Zakat membersihkan ...","harta dan jiwa","rumah","pakaian"]
    ]}
  ],
  mt: [{ t: "Nombor hingga 100 000", gen: "numN", max: 100000 }, { t: "Tambah & tolak 5 digit", gen: "addsubN", max: 99999 }, { t: "Darab 2 digit × 1 digit", gen: "mul2x1" }, { t: "Bahagi panjang", gen: "divLong", max: 999 }, { t: "Perpuluhan", gen: "decimal" }, { t: "Peratus asas", gen: "percent" }, { t: "Masa 24 jam", gen: "time24" }],
  jw: [{ t: "Baca perkataan Jawi", gen: "jawiRead" }, { t: "Tulis rumi ke Jawi", gen: "jawiWrite" }, { t: "Surih huruf", g: "surih" }],
  ar: [{ t: "Pekerjaan", gen: "arab", set: "kerja" }, { t: "Kata kerja", gen: "arab", set: "fiil" }, { t: "Sifat", gen: "arab", set: "sifat" }, { t: "Hari (ulang kaji)", gen: "arab", set: "hari" }]
};

var T5 = {
  bm: [
    { t: "Simpulan bahasa lanjutan", g: "kuiz", q: [
      ["'Anak emas' bermaksud ...","anak yang paling disayangi","anak yang kaya","anak berwarna emas"],["'Kaki ayam' bermaksud ...","tidak memakai kasut","kaki ayam betul","berjalan laju"],
      ["'Tangan terbuka' bermaksud ...","menerima dengan senang hati","tangan luka","membuka pintu"],["'Kepala angin' bermaksud ...","perangai tidak menentu","sakit kepala","angin kuat"],
      ["'Batu api' bermaksud ...","suka menghasut","batu yang panas","pemetik api"],["'Muka tembok' bermaksud ...","tidak tahu malu","muka keras","dinding rumah"]
    ]},
    { t: "Sinonim & antonim", g: "belon", q: [
      ["Sinonim 'gembira' ialah ...","suka","sedih","marah"],["Antonim 'rajin' ialah ...","malas","tekun","cekap"],["Sinonim 'cantik' ialah ...","indah","hodoh","buruk"],
      ["Antonim 'kaya' ialah ...","miskin","mewah","senang"],["Sinonim 'pandai' ialah ...","bijak","bodoh","lalai"],["Antonim 'jujur' ialah ...","curang","ikhlas","amanah"]
    ]},
    { t: "Kata pemeri", g: "tangkap", q: [
      ["Ali ___ ketua kelas.","ialah","adalah","iaitu"],["Kereta itu ___ baharu.","adalah","ialah","iaitu"],["Ibu negara Malaysia ___ Kuala Lumpur.","ialah","adalah","dalah"],
      ["'Ialah' digunakan di hadapan ...","kata nama","kata adjektif","kata kerja"],["'Adalah' digunakan di hadapan ...","kata adjektif / frasa sendi","kata nama","kata seru"],["Rumah itu ___ di atas bukit.","adalah","ialah","iaitu"]
    ]},
    { t: "Penanda wacana", g: "kuiz", q: [
      ["Penanda wacana untuk mula karangan ialah ...","Pada mulanya","Akhirnya","Kesimpulannya"],["Penanda wacana untuk menamatkan karangan ialah ...","Kesimpulannya","Selain itu","Pertama"],
      ["'Selain itu' digunakan untuk ...","menambah isi","menamatkan cerita","memulakan cerita"],["'Oleh itu' menunjukkan ...","akibat","permulaan","soalan"],
      ["'Walau bagaimanapun' menunjukkan ...","pertentangan","tambahan","permulaan"],["'Seterusnya' digunakan untuk ...","menyambung isi","bertanya","menyeru"]
    ]}
  ],
  bi: [
    { t: "Present continuous", g: "kuiz", q: [
      ["Look! The birds ___ flying.","are","is","am"],["She ___ reading a book now.","is","are","am"],["I am ___ my homework.","doing","do","did"],
      ["They are ___ in the field.","playing","play","played"],["He is ___ lunch now.","eating","eat","ate"],["We ___ watching TV now.","are","is","am"]
    ]},
    { t: "Conjunctions", g: "tangkap", q: [
      ["I like apples ___ oranges.","and","but","because"],["She is tired ___ she worked hard.","because","but","or"],["Do you want tea ___ coffee?","or","and","because"],
      ["He is small ___ strong.","but","or","because"],["I stayed home ___ it was raining.","because","and","or"],["She studied hard, ___ she passed.","so","but","or"]
    ]},
    { t: "Synonyms", g: "belon", q: [
      ["'Big' means the same as ...","large","small","short"],["'Happy' means the same as ...","glad","sad","angry"],["'Begin' means the same as ...","start","end","stop"],
      ["'Quick' means the same as ...","fast","slow","late"],["'Smart' means the same as ...","clever","lazy","weak"],["'Little' means the same as ...","small","huge","tall"]
    ]},
    { t: "Question words", g: "kuiz", q: [
      ["___ is your name?","What","Where","When"],["___ do you live?","Where","Who","What"],["___ is your teacher?","Who","Where","How many"],
      ["___ is your birthday?","When","Who","Where"],["___ old are you?","How","What","Who"],["___ do you go to school? By bus.","How","Who","When"]
    ]}
  ],
  sn: [
    { t: "Vertebrata & invertebrata", g: "kebun", sort: "vertebrata" },
    { t: "Fasa Bulan", g: "kuiz", q: [
      ["Bulan bercahaya kerana memantulkan cahaya ...","Matahari","bintang","Bumi"],["Bulan penuh dipanggil ...","purnama","sabit","separa"],["Bulan kelihatan berubah bentuk dipanggil ...","fasa Bulan","gerhana","orbit"],
      ["Bulan mengambil masa kira-kira ___ untuk lengkap satu fasa.","29.5 hari","7 hari","365 hari"],["Kalendar Islam berdasarkan pergerakan ...","Bulan","Matahari","Bumi"],["Bulan kelihatan seperti 'C' kecil dipanggil bulan ...","sabit","purnama","gelap"]
    ]},
    { t: "Rantai makanan", g: "kuiz", q: [
      ["Tumbuhan ialah ___ dalam rantai makanan.","pengeluar","pengguna","pengurai"],["Haiwan yang makan tumbuhan sahaja dipanggil ...","herbivor","karnivor","omnivor"],
      ["Haiwan yang makan daging sahaja dipanggil ...","karnivor","herbivor","omnivor"],["Manusia ialah ...","omnivor","herbivor","karnivor"],
      ["Rumput → arnab → ...","musang","rumput","daun"],["Kulat dan bakteria ialah ...","pengurai","pengeluar","pemangsa"]
    ]},
    { t: "Litar elektrik", g: "tangkap", q: [
      ["Mentol menyala jika litar ...","lengkap","terputus","basah"],["Sumber tenaga elektrik dalam litar ringkas ialah ...","bateri","mentol","wayar"],["Alat untuk memutuskan litar ialah ...","suis","mentol","bateri"],
      ["Bahan yang mengalirkan elektrik ialah ...","konduktor","penebat","kayu"],["Getah ialah ___ elektrik.","penebat","konduktor","sumber"],["Kita tidak boleh menyentuh suis dengan tangan ...","basah","kering","bersih"]
    ]}
  ],
  pi: [
    { t: "Puasa sunat", g: "kuiz", q: [
      ["Puasa sunat pada hari Isnin dan ...","Khamis","Jumaat","Sabtu"],["Puasa sunat 6 hari dilakukan pada bulan ...","Syawal","Ramadan","Rejab"],
      ["Puasa sunat pada 9 Zulhijah dipanggil puasa ...","Arafah","Asyura","Syawal"],["Puasa Asyura pada 10 ...","Muharam","Syawal","Safar"],
      ["Puasa sunat pada 13, 14, 15 setiap bulan Hijrah dipanggil puasa hari ...","putih","hitam","Jumaat"],["Kita dilarang berpuasa pada hari ...","raya","Isnin","Khamis"]
    ]},
    { t: "Haji & umrah", g: "kuiz", q: [
      ["Haji ialah Rukun Islam yang ke- ...","5","4","3"],["Pakaian putih semasa haji dipanggil ...","ihram","jubah","kopiah"],["Mengelilingi Kaabah 7 kali dipanggil ...","tawaf","saie","wukuf"],
      ["Berjalan antara Bukit Safa dan Marwah dipanggil ...","saie","tawaf","melontar"],["Wukuf dilakukan di Padang ...","Arafah","Mina","Muzdalifah"],["Haji wajib bagi yang ...","mampu","kaya sahaja","tua sahaja"]
    ]},
    { t: "Fathu Makkah", g: "kuiz", q: [
      ["Fathu Makkah bermaksud ...","pembukaan kota Makkah","perang Badar","hijrah ke Madinah"],["Fathu Makkah berlaku pada tahun ___ Hijrah.","8","2","10"],
      ["Semasa Fathu Makkah, Nabi SAW ___ penduduk Makkah.","memaafkan","menghukum","menghalau"],["Berhala di sekeliling Kaabah telah ...","dimusnahkan","disimpan","dijual"],
      ["Sahabat yang melaungkan azan di atas Kaabah ialah ...","Bilal bin Rabah","Abu Bakar","Umar"],["Pengajaran Fathu Makkah ialah sifat ...","pemaaf","sombong","pendendam"]
    ]},
    { t: "Adab berjiran", g: "belon", q: [
      ["Jika jiran sakit, kita ...","menziarahinya","membiarkannya","mengejeknya"],["Kita ___ makanan dengan jiran.","berkongsi","menyorok","membuang"],
      ["Kita tidak membuat bising kerana ...","mengganggu jiran","jiran suka bising","dilarang bercakap"],["Kita memberi salam apabila ___ jiran.","bertemu","tidak suka","bergaduh"],
      ["Jiran ditimpa musibah, kita ...","membantu","ketawa","lari"],["Nabi SAW berpesan supaya kita ___ jiran.","memuliakan","menyakiti","mengabaikan"]
    ]}
  ],
  mt: [{ t: "Nombor hingga 1 000 000", gen: "numN", max: 1000000 }, { t: "Operasi bergabung", gen: "mixedOps" }, { t: "Pecahan: tambah & tolak", gen: "fracAdd" }, { t: "Perpuluhan: tambah & tolak", gen: "decimalAdd" }, { t: "Peratus", gen: "percent" }, { t: "Purata", gen: "average" }, { t: "Perimeter & luas", gen: "area" }],
  jw: [{ t: "Baca perkataan Jawi", gen: "jawiRead" }, { t: "Tulis rumi ke Jawi", gen: "jawiWrite" }, { t: "Surih huruf", g: "surih" }],
  ar: [{ t: "Alam sekitar", gen: "arab", set: "alam" }, { t: "Bulan Hijrah", gen: "arab", set: "bulan" }, { t: "Kata kerja (ulang kaji)", gen: "arab", set: "fiil" }, { t: "Makanan (ulang kaji)", gen: "arab", set: "makanan" }]
};

var T6 = {
  bm: [
    { t: "Peribahasa lanjutan", g: "kuiz", q: [
      ["'Harapkan pagar, pagar makan padi' bermaksud ...","orang yang dipercayai mengkhianati","pagar yang rosak","padi yang dimakan"],
      ["'Kerana pulut santan binasa, kerana mulut badan binasa' bermaksud ...","susah kerana kata-kata sendiri","santan yang basi","makan pulut"],
      ["'Biar mati anak, jangan mati adat' bermaksud ...","adat amat dipertahankan","anak lebih penting","adat tidak penting"],
      ["'Indah khabar dari rupa' bermaksud ...","berita lebih hebat daripada kenyataan","rupa yang indah","khabar gembira"],
      ["'Seperti aur dengan tebing' sama maksud dengan ...","bagai aur dengan tebing","seperti katak di bawah tempurung","harapkan pagar"],
      ["'Tak kenal maka tak cinta' bermaksud ...","perlu kenal untuk menyayangi","tidak mahu berkawan","cinta pandang pertama"]
    ]},
    { t: "Imbuhan apitan", g: "tangkap", q: [
      ["___ (adil) mesti ditegakkan.","Keadilan","Pengadilan","Berkeadilan"],["Kita perlu menjaga ___ (bersih).","kebersihan","pembersihan","dibersihkan"],
      ["___ (main) itu dibuat daripada kayu.","Permainan","Pemainan","Kemainan"],["Ali ___ (jalan) ke sekolah setiap hari.","berjalan","perjalanan","dijalankan"],
      ["Doktor ___ (periksa) pesakit itu.","memeriksa","pemeriksaan","diperiksakan"],["___ (sihat) amat penting.","Kesihatan","Penyihatan","Bersihatan"]
    ]},
    { t: "Ayat songsang", g: "kuiz", q: [
      ["Ayat songsang bagi 'Rumah itu besar.' ialah ...","Besar rumah itu.","Itu rumah besar.","Rumah besar itu."],["Ayat songsang bagi 'Adik sedang tidur.' ialah ...","Sedang tidur adik.","Tidur adik sedang.","Adik tidur sedang."],
      ["Dalam ayat songsang, ___ diletakkan di hadapan.","predikat","subjek","tanda baca"],["'Cantik sungguh bunga itu.' ialah ayat ...","songsang","biasa","tanya"],
      ["Ayat biasa bagi 'Pergi ke pasar ibu.' ialah ...","Ibu pergi ke pasar.","Pasar ibu pergi.","Ke pasar pergi ibu."],["Subjek dalam 'Ali bermain bola.' ialah ...","Ali","bermain","bola"]
    ]},
    { t: "Tanda baca lanjutan", g: "belon", q: [
      ["Tanda untuk memulakan senarai panjang ialah ...",":",";","!"],["Tanda untuk percakapan terus ialah ...","tanda petik","tanda seru","tanda soal"],
      ["Tanda sempang digunakan dalam ...","kata ganda","ayat tanya","nombor besar"],["\"Saya lapar,\" kata adik. Tanda koma diletakkan ...","sebelum tanda petik tutup","di awal ayat","selepas 'kata'"],
      ["Singkatan 'Encik' ditulis ...","En.","Enc.","E."],["Tanda kurung digunakan untuk ...","keterangan tambahan","menamatkan ayat","menyoal"]
    ]}
  ],
  bi: [
    { t: "Passive voice", g: "kuiz", q: [
      ["The cake ___ by my mother.","was baked","baked","bakes"],["The letter ___ by Ali yesterday.","was written","wrote","writes"],["English ___ in many countries.","is spoken","speaks","spoke"],
      ["The windows ___ every day.","are cleaned","clean","cleaned"],["The ball ___ by the boy.","was kicked","kicked","kicks"],["Rice ___ in Kedah.","is grown","grows","grew"]
    ]},
    { t: "Phrasal verbs", g: "tangkap", q: [
      ["Please ___ the light. (turn on)","switch on","give up","look after"],["Don't ___! Keep trying.","give up","wake up","pick up"],["I ___ at 6 every morning.","wake up","give up","look for"],
      ["Please ___ your little sister.","look after","give up","turn off"],["I am ___ my lost pen.","looking for","giving up","waking up"],["Please ___ the rubbish.","pick up","give up","look after"]
    ]},
    { t: "Superlatives", g: "belon", q: [
      ["The blue whale is the ___ animal.","biggest","bigger","big"],["Mount Kinabalu is the ___ mountain in Malaysia.","highest","higher","high"],["The cheetah is the ___ land animal.","fastest","faster","fast"],
      ["This is the ___ book of all.","best","better","good"],["That was the ___ day ever.","worst","worse","bad"],["She is the ___ girl in class.","tallest","taller","tall"]
    ]},
    { t: "Prepositions of time", g: "kuiz", q: [
      ["I was born ___ 2015.","in","on","at"],["School starts ___ 7.30 a.m.","at","in","on"],["We have Jumaat prayer ___ Friday.","on","in","at"],
      ["Hari Raya is ___ Syawal.","in","on","at"],["My birthday is ___ 5 May.","on","in","at"],["We sleep ___ night.","at","in","on"]
    ]}
  ],
  sn: [
    { t: "Mikroorganisma", g: "kuiz", q: [
      ["Mikroorganisma hanya boleh dilihat dengan ...","mikroskop","mata kasar","kanta mata"],["Yis digunakan untuk membuat ...","roti","garam","gula"],["Bakteria yang berguna membantu membuat ...","yogurt","plastik","besi"],
      ["Mikroorganisma yang menyebabkan penyakit dipanggil ...","kuman","yis","vitamin"],["Kulat yang tumbuh pada roti basi ialah ...","kulapuk","cendawan tiram","lumut"],["Untuk mengelak jangkitan kuman, kita perlu ...","mencuci tangan","berkongsi sudu","makan makanan basi"]
    ]},
    { t: "Pengawetan makanan", g: "kebun", sort: "awet" },
    { t: "Gerhana", g: "kuiz", q: [
      ["Gerhana Bulan berlaku apabila ___ berada di tengah.","Bumi","Bulan","Matahari"],["Gerhana Matahari berlaku apabila ___ berada di tengah.","Bulan","Bumi","Matahari"],
      ["Solat sunat ketika gerhana dipanggil solat ...","sunat gerhana","Dhuha","Tarawih"],["Kita tidak boleh melihat gerhana Matahari dengan ...","mata kasar","penapis khas","teleskop berpenapis"],
      ["Gerhana Bulan berlaku pada waktu ...","malam","tengah hari","pagi"],["Gerhana terjadi kerana ___ cahaya dihalang.","laluan","warna","bunyi"]
    ]},
    { t: "Interaksi antara haiwan", g: "tangkap", q: [
      ["Hubungan yang kedua-dua pihak mendapat faedah dipanggil ...","mutualisme","parasitisme","persaingan"],["Lebah dan bunga ialah contoh ...","mutualisme","parasitisme","pemangsaan"],
      ["Kutu pada kepala ialah contoh ...","parasitisme","mutualisme","komensalisme"],["Harimau memburu rusa ialah contoh ...","pemangsa dan mangsa","mutualisme","komensalisme"],
      ["Haiwan bersaing untuk mendapatkan ...","makanan dan tempat","bunyi","warna"],["Ikan remora dan ikan jerung ialah contoh ...","komensalisme","parasitisme","persaingan"]
    ]}
  ],
  pi: [
    { t: "Khulafa' al-Rasyidin", g: "kuiz", q: [
      ["Khalifah pertama ialah ...","Saidina Abu Bakar","Saidina Umar","Saidina Ali"],["Khalifah kedua ialah ...","Saidina Umar","Saidina Uthman","Saidina Ali"],
      ["Khalifah ketiga ialah ...","Saidina Uthman","Saidina Ali","Saidina Abu Bakar"],["Khalifah keempat ialah ...","Saidina Ali","Saidina Umar","Saidina Uthman"],
      ["Saidina Abu Bakar digelar ...","As-Siddiq","Al-Faruq","Zun Nurain"],["Saidina Umar digelar ...","Al-Faruq","As-Siddiq","Asadullah"],
      ["Al-Quran dibukukan dalam satu mushaf pada zaman ...","Saidina Uthman","Saidina Ali","Saidina Umar"],["Saidina Uthman digelar Zun Nurain kerana berkahwin dengan ___ puteri Nabi SAW.","dua","tiga","satu"]
    ]},
    { t: "Wafat Nabi SAW", g: "kuiz", q: [
      ["Nabi SAW wafat di kota ...","Madinah","Makkah","Taif"],["Nabi SAW wafat ketika berumur ___ tahun.","63","40","53"],
      ["Haji terakhir Nabi SAW dipanggil Haji ...","Wada'","Akbar","Asghar"],["Nabi SAW dimakamkan di Masjid ...","Nabawi","Quba","Haram"],
      ["Selepas Nabi SAW wafat, umat Islam berpegang kepada ...","Al-Quran dan Sunnah","adat sahaja","pendapat sendiri"],["Sahabat yang menenangkan umat ketika Nabi SAW wafat ialah ...","Saidina Abu Bakar","Saidina Umar","Saidina Ali"]
    ]},
    { t: "Amanah & jujur", g: "belon", q: [
      ["Menjaga barang yang diberi kepercayaan dipanggil ...","amanah","khianat","bakhil"],["Lawan sifat amanah ialah ...","khianat","jujur","ikhlas"],
      ["Jika menjumpai dompet, kita ...","pulangkan kepada pemilik","ambil wangnya","buang"],["Bercakap benar dipanggil ...","jujur","bohong","sombong"],
      ["Tanda orang munafik ialah apabila berjanji dia ...","mungkir","tepati","lupakan"],["Orang yang amanah akan ...","dipercayai","dibenci","dijauhi"]
    ]},
    { t: "Akidah: Qada' & Qadar", g: "kuiz", q: [
      ["Beriman kepada qada' dan qadar ialah Rukun Iman ke- ...","6","5","4"],["Qada' dan qadar bermaksud ketentuan ...","Allah","manusia","malaikat"],
      ["Apabila ditimpa musibah, kita perlu ...","bersabar","marah","putus asa"],["Kita mesti ___ dan bertawakal kepada Allah.","berusaha","berehat","berdiam"],
      ["Apabila mendapat nikmat, kita ...","bersyukur","sombong","lupa diri"],["Ucapan ketika ditimpa musibah ialah ...","Inna lillahi wa inna ilaihi raji'un","Alhamdulillah","Subhanallah"]
    ]}
  ],
  mt: [{ t: "Nombor bulat & bundar", gen: "rounding" }, { t: "Operasi bergabung", gen: "mixedOps" }, { t: "Pecahan bercampur", gen: "fracAdd" }, { t: "Peratus kenaikan", gen: "percentUp" }, { t: "Purata", gen: "average" }, { t: "Perimeter & luas", gen: "area" }, { t: "Isi padu kubus & kuboid", gen: "volume" }],
  jw: [{ t: "Baca perkataan Jawi", gen: "jawiRead" }, { t: "Tulis rumi ke Jawi", gen: "jawiWrite" }, { t: "Surih huruf", g: "surih" }],
  ar: [{ t: "Ulang kaji besar", gen: "arab", set: "campur" }, { t: "Tempat (ulang kaji)", gen: "arab", set: "tempat" }, { t: "Pekerjaan (ulang kaji)", gen: "arab", set: "kerja" }, { t: "Sifat (ulang kaji)", gen: "arab", set: "sifat" }]
};

SORTS.bunga = { bins: ["Berbunga","Tidak berbunga"], items: [["🌺","bunga raya",0],["🥭","pokok mangga",0],["🌾","padi",0],["🌻","bunga matahari",0],["🌿","paku pakis",1],["🍄","cendawan",1],["🌱","lumut",1],["🌲","pokok pain",1]] };
SORTS.konduktor = { bins: ["Konduktor haba","Penebat haba"], items: [["🥄","sudu besi",0],["🍳","kuali besi",0],["🔩","paku besi",0],["🔑","kunci besi",0],["🥢","penyepit kayu",1],["🧤","sarung tangan kain",1],["🧊","polistirena",1],["🧸","kain kapas",1]] };
SORTS.vertebrata = { bins: ["Vertebrata (bertulang belakang)","Invertebrata"], items: [["🐟","ikan",0],["🐸","katak",0],["🐍","ular",0],["🐦","burung",0],["🐒","monyet",0],["🐛","ulat",1],["🦋","rama-rama",1],["🐌","siput",1],["🦀","ketam",1],["🐙","sotong kurita",1]] };
SORTS.awet = { bins: ["Cara mengawet betul","Bukan cara mengawet"], items: [["🧂","menggarami ikan",0],["❄️","menyejukbekukan",0],["🥫","mengetin",0],["☀️","mengeringkan",0],["🍯","menjeruk dengan gula",0],["🌧️","membiar dalam hujan",1],["🗑️","membuang",1],["🌡️","membiar di tempat panas",1]] };

/* Penjana matematik Tahun 3–6 */
(function () {
  var r = GEN.rnd, pick = GEN.pick;
  function Q(text, ans, wrong, ex) { var o = { text: text, answer: String(ans), wrong: wrong.map(String) }; for (var k in (ex || {})) o[k] = ex[k]; return o; }
  function uniq(ans, list) { var out = []; list.forEach(function (x) { x = String(x); if (x !== String(ans) && out.indexOf(x) < 0) out.push(x); }); return out.slice(0, 2); }
  function many(n, f) { var out = [], seen = {}, t = 0; while (out.length < n && t < 300) { t++; var q = f(out.length); q.wrong = q.wrong.filter(function (w, j, a) { return w !== q.answer && a.indexOf(w) === j; }); if (q.wrong.length < 2 || seen[q.text + q.answer]) continue; seen[q.text] = 1; out.push(q); } return out; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  GEN.extra({
    numN: function (tp) { var M = tp.max; return { g: "kuiz", q: many(10, function (i) {
      var n = r(Math.floor(M / 10), M - 1), s = String(n), k = i % 3;
      if (k === 0) { var p = r(0, s.length - 1), d = +s[p]; if (!d) return Q("Nombor selepas " + fmt(n) + " ialah ...", fmt(n + 1), uniq(fmt(n + 1), [fmt(n - 1), fmt(n + 10)])); var v = d * Math.pow(10, s.length - 1 - p); return Q("Nilai digit " + d + " dalam " + fmt(n) + " ialah ...", fmt(v), uniq(fmt(v), [fmt(v * 10), fmt(Math.max(1, v / 10)), d])); }
      if (k === 1) return Q("Nombor selepas " + fmt(n) + " ialah ...", fmt(n + 1), uniq(fmt(n + 1), [fmt(n - 1), fmt(n + 10)]));
      var m = n + r(1, 999); return Q("Yang manakah paling besar?", fmt(m), uniq(fmt(m), [fmt(n), fmt(Math.max(1, n - r(1, 999)))])); }) }; },
    addsubN: function (tp) { var M = tp.max; return { g: "tangkap", q: many(10, function (i) { var a = r(Math.floor(M / 10), Math.floor(M / 2)), b = r(Math.floor(M / 20), Math.floor(M / 2));
      return i % 2 ? Q(fmt(a + b) + " − " + fmt(b) + " = ?", fmt(a), uniq(fmt(a), [fmt(a + 10), fmt(a - 100), fmt(a + 1)])) : Q(fmt(a) + " + " + fmt(b) + " = ?", fmt(a + b), uniq(fmt(a + b), [fmt(a + b + 10), fmt(a + b - 100), fmt(a + b + 1)])); }) }; },
    mulT: function (tp) { return { g: "tangkap", q: many(10, function () { var t = pick(tp.tables), k = r(2, 12); return Q(t + " × " + k + " = ?", t * k, uniq(t * k, [t * k + t, t * k - t, t * k + 1])); }) }; },
    divR: function () { return { g: "kuiz", q: many(10, function () { var d = r(2, 9), q = r(2, 12), m = r(1, d - 1), n = d * q + m; return Q(n + " ÷ " + d + " = ? baki ?", q + " baki " + m, uniq(q + " baki " + m, [q + " baki " + (m + 1 < d ? m + 1 : m - 1), (q + 1) + " baki " + m, (q - 1) + " baki " + m])); }) }; },
    fracEq: function () { return { g: "kuiz", q: many(10, function () { var d = pick([2, 3, 4, 5]), n = r(1, d - 1), k = pick([2, 3, 4]); return Q(n + "/" + d + " = ?/" + d * k, n * k, uniq(n * k, [n * k + 1, n + k, n * k - 1])); }) }; },
    moneyN: function (tp) { return { g: "kuiz", q: many(10, function (i) { var a = r(10, Math.floor(tp.max / 2)), b = r(10, Math.floor(tp.max / 2));
      return i % 2 ? Q("RM" + (a + b) + " − RM" + b + " = ?", "RM" + a, uniq("RM" + a, ["RM" + (a + 10), "RM" + (a - 1), "RM" + (a + 100)])) : Q("RM" + a + " + RM" + b + " = ?", "RM" + (a + b), uniq("RM" + (a + b), ["RM" + (a + b + 10), "RM" + (a + b - 1), "RM" + (a + b + 100)])); }) }; },
    timeMin: function () { return { g: "kuiz", q: many(10, function (i) {
      if (i % 2) { var j = r(1, 5); return Q(j + " jam = ? minit", j * 60, uniq(j * 60, [j * 100, j * 60 + 10, j * 30])); }
      var h = r(1, 12), m = pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]); return Q("Pukul berapakah sekarang?", "pukul " + h + ":" + (m < 10 ? "0" : "") + m, uniq("x", ["pukul " + (h % 12 + 1) + ":" + (m < 10 ? "0" : "") + m, "pukul " + h + ":" + (60 - m < 10 ? "0" : "") + (60 - m)]), { v: "clock:" + h + ":" + m }); }) }; },
    measure: function () { return { g: "tangkap", q: many(10, function (i) { var m = r(1, 9); if (i % 2) { var c = r(1, 9) * 100 + r(1, 99); return Q(c + " cm = ? m ? cm", Math.floor(c / 100) + " m " + c % 100 + " cm", uniq("x", [c % 100 + " m " + Math.floor(c / 100) + " cm", (Math.floor(c / 100) + 1) + " m " + c % 100 + " cm"])); }
      return Q(m + " m = ? cm", m * 100, uniq(m * 100, [m * 10, m * 1000, m * 100 + 10])); }) }; },
    mul2x1: function () { return { g: "tangkap", q: many(10, function () { var a = r(12, 99), b = r(2, 9); return Q(a + " × " + b + " = ?", a * b, uniq(a * b, [a * b + b, a * b - 10, a * b + 1])); }) }; },
    divLong: function () { return { g: "kuiz", q: many(10, function () { var d = r(2, 9), q = r(11, 111); return Q(d * q + " ÷ " + d + " = ?", q, uniq(q, [q + 1, q - 1, q + 10])); }) }; },
    decimal: function () { return { g: "kuiz", q: many(10, function (i) { var n = r(1, 99); if (i % 2) return Q(n + "/100 dalam perpuluhan ialah ...", (n / 100).toFixed(2), uniq((n / 100).toFixed(2), [(n / 10).toFixed(1), n + ".0", (n / 1000).toFixed(3)]));
      var t = r(1, 9); return Q(t + "/10 dalam perpuluhan ialah ...", "0." + t, uniq("0." + t, ["0.0" + t, t + ".0", "1." + t])); }) }; },
    decimalAdd: function () { return { g: "tangkap", q: many(10, function (i) { var a = r(11, 99) / 10, b = r(11, 99) / 10; var s = (a + b).toFixed(1), d = Math.abs(a - b).toFixed(1);
      return i % 2 ? Q(Math.max(a, b).toFixed(1) + " − " + Math.min(a, b).toFixed(1) + " = ?", d, uniq(d, [(+d + 1).toFixed(1), (+d + .1).toFixed(1), (+d - .1).toFixed(1)])) : Q(a.toFixed(1) + " + " + b.toFixed(1) + " = ?", s, uniq(s, [(+s + 1).toFixed(1), (+s - .1).toFixed(1), (+s + .1).toFixed(1)])); }) }; },
    percent: function () { return { g: "kuiz", q: many(10, function (i) { var p = pick([10, 20, 25, 50, 75]), n = pick([20, 40, 60, 80, 100, 200, 400]);
      if (i % 2) return Q(p + "/100 = ?%", p, uniq(p, [p / 10, p * 10, 100 - p])); return Q(p + "% daripada " + n + " ialah ...", n * p / 100, uniq(n * p / 100, [n * p / 10, n - n * p / 100, n * p / 100 + 5])); }) }; },
    percentUp: function () { return { g: "kuiz", q: many(10, function () { var n = pick([100, 200, 400, 500, 800]), p = pick([10, 20, 25, 50]); var v = n + n * p / 100;
      return Q("Harga RM" + n + " naik " + p + "%. Harga baharu ialah ...", "RM" + v, uniq("RM" + v, ["RM" + (n + p), "RM" + (n - n * p / 100), "RM" + (v + 10)])); }) }; },
    time24: function () { return { g: "kuiz", q: many(10, function () { var h = r(1, 11), pm = Math.random() < .5, m = pick([0, 15, 30, 45]); var H = pm ? h + 12 : h, mm = (m < 10 ? "0" : "") + m;
      var ans = (H < 10 ? "0" : "") + H + mm; return Q(h + ":" + mm + " " + (pm ? "petang" : "pagi") + " dalam sistem 24 jam ialah ...", "jam " + ans, uniq("x", ["jam " + (pm ? (h < 10 ? "0" : "") + h + mm : (h + 12) + mm), "jam " + ((H + 1) % 24 < 10 ? "0" : "") + (H + 1) % 24 + mm])); }) }; },
    mixedOps: function () { return { g: "kuiz", q: many(10, function (i) { var a = r(10, 99), b = r(2, 9), c = r(1, 20);
      return i % 2 ? Q(a + " + " + b + " × " + c + " = ?", a + b * c, uniq(a + b * c, [(a + b) * c, a + b + c, a * b + c])) : Q("(" + a + " − " + c + ") × " + b + " = ?", (a - c) * b, uniq((a - c) * b, [a - c * b, (a - c) * b + b, (a + c) * b])); }) }; },
    fracAdd: function () { return { g: "kuiz", q: many(10, function () { var d = pick([4, 5, 6, 8, 10]), a = r(1, d - 2), b = r(1, d - 1 - a), s = a + b, g = gcd(s, d);
      return Q(a + "/" + d + " + " + b + "/" + d + " = ?", (s / g) + "/" + (d / g), uniq("x", [s + "/" + (2 * d), (a + b + 1) + "/" + d, a * b + "/" + d].concat(g > 1 ? [] : []))); }) }; },
    average: function () { return { g: "kuiz", q: many(10, function () { var n = pick([3, 4, 5]), avg = r(5, 50), xs = []; for (var k = 0; k < n - 1; k++) xs.push(avg + r(-5, 5)); xs.push(avg * n - xs.reduce(function (a, b) { return a + b; }, 0));
      if (xs[n - 1] <= 0) return Q("x", 1, []); return Q("Purata bagi " + xs.join(", ") + " ialah ...", avg, uniq(avg, [avg + 1, avg * n, avg - 2])); }) }; },
    area: function () { return { g: "kuiz", q: many(10, function (i) { var p = r(2, 15), l = r(2, 15);
      return i % 2 ? Q("Segi empat tepat " + p + " cm × " + l + " cm. Perimeternya ialah ...", 2 * (p + l) + " cm", uniq(2 * (p + l) + " cm", [p * l + " cm", (p + l) + " cm", 2 * (p + l) + 2 + " cm"])) : Q("Segi empat tepat " + p + " cm × " + l + " cm. Luasnya ialah ...", p * l + " cm²", uniq(p * l + " cm²", [2 * (p + l) + " cm²", (p + l) + " cm²", p * l + 1 + " cm²"])); }) }; },
    volume: function () { return { g: "kuiz", q: many(10, function (i) { var a = r(2, 9), b = r(2, 9), c = r(2, 9);
      return i % 2 ? Q("Kubus bersisi " + a + " cm. Isi padunya ialah ...", a * a * a + " cm³", uniq(a * a * a + " cm³", [a * a + " cm³", 3 * a + " cm³", a * a * a + a + " cm³"])) : Q("Kuboid " + a + " cm × " + b + " cm × " + c + " cm. Isi padunya ialah ...", a * b * c + " cm³", uniq(a * b * c + " cm³", [a + b + c + " cm³", a * b + c + " cm³", a * b * c + 1 + " cm³"])); }) }; },
    rounding: function () { return { g: "kuiz", q: many(10, function (i) { var n = r(10000, 999999), to = pick([10, 100, 1000]), v = Math.round(n / to) * to;
      return Q("Bundarkan " + fmt(n) + " kepada " + (to === 10 ? "puluh" : to === 100 ? "ratus" : "ribu") + " terdekat.", fmt(v), uniq(fmt(v), [fmt(v + to), fmt(v - to), fmt(Math.floor(n / to) * to === v ? v + to : Math.floor(n / to) * to)])); }) }; }
  });
})();
