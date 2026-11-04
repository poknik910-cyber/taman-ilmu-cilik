/* Penjana soalan & kad belajar — tiada DOM, boleh dijalankan dalam Node untuk rakaman suara. */
var GEN = (function () {
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wrongNums(ans, n, lo, hi, spread) {
    var out = [], tries = 0;
    while (out.length < n && tries < 200) { tries++; var x = ans + rnd(-spread, spread); if (x !== ans && x >= lo && x <= hi && out.indexOf(x) < 0) out.push(x); }
    for (var k = lo; out.length < n && k <= hi; k++) if (k !== ans && out.indexOf(k) < 0) out.push(k);
    return out.map(String);
  }
  function others(list, idx, n, f) {
    var pool = list.map(f).filter(function (x, i) { return i !== idx && x !== f(list[idx]); });
    pool = pool.filter(function (x, i) { return pool.indexOf(x) === i; });
    return shuffle(pool).slice(0, n);
  }
  function Q(text, ans, wrong, extra) { var o = { text: text, answer: String(ans), wrong: wrong.map(String) }; for (var k in (extra || {})) o[k] = extra[k]; return o; }
  function many(n, f) { var out = [], seen = {}, tries = 0; while (out.length < n && tries < n * 30) { tries++; var q = f(out.length); var k = q.text + "|" + (q.v || "") + "|" + q.answer; if (!seen[k]) { seen[k] = 1; out.push(q); } } return out; }

  var FRUIT = ["🍎","🍌","🍊","⭐","🎈","🐟","🌸","🐥","🍓","⚽"];
  var NUMW_MS = ["kosong","satu","dua","tiga","empat","lima","enam","tujuh","lapan","sembilan","sepuluh"];
  var NUMW_EN = ["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
  var PHON = [["apple","🍎"],["ball","⚽"],["cat","🐱"],["dog","🐶"],["egg","🥚"],["fish","🐟"],["goat","🐐"],["hat","🎩"],["ink","🖋️"],["jam","🍯"],["key","🔑"],["lion","🦁"],["moon","🌙"],["nose","👃"],["orange","🍊"],["pen","🖊️"],["queen","👸"],["rabbit","🐰"],["sun","☀️"],["tree","🌳"],["umbrella","☂️"],["van","🚐"],["watch","⌚"],["box","📦"],["yacht","⛵"],["zebra","🦓"]];
  var ABJ = [["a","ayam","🐔"],["b","bola","⚽"],["c","cawan","☕"],["d","daun","🍃"],["e","epal","🍎"],["f","fail","📁"],["g","gajah","🐘"],["h","harimau","🐯"],["i","ikan","🐟"],["j","jam","⏰"],["k","kucing","🐱"],["l","lampu","💡"],["m","matahari","☀️"],["n","nanas","🍍"],["o","oren","🍊"],["p","pisang","🍌"],["r","rumah","🏠"],["s","sudu","🥄"],["t","topi","🧢"],["u","ular","🐍"],["v","van","🚐"],["w","wau","🪁"],["y","yoyo","🪀"],["z","zirafah","🦒"]];
  var SHAPES = [["shape:bulatan","bulatan"],["shape:segitiga","segi tiga"],["shape:segiempatsama","segi empat sama"],["shape:segiempattepat","segi empat tepat"],["shape:kon","kon"],["⚽","sfera"],["🎲","kubus"],["🥫","silinder"]];

  var G = {
    abjad: function () {
      var L = ABJ.filter(function (x) { return x[2] !== "🪁" && x[2] !== "🪀"; });
      return { g: "belon", learn: L.map(function (x) { return [x[0].toUpperCase() + " " + x[0], x[1], x[2], "ms"]; }),
        q: many(10, function (i) { var k = rnd(0, L.length - 1), x = L[k];
          return i % 2 ? Q("'" + x[1] + "' bermula dengan huruf ...", x[0], others(L, k, 2, function (y) { return y[0]; }), { v: x[2] })
                       : Q("Huruf apakah ini?", x[0], others(L, k, 2, function (y) { return y[0]; }), { v: "txt:" + x[0].toUpperCase() + x[0] }); }) };
    },
    phonics: function () {
      return { g: "belon", lang: "en", learn: PHON.map(function (x) { return [x[0][0].toUpperCase() + " " + x[0][0], x[0], x[1], "en"]; }),
        q: many(10, function () { var k = rnd(0, PHON.length - 1), x = PHON[k];
          return Q(x[0] + " starts with ...", x[0][0], others(PHON, k, 2, function (y) { return y[0][0]; }), { v: x[1] }); }) };
    },
    ennum: function () {
      var L = []; for (var n = 1; n <= 10; n++) L.push([String(n), NUMW_EN[n], new Array(n + 1).join("⭐"), "en"]);
      return { g: "tangkap", lang: "en", learn: L,
        q: many(10, function (i) { var n = rnd(1, 10);
          return i % 2 ? Q("How many stars?", NUMW_EN[n], wrongNums(n, 2, 1, 10, 3).map(function (x) { return NUMW_EN[+x]; }), { v: new Array(n + 1).join("⭐") })
                       : Q("Which number is '" + NUMW_EN[n] + "'?", n, wrongNums(n, 2, 1, 10, 3)); }) };
    },
    count10: function () {
      var L = []; for (var n = 1; n <= 10; n++) L.push([String(n), NUMW_MS[n], new Array(n + 1).join("🍎"), "ms"]);
      return { g: "tangkap", learn: L, q: many(10, function () { var n = rnd(1, 10), e = pick(FRUIT);
        return Q("Berapakah bilangannya?", n, wrongNums(n, 2, 1, 10, 3), { v: new Array(n + 1).join(e) }); }) };
    },
    more10: function () {
      return { g: "kuiz", q: many(10, function (i) { var a = rnd(1, 9), b = rnd(1, 9); while (b === a) b = rnd(1, 9); var e = pick(FRUIT);
        var more = i % 2 === 0; var ans = (more ? a > b : a < b) ? "Kumpulan A" : "Kumpulan B";
        return Q("Kumpulan mana yang " + (more ? "lebih banyak" : "lebih sedikit") + "?", ans, [ans === "Kumpulan A" ? "Kumpulan B" : "Kumpulan A"], { v: "grp:" + new Array(a + 1).join(e) + "|" + new Array(b + 1).join(e) }); }) };
    },
    add10: function () {
      return { g: "tangkap", q: many(10, function () { var a = rnd(1, 6), b = rnd(1, 10 - a), e = pick(FRUIT);
        return Q(a + " + " + b + " = ?", a + b, wrongNums(a + b, 2, 0, 12, 3), { v: new Array(a + 1).join(e) + " ➕ " + new Array(b + 1).join(e) }); }) };
    },
    sub10: function () {
      return { g: "tangkap", q: many(10, function () { var a = rnd(3, 10), b = rnd(1, a - 1), e = pick(FRUIT);
        return Q(a + " − " + b + " = ?", a - b, wrongNums(a - b, 2, 0, 10, 3), { v: new Array(a + 1).join(e) + " ➖ " + new Array(b + 1).join(e) }); }) };
    },
    shapes: function () {
      return { g: "belon", learn: SHAPES.map(function (s) { return [s[0], s[1], "", "ms"]; }),
        q: many(8, function () { var k = rnd(0, SHAPES.length - 1), s = SHAPES[k];
          return Q("Apakah nama bentuk ini?", s[1], others(SHAPES, k, 2, function (y) { return y[1]; }), { v: s[0] }); }) };
    },
    num1000: function () {
      return { g: "kuiz", q: many(10, function (i) {
        var n = rnd(101, 999), d = String(n), t = i % 4;
        if (t === 0) { var p = rnd(0, 2), dig = +d[p], val = dig * [100, 10, 1][p]; if (dig === 0) return Q("Nombor selepas " + n + " ialah ...", n + 1, [n - 1, n + 10]); return Q("Nilai digit " + dig + " dalam " + n + " ialah ...", val, [dig, dig * [10, 100, 10][p]].filter(function (x) { return x !== val; }).slice(0, 2)); }
        if (t === 1) return Q("Nombor selepas " + n + " ialah ...", n + 1, [n - 1, n + 10]);
        if (t === 2) { var m = n + rnd(1, 50); return Q("Yang manakah lebih besar?", m, [n, n - rnd(1, 50)]); }
        var h = Math.floor(n / 100), te = Math.floor(n / 10) % 10, s = n % 10;
        var w = [h * 100 + s * 10 + te, te * 100 + h * 10 + s, n + 10, n - 1].filter(function (x, j, a) { return x !== n && x > 0 && a.indexOf(x) === j; }).slice(0, 2);
        return Q(h + " ratus " + te + " puluh " + s + " sa ialah ...", n, w);
      }) };
    },
    add100r: function () {
      return { g: "tangkap", q: many(10, function () { var a = rnd(15, 69), b = rnd(12, 99 - a); if ((a % 10) + (b % 10) < 10) b = Math.min(99 - a, b + (10 - (a % 10) - (b % 10)) + rnd(0, 2));
        return Q(a + " + " + b + " = ?", a + b, [a + b - 10, a + b + 1]); }) };
    },
    sub100r: function () {
      return { g: "tangkap", q: many(10, function () { var a = rnd(30, 99), b = rnd(11, a - 5); if ((a % 10) >= (b % 10)) b = Math.min(a - 1, b + (a % 10) - (b % 10) + 1);
        return Q(a + " − " + b + " = ?", a - b, [a - b + 10, a - b - 1]); }) };
    },
    mul: function () {
      var learn = []; [2, 5, 10].forEach(function (t) { for (var k = 1; k <= 10; k++) learn.push([t + " × " + k, "= " + t * k, "", "ms"]); });
      return { g: "tangkap", learn: learn, q: many(10, function () { var t = pick([2, 3, 4, 5, 10]), k = rnd(1, 10);
        return Q(t + " × " + k + " = ?", t * k, wrongNums(t * k, 2, 1, 100, t + 1)); }) };
    },
    div: function () {
      return { g: "kuiz", q: many(10, function (i) { var d = pick([2, 3, 4, 5]), k = rnd(1, 6), n = d * k, e = pick(FRUIT);
        return i % 2 ? Q(n + " ÷ " + d + " = ?", k, wrongNums(k, 2, 1, 12, 2))
                     : Q(n + " biji " + (e === "🍎" ? "epal" : "gula-gula") + " dikongsi sama rata oleh " + d + " orang. Setiap orang dapat ...", k, wrongNums(k, 2, 1, 12, 2), { v: new Array(n + 1).join(e === "🍎" ? "🍎" : "🍬") }); }) };
    },
    money2: function () {
      return { g: "kuiz", q: many(10, function (i) {
        if (i % 2) { var p = rnd(2, 19) * 50, g = Math.ceil(p / 1000) * 1000; if (g === p) g += 1000; var c = g - p;
          return Q("Harga buku RM" + (p / 100).toFixed(2) + ". Bayar RM" + g / 100 + ". Baki ialah ...", "RM" + (c / 100).toFixed(2), ["RM" + ((c + 50) / 100).toFixed(2), "RM" + ((c + 100) / 100).toFixed(2)]); }
        var a = rnd(1, 40), b = rnd(1, 40); return Q("RM" + a + " + RM" + b + " = ?", "RM" + (a + b), ["RM" + (a + b + 1), "RM" + (a + b - 10)]); }) };
    },
    time2: function () {
      return { g: "kuiz", q: many(10, function () { var h = rnd(1, 12), half = Math.random() < .5;
        var ans = half ? "pukul " + h + " setengah" : "pukul " + h, w1 = half ? "pukul " + h : "pukul " + h + " setengah", h2 = h % 12 + 1;
        return Q("Pukul berapakah sekarang?", ans, [w1, "pukul " + h2 + (half ? " setengah" : "")], { v: "clock:" + h + ":" + (half ? 30 : 0) }); }) };
    },
    jawiL: function (tp) {
      var L = JAWI.slice(tp.from, tp.to);
      return { g: "belon", learn: L.map(function (x) { return [x[0], x[1], "", "ms", true]; }),
        q: many(10, function (i) { var k = rnd(0, L.length - 1), x = L[k];
          return i % 2 ? Q("Apakah nama huruf ini?", x[1], others(L, k, 2, function (y) { return y[1]; }), { v: "ar:" + x[0] })
                       : Q("Yang manakah huruf '" + x[1] + "'?", x[0], others(L, k, 2, function (y) { return y[0]; }), { ar: true }); }) };
    },
    jawiSyl: function () {
      var C = [["ب","b"],["ت","t"],["ج","j"],["چ","c"],["د","d"],["ر","r"],["س","s"],["ک","k"],["ݢ","g"],["ل","l"],["م","m"],["ن","n"],["ڤ","p"]];
      var V = [["ا","a"],["ي","i"],["و","u"]];
      var L = []; C.forEach(function (c) { V.forEach(function (v) { L.push([c[0] + v[0], c[1] + v[1]]); }); });
      return { g: "belon", learn: L.slice(0, 18).map(function (x) { return [x[0], x[1], "", "ms", true]; }),
        q: many(10, function (i) { var k = rnd(0, L.length - 1), x = L[k];
          return i % 2 ? Q("Bacalah suku kata ini.", x[1], others(L, k, 2, function (y) { return y[1]; }), { v: "ar:" + x[0] })
                       : Q("Yang manakah suku kata '" + x[1] + "'?", x[0], others(L, k, 2, function (y) { return y[0]; }), { ar: true }); }) };
    },
    jawiRead: function () {
      var L = JAWI_WORDS;
      return { g: "kuiz", learn: L.map(function (x) { return [x[1], x[0], x[2], "ms", true]; }),
        q: many(10, function () { var k = rnd(0, L.length - 1), x = L[k];
          return Q("Bacalah perkataan Jawi ini.", x[0], others(L, k, 2, function (y) { return y[0]; }), { v: "ar:" + x[1] }); }) };
    },
    jawiWrite: function () {
      var L = JAWI_WORDS;
      return { g: "kuiz", learn: L.map(function (x) { return [x[1], x[0], x[2], "ms", true]; }),
        q: many(10, function () { var k = rnd(0, L.length - 1), x = L[k];
          return Q("Yang manakah ejaan Jawi bagi '" + x[0] + "'?", x[1], others(L, k, 2, function (y) { return y[1]; }), { v: x[2], ar: true }); }) };
    },
    arab: function (tp) {
      var L = ARAB[tp.set];
      return { g: "kuiz", learn: L.map(function (x) { return [x[0], x[1], x[2], "ar", true]; }),
        q: many(Math.min(10, L.length * 2), function (i) { var k = rnd(0, L.length - 1), x = L[k];
          return i % 2 ? Q("Apakah maksud perkataan ini?", x[1], others(L, k, 2, function (y) { return y[1]; }), { v: "ar:" + x[0], sayAr: x[0] })
                       : Q("Yang manakah '" + x[1] + "' dalam bahasa Arab?", x[0], others(L, k, 2, function (y) { return y[0]; }), { v: /^\d+$/.test(x[2]) ? "txt:" + x[2] : x[2], ar: true }); }) };
    }
  };

  /* Bina senarai soalan untuk satu topik */
  function topic(subj, level, idx) {
    var tp = topicDef(subj, level, idx);
    if (!tp) return null;
    if (tp.gen) { if (!G[tp.gen]) return { t: tp.t, g: "kuiz", q: [], learn: [], lang: "ms" }; var r = G[tp.gen](tp); r.t = tp.t; r.lang = r.lang || (subj === "bi" ? "en" : "ms"); return r; }
    var qs = (tp.q || []).map(function (raw) {
      var ex = {}, opts = [];
      raw.slice(1).forEach(function (x) { if (typeof x === "string") opts.push(x); else ex = x; });
      return Q(raw[0], opts[0], opts.slice(1, 4), { v: ex.v || "", ar: !!ex.ar, p: ex.p || 0 });
    });
    var learn = qs.map(function (q) { return [q.answer, q.text.replace(/\s*\.\.\.$/, ""), q.v && !/^(clock|shape|frac|picto|grp|txt|ar):/.test(q.v) ? q.v : "", subj === "bi" ? "en" : "ms"]; });
    return { t: tp.t, g: tp.g || "kuiz", q: qs, learn: learn, lang: subj === "bi" ? "en" : "ms", sort: tp.sort };
  }
  function topicList(subj, level) {
    if (level === "t1") {
      var extra = { jw: T1X.jw, ar: T1X.ar };
      if (extra[subj]) return extra[subj];
      var s = null; CERDIK_T1.forEach(function (x) { if (x.id === subj) s = x; });
      return s ? s.topics.map(function (t) { return { t: t.t, q: t.q, g: T1G[subj] ? T1G[subj](t.t) : "kuiz" }; }) : [];
    }
    var LV = { pra: window_PRA(), t2: typeof T2 !== "undefined" ? T2 : {}, t3: typeof T3 !== "undefined" ? T3 : {}, t4: typeof T4 !== "undefined" ? T4 : {}, t5: typeof T5 !== "undefined" ? T5 : {}, t6: typeof T6 !== "undefined" ? T6 : {} };
    return ((LV[level] || {})[subj]) || [];
  }
  function window_PRA() { return PRA; }
  function topicDef(subj, level, idx) { return topicList(subj, level)[idx]; }
  var T1X = {
    jw: [{ t: "Huruf Jawi tambahan", gen: "jawiL", from: 0, to: 37 }, { t: "Suku kata terbuka", gen: "jawiSyl" }, { t: "Baca perkataan Jawi", gen: "jawiRead" }, { t: "Surih huruf", g: "surih" }],
    ar: [{ t: "Salam & ucapan", gen: "arab", set: "salam" }, { t: "Keluarga", gen: "arab", set: "keluarga" }, { t: "Nombor 1–10", gen: "arab", set: "nombor" }, { t: "Warna", gen: "arab", set: "warna" }, { t: "Haiwan", gen: "arab", set: "haiwan" }, { t: "Anggota badan", gen: "arab", set: "badan" }]
  };
  var T1G = {
    bm: function (t) { return /Suku Kata/.test(t) ? "kuiz" : /Gambar|Ejaan/.test(t) ? "belon" : /Kata Nama|Lawan/.test(t) ? "tangkap" : "kuiz"; },
    bi: function (t) { return /Alphabet|Colours|Animals/.test(t) ? "belon" : /Numbers|Food/.test(t) ? "tangkap" : "kuiz"; },
    mt: function (t) { return /Tambah|Tolak|Nombor/.test(t) ? "tangkap" : "kuiz"; },
    sn: function (t) { return /Pancaindera|Haiwan/.test(t) ? "belon" : "kuiz"; },
    pi: function (t) { return /Huruf/.test(t) ? "belon" : "kuiz"; }
  };
  function extra(m) { for (var k in m) G[k] = m[k]; }
  return { extra: extra, topic: topic, topicList: topicList, shuffle: shuffle, pick: pick, rnd: rnd, ABJ: ABJ, PHON: PHON, NUMW_MS: NUMW_MS };
})();
if (typeof module !== "undefined") module.exports = GEN;
