/* Taman Ilmu Cilik — 5 game utama
   © Hak milik poknik910@gmail.com */

/* ================= 1. JAWI & IQRA' ================= */
function scrJawi(tab) {
  theme("peach"); var p = P();
  var tabs = '<div class="seg">' + [["iqra", "Iqra'"], ["alif", "Alif Ba Ta"], ["jawi", "Jawi"], ["sambung", "Sambung"]].map(function (t) { return '<button data-tab="' + t[0] + '" class="' + (tab === t[0] ? "on" : "") + '">' + t[1] + '</button>'; }).join("") + '</div>';
  function wireTabs() { on("[data-tab]", function (el) { replace(scrJawi, el.getAttribute("data-tab")); }); }

  if (tab === "iqra") {
    var pg = Math.min(p.games.iqra, IQRA.length - 1), cur = IQRA[pg];
    var row = []; for (var i = 0; i <= pg; i++) row.push(IQRA[i]);
    row = row.slice(-10); var mix = pg >= 2 ? shuffle(IQRA.slice(0, pg + 1)).slice(0, 5) : row;
    render(topBar("Jawi &amp; Iqra'", "Iqra' 1 · huruf berbaris atas", '<span class="pill ink">m/s ' + (pg + 1) + '/' + IQRA.length + '</span>') + tabs +
      '<div class="card center" style="display:flex;flex-direction:column;gap:8px;align-items:center"><span class="muted" style="letter-spacing:.06em">KETIK HURUF UNTUK DENGAR</span>' +
      '<button class="bigletter" id="big" lang="ar">' + cur[0] + '</button><b class="disp" style="font-size:36px;line-height:1">' + cur[1] + '</b>' +
      '<div style="background:#E8F7FF;border-radius:14px;padding:8px 12px;font-size:13px;font-weight:700;text-align:left">👄 Makhraj: ' + esc(cur[2]) + '</div>' +
      '<div class="row" style="width:100%"><button class="btn ink" id="again">🔊 Dengar lagi</button><button class="btn" id="said">Saya sudah sebut ✓</button></div></div>' +
      '<div class="label">Latih tubi · baca dari kanan ke kiri</div><div class="lgrid" dir="rtl">' + mix.map(function (x, k) { return '<button class="lt' + (x === cur ? " on" : "") + '" data-i="' + IQRA.indexOf(x) + '"><span class="a">' + x[0] + '</span><span class="n" dir="ltr">' + x[1] + '</span></button>'; }).join("") + '</div>' +
      '<div class="row"><button class="btn white small" id="prev"' + (pg ? "" : " disabled") + '>← Sebelum</button><button class="btn white small" id="test">🎧 Uji dengar</button></div>' + FOOT);
    function hear(x) { say(x[0], "ar"); }
    on("#big", function () { hear(cur); }); on("#again", function () { hear(cur); }); setTimeout(function () { hear(cur); }, 350);
    on("[data-i]", function (el) { hear(IQRA[+el.getAttribute("data-i")]); });
    on("#said", function () { addStars(1); SFX.ok(); if (p.games.iqra < IQRA.length) p.games.iqra++; save(); if (p.games.iqra >= IQRA.length) { confetti(); toast("Tahniah! Iqra' 1 selesai!"); } replace(scrJawi, "iqra"); });
    on("#prev", function () { p.games.iqra = Math.max(0, pg - 1); save(); replace(scrJawi, "iqra"); });
    on("#test", function () { listenTest(IQRA.slice(0, Math.max(4, pg + 1)).map(function (x) { return [x[0], x[1], x[0]]; }), "ar", "Iqra' 1"); });
    return wireTabs();
  }
  if (tab === "alif" || tab === "jawi") {
    var L = tab === "alif" ? HIJAIYAH : JAWI, seen = tab === "alif" ? p.games.alif : p.games.jawi;
    render(topBar("Jawi &amp; Iqra'", tab === "alif" ? "Huruf Hijaiyah · 30 huruf" : "Huruf Jawi · 37 huruf (DBP)", starPill()) + tabs +
      '<div class="lgrid">' + L.map(function (x, k) { return '<button class="lt' + (seen[x[0]] ? " done" : "") + '" data-k="' + k + '"><span class="a">' + x[0] + '</span><span class="n">' + esc(x[1]) + '</span></button>'; }).join("") + '</div>' +
      '<button class="btn ink block" id="test">🎧 Uji dengar: pilih huruf yang betul</button>' + (tab === "jawi" ? '<button class="btn block" id="trace">✍️ Surih huruf Jawi</button>' : "") + FOOT);
    on("[data-k]", function (el) { var x = L[+el.getAttribute("data-k")]; seen[x[0]] = 1; save(); el.classList.add("done"); say(x[1], "ms");
      modal('<div class="bigletter" lang="ar" style="width:180px;height:180px;font-size:120px">' + x[0] + '</div><h2 class="center">' + esc(x[1]) + (x[2] ? ' <span class="muted">· bunyi ' + esc(x[2]) + '</span>' : "") + '</h2><div class="row"><button class="btn white" id="h">🔊 Dengar</button><button class="btn ink" data-close>Tutup</button></div>',
        function (m) { m.querySelector("#h").addEventListener("click", function () { say(x[1], "ms"); }); }); });
    on("#test", function () { listenTest(L.map(function (x) { return [x[0], x[1], x[1]]; }), "ms", tab === "alif" ? "Alif Ba Ta" : "Huruf Jawi"); });
    on("#trace", function () { go(scrSurih, { t: "Surih huruf Jawi" }); });
    return wireTabs();
  }
  /* sambung huruf Jawi jadi perkataan */
  var words = JAWI_WORDS.filter(function (w) { return young() ? w[3].length === 2 : true; });
  var w = words[p.games.sambung % words.length], got = 0;
  var pool = []; JAWI_WORDS.forEach(function (o) { o[3].forEach(function (s) { if (w[3].indexOf(s) < 0 && pool.indexOf(s) < 0) pool.push(s); }); });
  var tiles = shuffle(w[3].concat(shuffle(pool).slice(0, 2)));
  render(topBar("Jawi &amp; Iqra'", "Sambung suku kata Jawi jadi perkataan", starPill()) + tabs +
    '<div class="card center"><div style="font-size:76px;line-height:1.2">' + w[2] + '</div><b class="disp" style="font-size:28px">' + w[0] + '</b></div>' +
    '<div class="slots" dir="rtl">' + w[3].map(function (_, k) { return '<div class="slot ar drop" data-slot="' + k + '"></div>'; }).join("") + '</div>' +
    '<p class="center label" style="margin:0">Seret suku kata ikut susunan (mula dari kanan)</p>' +
    '<div class="row" style="justify-content:center" dir="rtl">' + tiles.map(function (t, k) { return '<button class="tile ar" data-t="' + k + '">' + t + '</button>'; }).join("") + '</div><div id="fb"></div>' + FOOT);
  setTimeout(function () { say(w[0], "ms"); }, 300);
  $$("[data-t]").forEach(function (el) { var t = tiles[+el.getAttribute("data-t")];
    function put() { if (el.classList.contains("used")) return; if (w[3][got] === t) { var s = $('[data-slot="' + got + '"]'); s.textContent = t; s.classList.add("filled"); el.classList.add("used"); got++; SFX.step();
        if (got === w[3].length) { addStars(2); SFX.win(); confetti(); say(w[0], "ms"); p.games.sambung++; save();
          $("#fb").innerHTML = '<div class="fb ok pop center"><span class="ar" style="font-size:40px">' + w[1] + '</span><br>' + w[0] + ' — betul!</div><button class="btn ink block" id="nx" style="margin-top:10px">Perkataan seterusnya →</button>';
          on("#nx", function () { replace(scrJawi, "sambung"); }); } }
      else { el.classList.add("shake"); SFX.no(); setTimeout(function () { el.classList.remove("shake"); }, 400); } }
    draggable(el, put, put); });
  wireTabs();
}
/* uji dengar: [paparan, jawapan dipapar, teks disebut] */
function listenTest(L, lang, title) {
  var round = 0, score = 0, N = 8;
  function step() {
    if (round >= N) { addStars(score); return replace(scrWin, { title: title + " · uji dengar", score: score, total: N, ctx: null }); }
    var ans = pick(L), opts = shuffle([ans].concat(shuffle(L.filter(function (x) { return x !== ans; })).slice(0, 3)));
    modal('<h2 class="center">Dengar &amp; pilih huruf</h2><p class="center">' + (round + 1) + ' / ' + N + '</p><button class="btn ink block" id="h">🔊 Dengar lagi</button><div class="opts">' + opts.map(function (o, k) { return '<button class="opt ar" style="font-size:40px;min-height:76px" data-o="' + k + '">' + o[0] + '</button>'; }).join("") + '</div>',
      function (m) { function hear() { say(ans[2], lang); } hear(); m.querySelector("#h").addEventListener("click", hear);
        Array.prototype.forEach.call(m.querySelectorAll("[data-o]"), function (b) { b.addEventListener("click", function () { var o = opts[+b.getAttribute("data-o")];
          if (o === ans) { score++; SFX.ok(); b.classList.add("right"); } else { SFX.no(); b.classList.add("wrong"); Array.prototype.forEach.call(m.querySelectorAll("[data-o]"), function (x) { if (opts[+x.getAttribute("data-o")] === ans) x.classList.add("right"); }); }
          setTimeout(function () { round++; closeModal(); step(); }, 800); }); }); });
  }
  step();
}

