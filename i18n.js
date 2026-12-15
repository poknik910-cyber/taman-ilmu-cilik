/* Taman Ilmu Cilik — pilihan bahasa (Bahasa Malaysia / English)
   Ibu bapa boleh pilih bahasa app. Subjek Bahasa Melayu & English kekal dalam bahasa asal.
   © Hak milik poknik910@gmail.com */
var I18N = (function () {
  var UI = window.I18N_UI || {}, C = window.I18N_C || {}, AR = window.I18N_AR || {};
  var EN_SET = {};
  [UI, C, AR].forEach(function (d) { for (var k in d) EN_SET[d[k]] = 1; });
  function isEn() { return S.lang === "en"; }
  function sm(n) { return n === "1" ? "" : "s"; }

  /* ---------- kedai & nabi nuh: nama barang ---------- */
  var ITEM1 = { epal: "an apple", pisang: "a banana", telur: "an egg", roti: "a bun", oren: "an orange", lobak: "a carrot", "gula-gula": "a sweet", jus: "a juice" };
  var ITEMS = { epal: "apple", pisang: "banana", telur: "egg", roti: "bun", oren: "orange", lobak: "carrot", "gula-gula": "sweet", jus: "juice" };
  var ANIM = { gajah: "elephants", singa: "lions", kuda: "horses", lembu: "cows", unta: "camels", kambing: "goats", arnab: "rabbits", burung: "birds" };
  var GIRLS = { Aminah: 1, Siti: 1, Aisyah: 1, Fatimah: 1 };
  function it(n, x) { var s = ITEMS[x] || x; return n === "1" ? s : s + "s"; }
  var BULAN = { Januari: "January", Februari: "February", Mac: "March", April: "April", Mei: "May", Jun: "June", Julai: "July", Ogos: "August", September: "September", Oktober: "October", November: "November", Disember: "December" };
  function lv(s) { return s.replace(/^Prasekolah$/, "Preschool").replace(/^Tahun (\d)$/, "Year $1"); }
  function subjName(s) { return UI[s] || s; }

  /* ---------- corak ayat dinamik (paparan & suara) ---------- */
  var P = [
    [/^(⭐|💡|✅|🎉) (.+)$/, function (m, e, a) { var x = trUI(a); return x === a ? m : e + " " + x; }],
    [/^👄 Makhraj: (.+)$/, function (m, a) { return "👄 Makhraj: " + trUI(a); }],
    [/^(\d) · (.+)$/, function (m, n, a) { var x = trUI(a); return x === a ? m : n + " · " + x; }],
    [/^Seret jawapan yang betul ke (.+)$/, function (m, a) { return "Drag the right answer to the " + trUI(a); }],
    [/^Iqra' 1: muka surat (\d+)\/(\d+) · Wuduk: (.+) · Solat: (.+) · Kedai: (\d+) pelanggan · Nabi Nuh: (.+) · Adab: (.+)$/, "Iqra' 1: page $1/$2 · Ablution: $3 · Prayer: $4 · Shop: $5 customers · Prophet Nuh: $6 · Manners: $7"],
    [/^© Hak milik (\S+) · Cadangan & penambahbaikan: emel atau WhatsApp (.+)$/, "© Copyright $1 · Suggestions & improvements: email or WhatsApp $2"],
    [/^© Hak milik (.+)$/, "© Copyright $1"],
    [/^m\/s (\d+)\/(\d+)$/, "p. $1/$2"],
    [/^Hantar cadangan kepada pemilik app melalui WhatsApp (.+) atau emel (.+)\.$/, "Send suggestions to the app owner via WhatsApp $1 or email $2."],
    [/^Pelanggan (\d+) daripada (\d+)$/, "Customer $1 of $2"],
    [/^Perkataan (\d+) daripada (\d+)$/, "Word $1 of $2"],
    [/^Soalan (\d+) daripada (\d+)$/, "Question $1 of $2"],
    [/^Jawi · huruf (\d+) daripada (\d+)$/, "Jawi · letter $1 of $2"],
    [/^Iqra' 1 · m\/s (\d+)$/, "Iqra' 1 · page $1"],
    [/^Iqra' 1: muka surat (\d+)$/, "Iqra' 1: page $1"],
    [/^Iqra' 1 · muka surat (\d+)(.*)$/, "Iqra' 1 · page $1$2"],
    [/^Skor (\d+)$/, "Score $1"],
    [/^(\d+) \/ (\d+) topik$/, "$1 / $2 topics"],
    [/^(\d+)\/(\d+) topik(.*)$/, "$1/$2 topics$3"],
    [/^(\d+)\/30 patah perkataan$/, "$1/30 words"],
    [/^Umur (\d+) · ★ (\d+)$/, "Age $1 · ★ $2"],
    [/^Hadiah (.+)$/, "$1's rewards"],
    [/^Pelekat \((\d+)\/(\d+)\)$/, "Stickers ($1/$2)"],
    [/^Bagus, (.+)!$/, "Good job, $1!"],
    [/^Semua topik (.+) lengkap\.$/, function (m, a) { return "All " + trUI(a) + " topics complete."; }],
    [/^Dengar "(.+)"$/, "Listen \"$1\""],
    [/^Kring! ⭐ Betul, (.+)!$/, "Kring! ⭐ Correct, $1!"],
    [/^Kring! ⭐ Tepat (.+)!$/, "Kring! ⭐ Exactly $1!"],
    [/^Jawapannya:? (.+?)\.?$/, "The answer is $1."],
    [/^Betul! (\d+)$/, "Correct! $1"],
    [/^Belum cukup\. Kurang (.+)\.$/, "Not enough yet. $1 short."],
    [/^Terlebih (.+)\. Baki perlu dipulangkan\.$/, "$1 too much. The change must be given back."],
    [/^Terlebih bayar\. Baki (.+)$/, "Overpaid. Change: $1"],
    [/^Harga (.+)\. Masukkan duit yang cukup\.$/, "Price $1. Put in enough money."],
    [/^(\S+) beli (\d+) (.+), tambah (\d+) (.+) lagi\.$/, function (m, n, a, x, b) { return n + " buys " + a + " " + it(a, x) + ", and " + b + " more."; }],
    [/^(\S+) ada (\d+) (.+)\. Dia makan (\d+) (.+)\.$/, function (m, n, a, x, b) { return n + " has " + a + " " + it(a, x) + ". " + (GIRLS[n] ? "She" : "He") + " eats " + b + "."; }],
    [/^(\S+) beli (.+)\.$/, function (m, n, x) { return n + " is buying " + (ITEM1[x] || x) + "."; }],
    [/^(\S+) mahu beli (.+)\. Harganya (.+)\. Tolong kira duitnya\.$/, function (m, n, x, p) { return n + " wants to buy " + (ITEM1[x] || x) + ". It costs " + p + ". Please count the money."; }],
    [/^Sepasang (.+) masuk ke dalam bahtera\.$/, function (m, a) { return "A pair of " + (ANIM[a] || a) + " goes into the ark."; }],
    [/^'(.+)' dalam Bahasa Melayu ialah \.\.\.$/, "'$1' in Malay is ..."],
    [/^Tarikh: (\d+) (\S+) (\d+)$/, function (m, d, b, y) { return "Date: " + d + " " + (BULAN[b] || b) + " " + y; }],
    [/^(\d+) (\S+) (\d{4})$/, function (m, d, b, y) { return BULAN[b] ? d + " " + BULAN[b] + " " + y : m; }],
    [/^Sijil (.+)$/, function (m, a) { return trUI(a) + " certificate"; }],
    [/^(.+) · (Prasekolah|Tahun \d)$/, function (m, a, b) { return subjName(a) + " · " + lv(b); }],
    [/^Padam kemajuan (.+) \(bintang, markah, sijil\)\.$/, "Delete $1's progress (stars, scores, certificates)."],
    [/^Semua bintang, markah dan sijil (.+) akan dipadam\.$/, "All of $1's stars, scores and certificates will be deleted."],
    [/^Versi kandungan sekarang: (.+)$/, "Current content version: $1"],
    [/^Versi kandungan: (.+)$/, "Content version: $1"],
    [/^Versi (\d+)(: .*)?$/, "Version $1$2"],
    [/^Muat turun gagal \((.+)\)\. Cuba lagi\.$/, "Download failed ($1). Try again."],
    [/^Disimpan: (.+)$/, "Saved: $1"],
    [/^Taman Ilmu Cilik versi (\d+)\. .*$/, "Taman Ilmu Cilik version $1. Learning games for ages 5–12: Jawi & Iqra', Prayer, Grocery Shop, Languages & Prophet stories, Manners, and a 7-subject Classroom following the KPM DSKP and the JAKIM KAFA syllabus."],
    [/^\. Tekan untuk muat turun soalan, topik dan game baharu tanpa pasang semula app\.$/, ". Tap to download new questions, topics and games without reinstalling the app."],
    [/^(.+): (\d+)\/(\d+)$/, function (m, a, b, c) { return trAny(a) + ": " + b + "/" + c; }],
    [/^ · Wuduk: (.+) · Solat: (.+) · Kedai: (\d+) pelanggan · Nabi Nuh: (.+) · Adab: (.+)$/, " · Ablution: $1 · Prayer: $2 · Shop: $3 customers · Prophet Nuh: $4 · Manners: $5"],
    [/^Belum betul\. (.+): (.+)$/, function (m, a, b) { return "Not quite. " + trAny(a) + ": " + trAny(b); }],
    [/^(.+), (Benda hidup|Bukan hidup|Tumbuhan perlu|Tidak perlu|Bertelur|Beranak|Terapung|Tenggelam|Berbunga|Tidak berbunga|Konduktor haba|Penebat haba|Vertebrata \(bertulang belakang\)|Invertebrata|Cara mengawet betul|Bukan cara mengawet)$/, function (m, a, b) { return trAny(a) + ", " + trAny(b); }]
  ];
  /* corak soalan penjana (Matematik, Jawi, Arab) */
  var Q = [
    [/^(.+) biji (epal|gula-gula) dikongsi sama rata oleh (\d+) orang\. Setiap orang dapat \.\.\.$/, function (m, n, x, d) { return n + " " + (x === "epal" ? "apples" : "sweets") + " are shared equally among " + d + " people. Each person gets ..."; }],
    [/^(.+) baki (.+)$/, "$1 remainder $2"],
    [/^(.+) jam = \? minit$/, "$1 hours = ? minutes"],
    [/^(\d+) ratus (\d+) puluh (\d+) sa ialah \.\.\.$/, "$1 hundreds $2 tens $3 ones is ..."],
    [/^(.+) ÷ (.+) = \? baki \?$/, "$1 ÷ $2 = ? remainder ?"],
    [/^(.+)% daripada (.+) ialah \.\.\.$/, "$1% of $2 is ..."],
    [/^(.+) dalam perpuluhan ialah \.\.\.$/, "$1 as a decimal is ..."],
    [/^(.+) pagi dalam sistem 24 jam ialah \.\.\.$/, "$1 a.m. in the 24-hour system is ..."],
    [/^(.+) petang dalam sistem 24 jam ialah \.\.\.$/, "$1 p.m. in the 24-hour system is ..."],
    [/^Bundarkan (.+) kepada puluh terdekat\.$/, "Round $1 to the nearest ten."],
    [/^Bundarkan (.+) kepada ratus terdekat\.$/, "Round $1 to the nearest hundred."],
    [/^Bundarkan (.+) kepada ribu terdekat\.$/, "Round $1 to the nearest thousand."],
    [/^Harga (RM.+) naik (.+)%\. Harga baharu ialah \.\.\.$/, "A price of $1 goes up by $2%. The new price is ..."],
    [/^Harga buku (RM.+)\. Bayar (RM.+)\. Baki ialah \.\.\.$/, "A book costs $1. You pay $2. The change is ..."],
    [/^Kuboid (.+)\. Isi padunya ialah \.\.\.$/, "A cuboid of $1. Its volume is ..."],
    [/^Kubus bersisi (.+)\. Isi padunya ialah \.\.\.$/, "A cube with sides of $1. Its volume is ..."],
    [/^Kumpulan mana yang lebih banyak\?$/, "Which group has more?"],
    [/^Kumpulan mana yang lebih sedikit\?$/, "Which group has fewer?"],
    [/^Kumpulan ([AB])$/, "Group $1"],
    [/^Nilai digit (.+) dalam (.+) ialah \.\.\.$/, "The value of the digit $1 in $2 is ..."],
    [/^Nombor selepas (.+) ialah \.\.\.$/, "The number after $1 is ..."],
    [/^Purata bagi (.+) ialah \.\.\.$/, "The average of $1 is ..."],
    [/^Segi empat tepat (.+)\. Luasnya ialah \.\.\.$/, "A rectangle of $1. Its area is ..."],
    [/^Segi empat tepat (.+)\. Perimeternya ialah \.\.\.$/, "A rectangle of $1. Its perimeter is ..."],
    [/^Yang manakah lebih besar\?$/, "Which is bigger?"],
    [/^Yang manakah paling besar\?$/, "Which is the biggest?"],
    [/^Berapakah bilangannya\?$/, "How many are there?"],
    [/^pukul (\d+) setengah$/, "half past $1"],
    [/^pukul (\d+)$/, "$1 o'clock"],
    [/^pukul (\d+):(\d+)$/, "$1:$2"],
    [/^jam (.+)$/, "$1 hours"],
    [/^Yang manakah ejaan Jawi bagi '(.+)'\?$/, "Which is the Jawi spelling of '$1'?"],
    [/^Yang manakah huruf '(.+)'\?$/, "Which one is the letter '$1'?"],
    [/^Yang manakah suku kata '(.+)'\?$/, "Which one is the syllable '$1'?"],
    [/^Bacalah perkataan Jawi ini\.$/, "Read this Jawi word."],
    [/^Bacalah suku kata ini\.$/, "Read this syllable."],
    [/^Apakah nama huruf ini\?$/, "What is the name of this letter?"],
    [/^Yang manakah '(.+)' dalam bahasa Arab\?$/, function (m, a) { return "Which one is '" + (AR[a] || C[a] || a) + "' in Arabic?"; }],
    [/^Apakah maksud perkataan ini\?$/, "What does this word mean?"]
  ];
  function runP(list, s) {
    for (var i = 0; i < list.length; i++) { var re = list[i][0]; if (re.test(s)) { var r = s.replace(re, list[i][1]); if (r !== s) return r; } }
    return null;
  }
  function trUI(s) { if (UI[s] != null) return UI[s]; var r = runP(P, s); return r == null ? s : r; }
  function trC(s) { if (C[s] != null) return C[s]; if (C[s + " ..."] != null) return C[s + " ..."].replace(/\s*\.\.\.$/, ""); var r = runP(Q, s); return r == null ? s : r; }
  function trAny(s) { var r = trUI(s); if (r !== s) return r; return trC(s); }

  /* ---------- kandungan Bilik Darjah ---------- */
  var DO = { mt: 1, sn: 1, pi: 1, jw: 1, ar: 1 };
  var _topic = GEN.topic, _list = GEN.topicList;
  GEN.topicList = function (subj, level) {
    var l = _list(subj, level); if (!isEn() || !DO[subj]) return l;
    return l.map(function (t) { var o = {}; for (var k in t) o[k] = t[k]; o.t = trC(t.t); return o; });
  };
  GEN.topic = function (subj, level, idx) {
    var r = _topic(subj, level, idx); if (!r || !isEn() || !DO[subj]) return r;
    r.t = trC(r.t);
    var full = subj !== "jw", opt = function (o) { if (subj === "ar") return AR[o] || o; return full ? trC(o) : o; };
    r.q = (r.q || []).map(function (q) {
      var n = {}; for (var k in q) n[k] = q[k];
      n.text = trC(q.text); EN_SET[n.text] = 1;
      n.answer = opt(q.answer); n.wrong = q.wrong.map(opt).filter(function (w, i, a) { return w !== n.answer && a.indexOf(w) === i; });
      if (!n.wrong.length) n.wrong = q.wrong.map(opt);
      return n;
    });
    r.learn = (r.learn || []).map(function (c) {
      var n = c.slice();
      if (subj === "ar") n[1] = AR[c[1]] || c[1];
      else if (full) { n[1] = trC(c[1]); if (!c[4] && !/^shape:/.test(c[0])) n[0] = trC(c[0]); if (n[3] === "ms") n[3] = "en"; }
      return n;
    });
    if (full && subj !== "ar") r.lang = "en";
    return r;
  };

  /* ---------- suara ---------- */
  function trSay(t) {
    var r = trAny(t); if (r !== t) return r;
    var parts = t.match(/[^.!?]+[.!?]*/g) || [t], changed = false; parts = parts.map(function (p) { return p.trim(); });
    if (parts.length > 1) { parts = parts.map(function (p) { var x = trAny(p); if (x !== p) changed = true; return x; }); if (changed) return parts.join(" "); }
    return t;
  }
  var _sayParts = window.sayParts;
  window.sayParts = function (parts) {
    if (isEn() && parts.length === 1 && parts[0][1] === "ms") {
      var t = parts[0][0], sid = curSid();
      if (EN_SET[t]) return _sayParts([[t, "en"]]);
      var x = sid === "bm" ? trUI(t) : trSay(t);
      if (x !== t) return _sayParts([[x, "en"]]);
    }
    if (isEn() && parts.length > 1) parts = parts.map(function (p) {
      if (p[1] !== "ms") return p; if (EN_SET[p[0]]) return [p[0], "en"]; var m = AR[p[0]]; return m ? [m, "en"] : p; });
    return _sayParts(parts);
  };

  /* ---------- paparan: terjemah teks dalam skrin ---------- */
  function curSid() { var t = stack[stack.length - 1]; if (!t || !t.a) return null; var a = t.a[0]; return typeof a === "string" ? a : a && a.sid || null; }
  var SKIP = /\b(qtext|opt|balloon|fall|lt|tile|slot|arb|ar|ghost)\b/;
  function skipEl(el, lock) {
    for (var e = el; e && e !== document.body; e = e.parentElement) {
      if (e.hasAttribute && e.hasAttribute("data-notr")) return true;
      if (e.tagName === "TEXTAREA" || e.tagName === "SCRIPT" || e.tagName === "STYLE") return true;
      if (e.className && typeof e.className === "string" && SKIP.test(e.className)) return true;
    }
    return false;
  }
  var busy = false;
  function doText(n, lock) {
    var v = n.nodeValue; if (!v || !/[A-Za-z]/.test(v)) return;
    var s = v.trim(); if (!s) return;
    var x = lock ? trUI(s) : trAny(s);
    if (x !== s) n.nodeValue = v.replace(s, x);
  }
  function walk(root) {
    if (!isEn() || !root) return; var lock = { bm: 1, bi: 1, jw: 1 }[curSid()] === 1;
    busy = true;
    try {
      if (root.nodeType === 3) { if (!skipEl(root.parentElement, lock)) doText(root, lock); }
      else if (root.nodeType === 1) {
        if (skipEl(root, lock)) return;
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n, list = [];
        while ((n = w.nextNode())) list.push(n);
        list.forEach(function (t) { if (!skipEl(t.parentElement, lock)) doText(t, lock); });
        var els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label]") : [];
        Array.prototype.forEach.call(els, function (e) { ["placeholder", "aria-label"].forEach(function (a) { var v = e.getAttribute(a); if (v) { var x = trUI(v); if (x !== v) e.setAttribute(a, x); } }); });
      }
    } finally { busy = false; }
  }
  if (window.MutationObserver) new MutationObserver(function (ms) {
    if (busy || !isEn()) return;
    ms.forEach(function (m) {
      if (m.type === "characterData") walk(m.target);
      else Array.prototype.forEach.call(m.addedNodes, walk);
    });
    inject();
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  /* sijil (canvas) */
  try { var _ft = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (t, x, y, mw) { if (isEn() && typeof t === "string") { var e = trUI(t); if (e !== t) { t = e; if (mw == null && this.canvas.width > 1000) mw = this.canvas.width - 260; } }
      return mw == null ? _ft.call(this, t, x, y) : _ft.call(this, t, x, y, mw); }; } catch (e) {}

  /* ---------- butang pilihan bahasa ---------- */
  function langBar(big) {
    var en = isEn();
    return '<div class="seg" data-notr data-langbar style="margin:0' + (big ? "" : "") + '"><button data-lang="ms" class="' + (en ? "" : "on") + '">🇲🇾 Bahasa Malaysia</button><button data-lang="en" class="' + (en ? "on" : "") + '">🇬🇧 English</button></div>';
  }
  function wireLang(box) {
    Array.prototype.forEach.call(box.querySelectorAll("[data-lang]"), function (b) {
      b.addEventListener("click", function () { var l = b.getAttribute("data-lang"); if ((S.lang || "ms") === l) return; S.lang = l; save(); show(); });
    });
  }
  function inject() {
    if (!app || app.querySelector("[data-langbar]")) return;
    var nm = app.querySelector("#nm"), reset = app.querySelector("#reset");
    if (nm && !app.querySelector(".top")) {
      var d = document.createElement("div"); d.setAttribute("data-notr", ""); d.style.cssText = "display:flex;flex-direction:column;gap:6px";
      d.innerHTML = '<b style="font-size:14px">Bahasa app / App language</b>' + langBar(true);
      var scr = app.querySelector(".screen"); scr.insertBefore(d, scr.firstChild); wireLang(d);
    } else if (reset) {
      var card = reset.closest(".card"), c = document.createElement("div"); c.className = "card"; c.setAttribute("data-notr", "");
      c.innerHTML = '<h2>Bahasa app / App language</h2><p>' + (isEn() ? "Choose the app language. The Bahasa Melayu and English subjects stay in their own language." : "Pilih bahasa app. Subjek Bahasa Melayu dan English kekal dalam bahasa asal.") + '</p>' + langBar();
      card.parentNode.insertBefore(c, card); wireLang(c);
    }
  }
  var _render = window.render;
  window.render = function (html) { _render(html); inject(); if (isEn()) walk(app); };
  var _modal = window.modal;
  window.modal = function (html, wire) { _modal(html, wire); if (isEn()) walk(document.getElementById("modal")); };
  var _toast = window.toast;
  window.toast = function (m) { _toast(isEn() ? trAny(String(m)) : m); };

  return { tr: trAny, trUI: trUI, isEn: isEn };
})();