/* ================= 2. GAME SOLAT & WUDUK ================= */
function poseSvg(pose) {
  var skin = "#EDB98F", baju = "#F4F7FF", kain = "#5CC46A", line = 'stroke="#1D2B53" stroke-width="2"';
  var mat = '<rect x="40" y="186" width="220" height="16" rx="6" fill="#FF7A59"/><rect x="48" y="190" width="204" height="8" rx="3" fill="none" stroke="#FFC93C" stroke-width="2"/>';
  var moon = '<circle cx="262" cy="40" r="16" fill="#FFF1C2"/><circle cx="270" cy="34" r="14" fill="#1D2B53"/><circle cx="60" cy="40" r="2" fill="#fff"/><circle cx="110" cy="24" r="2" fill="#fff"/><circle cx="200" cy="56" r="2" fill="#fff"/>';
  function head(cx, cy, turn) { return '<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="' + skin + '"/><path d="M' + (cx - 14) + ' ' + (cy - 4) + ' C' + (cx - 14) + ' ' + (cy - 20) + ' ' + (cx + 14) + ' ' + (cy - 20) + ' ' + (cx + 14) + ' ' + (cy - 4) + ' Z" fill="#fff" ' + line + '/><path d="M' + (cx - 10) + ' ' + (cy - 9) + ' l3 -3 3 3 3 -3 3 3 3 -3 3 3" stroke="#5CC46A" stroke-width="1.4" fill="none"/>' +
    '<circle cx="' + (cx + (turn || 6)) + '" cy="' + (cy + 2) + '" r="1.9" fill="#1D2B53"/><path d="M' + (cx + (turn || 6) - 4) + ' ' + (cy + 8) + ' q3 2 6 0" stroke="#1D2B53" stroke-width="1.6" fill="none" stroke-linecap="round"/>'; }
  var body = {
    berdiri: '<rect x="134" y="132" width="32" height="56" rx="10" fill="' + kain + '"/><rect x="128" y="74" width="44" height="66" rx="16" fill="' + baju + '" ' + line + '/><path d="M138 84 L136 140 M162 84 L164 140" stroke="' + baju + '" stroke-width="12" stroke-linecap="round"/><path d="M138 84 L136 140 M162 84 L164 140" stroke="#1D2B53" stroke-width="1" fill="none"/>' + head(150, 56),
    takbir: '<rect x="134" y="132" width="32" height="56" rx="10" fill="' + kain + '"/><rect x="128" y="74" width="44" height="66" rx="16" fill="' + baju + '" ' + line + '/><path d="M134 86 L118 64 L122 44 M166 86 L182 64 L178 44" stroke="' + baju + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="122" cy="42" r="6" fill="' + skin + '"/><circle cx="178" cy="42" r="6" fill="' + skin + '"/>' + head(150, 56),
    qiyam: '<rect x="134" y="132" width="32" height="56" rx="10" fill="' + kain + '"/><rect x="128" y="74" width="44" height="66" rx="16" fill="' + baju + '" ' + line + '/><path d="M134 86 L140 106 L158 104 M166 86 L160 106" stroke="' + baju + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="152" cy="104" rx="9" ry="5" fill="' + skin + '"/>' + head(150, 56),
    rukuk: '<path d="M140 188 L140 140" stroke="' + kain + '" stroke-width="26" stroke-linecap="round"/><path d="M136 132 L198 130" stroke="' + baju + '" stroke-width="30" stroke-linecap="round"/><path d="M136 132 L198 130" stroke="#1D2B53" stroke-width="1" fill="none" opacity=".3"/><path d="M190 140 L186 168" stroke="' + baju + '" stroke-width="11" stroke-linecap="round"/><circle cx="186" cy="170" r="5" fill="' + skin + '"/>' + head(222, 130, 2),
    sujud: '<path d="M96 186 L140 186 L150 150" stroke="' + kain + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M150 150 L196 172" stroke="' + baju + '" stroke-width="30" stroke-linecap="round"/><path d="M190 176 L214 188" stroke="' + baju + '" stroke-width="11" stroke-linecap="round"/><circle cx="216" cy="190" r="5" fill="' + skin + '"/>' + head(214, 172, 4),
    duduk: '<path d="M106 186 L156 186" stroke="' + kain + '" stroke-width="24" stroke-linecap="round"/><path d="M136 178 L138 124" stroke="' + baju + '" stroke-width="40" stroke-linecap="round"/><path d="M146 128 L160 172" stroke="' + baju + '" stroke-width="11" stroke-linecap="round"/><circle cx="162" cy="174" r="5" fill="' + skin + '"/>' + head(140, 88),
    salam: '<path d="M106 186 L156 186" stroke="' + kain + '" stroke-width="24" stroke-linecap="round"/><path d="M136 178 L138 124" stroke="' + baju + '" stroke-width="40" stroke-linecap="round"/><path d="M146 128 L160 172" stroke="' + baju + '" stroke-width="11" stroke-linecap="round"/><circle cx="162" cy="174" r="5" fill="' + skin + '"/>' + head(140, 88, 10) + '<path d="M168 70 q14 -6 22 4" stroke="#FFC93C" stroke-width="3" fill="none" stroke-linecap="round"/><text x="196" y="66" font-size="16" fill="#FFC93C" font-weight="800" font-family="Nunito">Assalamualaikum</text>'
  }[pose] || "";
  return '<svg viewBox="0 0 300 210" aria-hidden="true">' + moon + mat + body + '</svg>';
}
function wudukSvg(k) {
  var em = ["🤲","🖐️","💧","👃","😊","💪","🙂","👂","🦶","🤲"][k] || "💧";
  return '<svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="210" fill="#4FA3D9"/><rect x="0" y="150" width="300" height="60" fill="#DDF3FF"/><rect x="120" y="40" width="60" height="22" rx="6" fill="#B7BCC8"/><rect x="146" y="60" width="8" height="26" fill="#B7BCC8"/>' +
    '<path d="M150 90 q-6 12 0 18 q6 -6 0 -18" fill="#BFE6FF"/><path d="M150 112 q-6 12 0 18 q6 -6 0 -18" fill="#BFE6FF"/><text x="150" y="196" text-anchor="middle" font-size="58">' + em + '</text></svg>';
}
function scrSolat(tab) {
  theme("ice"); var p = P();
  var isW = tab === "wuduk", list = isW ? WUDUK : SOLAT;
  var order = list.map(function (_, k) { return k; }), done = 0, mistakes = 0;
  var tabs = '<div class="seg"><button data-tab="wuduk" class="' + (isW ? "on" : "") + '">1 · Wuduk</button><button data-tab="solat" class="' + (!isW ? "on" : "") + '">2 · Tertib solat</button><button data-tab="fardu" class="' + (tab === "fardu" ? "on" : "") + '">Belajar</button></div>';
  if (tab === "fardu") {
    render(topBar("Game Solat", "Belajar dahulu") + tabs.replace('data-tab="solat" class=""', 'data-tab="solat" class=""') +
      '<div class="card"><h2>Fardu wuduk (6)</h2>' + WUDUK_FARDU.map(function (x, i) { return '<div class="step" style="margin-bottom:6px"><span class="no">' + (i + 1) + '</span>' + esc(x) + '</div>'; }).join("") + '</div>' +
      '<div class="card"><h2>Pergerakan solat</h2>' + SOLAT.map(function (x, i) { return '<div class="step" style="margin-bottom:6px;align-items:flex-start"><span class="no">' + (i + 1) + '</span><span><b>' + esc(x[0]) + '</b><br><span class="muted">' + esc(x[2]) + '</span></span></div>'; }).join("") + '</div>' +
      '<div class="card"><h2>Rakaat solat fardu</h2><p>Subuh 2 · Zohor 4 · Asar 4 · Maghrib 3 · Isyak 4</p></div>' + FOOT);
    on("[data-tab]", function (el) { replace(scrSolat, el.getAttribute("data-tab")); });
    $$('[data-tab]').forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-tab") === "fardu"); });
    return;
  }
  function draw(lastPose) {
    var remaining = order.slice(done), cands = young() ? shuffle([remaining[0]].concat(shuffle(remaining.slice(1)).slice(0, 2))) : shuffle(remaining);
    var cur = done > 0 ? list[done - 1] : null;
    render(topBar("Game Solat", isW ? "Susun langkah wuduk" : "Susun pergerakan solat", starPill()) + tabs +
      '<div class="stage" id="stg">' + (isW ? wudukSvg(done > 0 ? done - 1 : 0) : poseSvg(cur ? cur[1] : "berdiri")) + (cur ? '<span class="tag">' + esc(cur[0]) + ' ✓</span>' : '<span class="tag">Mula!</span>') + '</div>' +
      (cur ? '<p class="muted center" style="margin:0">' + esc(isW ? cur[1] : cur[2]) + '</p>' : '<p class="muted center" style="margin:0">Seret atau ketik kad yang betul ke petak seterusnya.</p>') +
      '<div class="steps">' + list.slice(Math.max(0, done - 3), done).map(function (x, k) { return '<div class="step"><span class="no">' + (Math.max(0, done - 3) + k + 1) + '</span>' + esc(isW ? x[0] : x[0]) + '</div>'; }).join("") +
      (done < list.length ? '<div class="step next drop" id="slot"><span class="no">' + (done + 1) + '</span>Apa seterusnya?</div>' : "") + '</div>' +
      '<div class="picks">' + cands.map(function (k) { return '<button class="pick" data-k="' + k + '">' + esc(list[k][0]) + '</button>'; }).join("") + '</div>' + FOOT);
    on("[data-tab]", function (el) { replace(scrSolat, el.getAttribute("data-tab")); });
    $$("[data-k]").forEach(function (el) { var k = +el.getAttribute("data-k");
      function tryIt() { if (k === order[done]) { done++; SFX.ok(); addStars(1); say(list[k][0], "ms");
          if (done === list.length) { var sc = Math.max(0, list.length - mistakes); if (isW) p.games.wuduk = 1; else p.games.solat = 1; save(); SFX.win(); confetti();
            setTimeout(function () { replace(scrWin, { title: isW ? "Tertib wuduk" : "Tertib solat", score: sc, total: list.length, ctx: null }); }, 1300); draw(); }
          else draw(); }
        else { mistakes++; SFX.no(); el.classList.add("shake"); setTimeout(function () { el.classList.remove("shake"); }, 400); say("Belum betul. Cuba lagi.", "ms"); } }
      draggable(el, tryIt, tryIt); });
  }
  draw();
}

/* ================= 3. KEDAI RUNCIT ================= */
function shopper(name) { var girlNames = ["Aminah", "Siti", "Aisyah", "Fatimah"]; return girlNames.indexOf(name) >= 0 ? girl("#B9A6F2") : boy(); }
function scrKedai() {
  theme("butter"); var p = P(), round = 0, score = 0, N = 8;
  function step() {
    if (round >= N) { p.games.kedai += score; save(); return replace(scrWin, { title: "Kedai Runcit", score: score, total: N, ctx: null }); }
    var name = pick(KEDAI_NAMES), item = pick(KEDAI_ITEMS), y = young(), type = y ? (round % 3 === 2 ? "pay" : "count") : (round % 2 ? "pay" : "count");
    var head = topBar("Kedai Runcit", "Pelanggan " + (round + 1) + " daripada " + N, starPill()) +
      '<div class="shop"><div class="awning"></div><div class="inner"><svg viewBox="0 6 56 62" width="90" height="100" aria-hidden="true">' + shopper(name) + '</svg><div class="bubble" id="bub"></div></div></div>';
    if (type === "count") {
      var add = y ? Math.random() < .7 : Math.random() < .5, a, b, ans;
      if (add) { a = rnd(1, y ? 5 : 9); b = rnd(1, y ? 5 : 9); ans = a + b; } else { a = rnd(y ? 3 : 6, y ? 9 : 15); b = rnd(1, a - 1); ans = a - b; }
      var txt = add ? name + " beli " + a + " " + item[1] + ", tambah " + b + " " + item[1] + " lagi." : name + " ada " + a + " " + item[1] + ". " + (name.length ? "Dia makan " : "") + b + " " + item[1] + ".";
      var ask = add ? "Semuanya berapa?" : "Tinggal berapa?";
      var opts = shuffle([ans].concat(shuffle([ans - 1, ans + 1, ans + 2, ans - 2].filter(function (x) { return x >= 0 && x !== ans; })).slice(0, 3)));
      render(head + '<div class="counter">' + new Array(a + 1).join(item[0]) + '<span class="op">' + (add ? "+" : "−") + '</span>' + (add ? new Array(b + 1).join(item[0]) : '<span style="opacity:.35">' + new Array(b + 1).join(item[0]) + '</span>') + '</div>' +
        '<div class="opts" style="grid-template-columns:repeat(4,1fr)">' + opts.map(function (o) { return '<button class="opt disp" style="font-size:28px" data-o="' + o + '">' + o + '</button>'; }).join("") + '</div><div id="fb"></div>' + FOOT);
      $("#bub").innerHTML = '<b>' + esc(txt) + '</b>' + esc(ask);
      say(txt + " " + ask, "ms");
      on("[data-o]", function (el) { if ($("#nx")) return; var ok = +el.getAttribute("data-o") === ans; if (ok) { score++; addStars(1); SFX.kring(); } else SFX.no();
        $$("[data-o]").forEach(function (b2) { if (+b2.getAttribute("data-o") === ans) b2.classList.add("right"); }); if (!ok) el.classList.add("wrong");
        $("#fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + ' pop">' + (ok ? "Kring! ⭐ Betul, " + ans + "!" : "Jawapannya " + ans + ".") + '</div><button class="btn ink block" id="nx" style="margin-top:10px">Pelanggan seterusnya →</button>';
        say(ok ? "Betul! " + ans : "Jawapannya " + ans, "ms"); on("#nx", function () { round++; step(); }); });
      return;
    }
    /* bayar dengan syiling */
    var coins = y ? COINS.slice(0, 3) : COINS, price = y ? rnd(1, 9) * 10 : rnd(3, 30) * 10, paid = 0, inLaci = [];
    function fmt(s) { return s >= 100 ? "RM" + (s / 100).toFixed(2) : s + " sen"; }
    render(head + '<div class="counter" style="font-size:44px">' + item[0] + '<span class="op" style="font-size:26px">' + fmt(price) + '</span></div>' +
      '<div class="dark" style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;font-weight:800"><span>Masukkan duit ke laci</span><span id="paid" style="color:#FFC93C">' + fmt(0) + '</span></div>' +
      '<div class="coins">' + coins.map(function (c) { return '<button class="coin' + (c[0] === 50 ? " gold" : c[0] === 100 ? " note" : c[0] === 500 ? " note five" : "") + '" data-c="' + c[0] + '" aria-label="' + c[1] + '">' + c[1].replace(" sen", "s") + '</button>'; }).join("") + '</div>' +
      '<div class="laci drop" id="laci">🗄️ Laci duit</div><div class="row"><button class="btn white small" id="undo">Keluarkan</button><button class="btn small" id="pay">Bayar</button></div></div><div id="fb"></div>' + FOOT);
    var t = name + " mahu beli " + item[1] + ". Harganya " + fmt(price) + ". Tolong kira duitnya.";
    $("#bub").innerHTML = '<b>' + esc(name + " beli " + item[1] + ".") + '</b>Harga ' + fmt(price) + '. Masukkan duit yang cukup.'; say(t, "ms");
    function upd() { $("#paid").textContent = fmt(paid); $("#laci").innerHTML = inLaci.length ? inLaci.map(function (c) { return '<span class="c">' + fmt(c) + '</span>'; }).join("") : "🗄️ Laci duit"; }
    $$("[data-c]").forEach(function (el) { var v = +el.getAttribute("data-c"); function drop() { inLaci.push(v); paid += v; SFX.kring(); upd(); } draggable(el, drop, drop); });
    on("#undo", function () { if (inLaci.length) { paid -= inLaci.pop(); upd(); } });
    on("#pay", function () { if ($("#nx")) return; var ok = paid === price;
      if (paid < price) { SFX.no(); toast("Belum cukup. Kurang " + fmt(price - paid) + "."); return; }
      if (ok) { score++; addStars(2); SFX.kring(); setTimeout(SFX.win, 300); }
      $("#fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + ' pop">' + (ok ? "Kring! ⭐ Tepat " + fmt(price) + "!" : "Terlebih " + fmt(paid - price) + ". Baki perlu dipulangkan.") + '</div><button class="btn ink block" id="nx" style="margin-top:10px">Pelanggan seterusnya →</button>';
      say(ok ? "Kring! Terima kasih!" : "Terlebih bayar. Baki " + fmt(paid - price), "ms"); on("#nx", function () { round++; step(); }); });
  }
  step();
}

/* ================= 4. BAHASA & CERITA NABI ================= */
function scrBahasa(tab) {
  theme("lilac"); var p = P();
  var tabs = '<div class="seg"><button data-tab="tri" class="' + (tab === "tri" ? "on" : "") + '">Dengar &amp; Sebut</button><button data-tab="nuh" class="' + (tab === "nuh" ? "on" : "") + '">Cerita Nabi Nuh</button><button data-tab="kuiz3" class="' + (tab === "kuiz3" ? "on" : "") + '">Kuiz</button></div>';
  function wireTabs() { on("[data-tab]", function (el) { replace(scrBahasa, el.getAttribute("data-tab")); }); }
  if (tab === "tri") {
    render(topBar("Bahasa &amp; Nabi", "Ketik gambar · dengar 3 bahasa", starPill()) + tabs +
      '<div class="lgrid c3">' + TRI.map(function (x, k) { return '<button class="lt" data-k="' + k + '" style="min-height:116px;gap:2px"><span class="e">' + x[0] + '</span><span class="w" style="font-size:14px">' + x[1] + '</span><span class="n" style="font-size:12px;color:#3E9C4B">' + x[2] + '</span><span class="a" style="font-size:22px">' + x[3] + '</span></button>'; }).join("") + '</div>' + FOOT);
    on("[data-k]", function (el) { var x = TRI[+el.getAttribute("data-k")]; el.classList.add("pop"); setTimeout(function () { el.classList.remove("pop"); }, 400);
      sayParts([[x[1], "ms"], [x[2], "en"], [x[3], "ar"]]); });
    return wireTabs();
  }
  if (tab === "kuiz3") {
    var qs = []; shuffle(TRI).slice(0, 10).forEach(function (x, i) { var oth = shuffle(TRI.filter(function (y) { return y !== x; })).slice(0, 2);
      qs.push(i % 3 === 0 ? { text: "What is this in English?", answer: x[2], wrong: oth.map(function (y) { return y[2]; }), v: x[0] }
        : i % 3 === 1 ? { text: "Apakah ini dalam bahasa Arab?", answer: x[3], wrong: oth.map(function (y) { return y[3]; }), v: x[0], ar: true }
        : { text: "'" + x[2] + "' dalam Bahasa Melayu ialah ...", answer: x[1], wrong: oth.map(function (y) { return y[1]; }), v: "" }); });
    stack.pop(); return go(scrBelon, { t: "3 bahasa", lang: "ms" }, qs);
  }
  /* Cerita Nabi Nuh */
  var phase = "intro", line = 0, inArk = [];
  function ark() { return '<div class="ark"><svg viewBox="0 0 354 300" preserveAspectRatio="none" aria-hidden="true"><rect width="354" height="300" fill="' + (phase === "after" ? "#2B3A6B" : "#3A4C86") + '"/>' +
    (phase === "after" ? '<path d="M20 30 L14 60 M60 20 L54 50 M110 34 L104 64 M170 22 L164 52 M230 30 L224 60 M290 20 L284 50 M330 36 L324 66" stroke="#8FD3F4" stroke-width="3" stroke-linecap="round"/>' : '<circle cx="300" cy="50" r="26" fill="#FFC93C"/>') +
    '<path d="M60 138 L294 138 L262 206 L92 206 Z" fill="#C98A4B"/><path d="M70 160 H284 M80 182 H274" stroke="#8B5A2B" stroke-width="4"/><rect x="104" y="94" width="146" height="44" rx="6" fill="#E3B27A"/><rect x="124" y="106" width="20" height="18" rx="4" fill="#1D2B53"/><rect x="167" y="106" width="20" height="18" rx="4" fill="#1D2B53"/><rect x="210" y="106" width="20" height="18" rx="4" fill="#1D2B53"/>' +
    '<path d="M0 ' + (phase === "after" ? 190 : 214) + ' Q30 200 60 214 Q90 228 120 214 Q150 200 180 214 Q210 228 240 214 Q270 200 300 214 Q330 228 354 214 L354 300 L0 300 Z" fill="#4FA3D9"/>' +
    (phase === "end" ? '<path d="M0 230 L80 170 L150 230 Z" fill="#7FD48A"/>' : "") + '</svg><div class="in">' + inArk.map(function (a) { return a[0] + a[0]; }).join(" ") + '</div><span class="count">' + inArk.length + ' / ' + NUH.animals.length + ' pasangan</span></div>'; }
  function draw() {
    var txt = phase === "intro" ? NUH.intro[line] : phase === "animals" ? "Ketik haiwan untuk bawa sepasang ke dalam bahtera!" : phase === "after" ? NUH.after[line] : NUH.lesson;
    render(topBar("Cerita Nabi Nuh a.s.", "Bawa haiwan berpasangan", starPill()) + tabs + ark() + '<div class="story pop">' + esc(txt) + '</div>' +
      (phase === "animals" ? '<div class="animals">' + NUH.animals.map(function (a, k) { var g = inArk.indexOf(a) >= 0; return '<button class="animal' + (g ? " gone" : "") + '" data-a="' + k + '"' + (g ? " disabled" : "") + '>' + a[0] + a[0] + '<small>' + a[1] + '</small></button>'; }).join("") + '</div>'
        : '<div class="row"><button class="btn white" id="rep">🔊 Dengar</button><button class="btn ink" id="nx">' + (phase === "end" ? "Selesai ⭐" : "Seterusnya →") + '</button></div>') + FOOT);
    say(txt, "ms");
    on("#rep", function () { say(txt, "ms"); });
    on("#nx", function () {
      if (phase === "intro") { line++; if (line >= NUH.intro.length) { phase = "animals"; line = 0; } }
      else if (phase === "after") { line++; if (line >= NUH.after.length) { phase = "end"; } }
      else if (phase === "end") { p.games.nuh = true; save(); addStars(5); return replace(scrWin, { title: "Cerita Nabi Nuh a.s.", score: NUH.animals.length, total: NUH.animals.length, ctx: null }); }
      draw(); });
    on("[data-a]", function (el) { var a = NUH.animals[+el.getAttribute("data-a")]; if (inArk.indexOf(a) >= 0) return; inArk.push(a); SFX.step(); addStars(1); say("Sepasang " + a[1] + " masuk ke dalam bahtera.", "ms");
      if (inArk.length === NUH.animals.length) { phase = "after"; line = 0; SFX.win(); setTimeout(draw, 1200); } else draw(); });
  }
  draw();
  wireTabs();
}

/* ================= 5. PUZZLE ADAB ================= */
function sceneSvg(sc) {
  var g = '<g transform="translate(52 0) scale(2.6)">' + girl("#B9A6F2") + '</g>';
  var extra = { makan: '<ellipse cx="200" cy="186" rx="44" ry="10" fill="#E6E9F2"/><circle cx="188" cy="180" r="10" fill="#fff"/><circle cx="208" cy="180" r="8" fill="#FFC93C"/>',
    tandas: '<rect x="176" y="40" width="58" height="150" rx="6" fill="#8FD3F4" stroke="#1D2B53" stroke-width="3"/><circle cx="222" cy="118" r="4" fill="#1D2B53"/><text x="205" y="80" font-size="22" text-anchor="middle">🚻</text>',
    masjid: '<rect x="176" y="70" width="58" height="120" rx="4" fill="#fff" stroke="#1D2B53" stroke-width="3"/><path d="M176 70 Q205 30 234 70 Z" fill="#5CC46A" stroke="#1D2B53" stroke-width="3"/><rect x="194" y="130" width="22" height="60" rx="11" fill="#1D2B53"/>',
    tidur: '<rect x="160" y="150" width="90" height="34" rx="10" fill="#B9A6F2"/><text x="214" y="120" font-size="30" text-anchor="middle">🌙</text>',
    kawan: '<g transform="translate(178 96) scale(1.4)">' + boy() + '</g>', bersin: '<text x="210" y="100" font-size="40" text-anchor="middle">🤧</text>',
    rumah: '<text x="210" y="150" font-size="70" text-anchor="middle">🏠</text>', kereta: '<text x="210" y="160" font-size="70" text-anchor="middle">🚗</text>' }[sc] || "";
  return '<svg viewBox="0 0 260 210" width="260" height="210" aria-hidden="true">' + g + extra + '</svg>';
}
function scrAdab(idx) {
  theme("mint"); var p = P(); if (idx >= ADAB.length) idx = 0;
  var a = ADAB[idx], opts = shuffle([a.ans].concat(a.wrong)), mouth = a.target === "mulut", tgt = mouth ? "left:93px;top:80px;width:62px;height:40px" : a.target === "pintu" ? "left:58%;top:24%;width:70px;height:110px" : "left:62%;top:74%;width:110px;height:44px";
  render(topBar("Puzzle Adab", "Soalan " + (idx + 1) + " daripada " + ADAB.length, starPill()) +
    '<div class="card" style="display:flex;flex-direction:column;gap:8px;align-items:center"><b class="disp center" style="font-size:22px;line-height:1.15">' + esc(a.q) + '</b>' +
    '<div class="scene" style="width:260px">' + sceneSvg(a.scene) + '<div class="target drop" style="' + tgt + '">' + (mouth ? "" : "Seret ke sini") + '</div></div>' +
    '<span class="muted">Seret jawapan yang betul ke ' + (mouth ? "mulut" : a.target) + '</span>' +
    '<div class="row" style="justify-content:center">' + opts.map(function (o, k) { return '<button class="pick" data-o="' + k + '">' + esc(o) + '</button>'; }).join("") + '</div></div><div id="res"></div>' + FOOT);
  say(a.q, "ms");
  $$("[data-o]").forEach(function (el) { var o = opts[+el.getAttribute("data-o")];
    function tryIt() { if ($("#nx")) return; if (o === a.ans) { SFX.win(); confetti(); addStars(2); p.games.adab[idx] = 1; save(); el.style.visibility = "hidden";
        $("#res").innerHTML = (a.doa ? '<div class="doa pop"><span class="t">HADIAH: DOA HARIAN</span><span class="a" lang="ar">' + a.doa[0] + '</span><span style="font-size:14px;font-weight:700;line-height:1.45">' + esc(a.doa[1]) + '</span></div>' : '<div class="fb ok pop">⭐ Betul! ' + esc(a.ans) + '</div>') +
          '<div class="row" style="margin-top:10px">' + (a.doa ? '<button class="btn white" id="hd">🔊 Dengar maksud</button>' : "") + '<button class="btn ink" id="nx">' + (idx < ADAB.length - 1 ? "Soalan seterusnya →" : "Selesai") + '</button></div>';
        say("Betul! " + a.ans + (a.doa ? ". " + a.doa[1] : ""), "ms");
        on("#hd", function () { say(a.doa[1], "ms"); });
        on("#nx", function () { if (idx < ADAB.length - 1) replace(scrAdab, idx + 1); else replace(scrWin, { title: "Puzzle Adab", score: Object.keys(p.games.adab).length, total: ADAB.length, ctx: null }); });
        $("#res").scrollIntoView({ behavior: "smooth", block: "end" }); }
      else { SFX.no(); el.classList.add("shake"); setTimeout(function () { el.classList.remove("shake"); }, 400); say("Cuba lagi.", "ms"); } }
    draggable(el, tryIt, tryIt); });
}

/* mula */
start();
