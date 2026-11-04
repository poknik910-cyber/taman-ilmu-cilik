/* Taman Ilmu Cilik — teras app
   © Hak milik poknik910@gmail.com */
var OWNER = "poknik910@gmail.com", WA = "60199409950", WA_SHOW = "+60 19-940 9950", APP = "Taman Ilmu Cilik";
var DEFAULT_UPDATE_URL = "https://poknik910-cyber.github.io/taman-ilmu-cilik/";
var FOOT = '<div class="foot">© Hak milik ' + OWNER + ' · Cadangan &amp; penambahbaikan: emel atau WhatsApp ' + WA_SHOW + '</div>';

/* ================= storan ================= */
var MEM = {};
function sget(k) { try { var v = localStorage.getItem("tic_" + k); return v === null ? (k in MEM ? MEM[k] : null) : v; } catch (e) { return k in MEM ? MEM[k] : null; } }
function sset(k, v) { MEM[k] = v; try { localStorage.setItem("tic_" + k, v); } catch (e) { if (/^photo/.test(k)) toast("Gambar terlalu besar untuk disimpan."); } }
function sdel(k) { delete MEM[k]; try { localStorage.removeItem("tic_" + k); } catch (e) {} }
var S = (function () { var d = null; try { d = JSON.parse(sget("state") || "null"); } catch (e) {} d = d || {};
  d.players = d.players || []; d.cur = d.cur || null; d.voiceMode = d.voiceMode || "auto"; d.voice = d.voice !== false; d.phoneBad = d.phoneBad || {}; return d; })();
function save() { sset("state", JSON.stringify(S)); }
function P() { for (var i = 0; i < S.players.length; i++) if (S.players[i].id === S.cur) return S.players[i]; return S.players[0] || null; }
function newPlayer(name, age, avatar) {
  return { id: "p" + Date.now().toString(36) + Math.floor(Math.random() * 1000), name: name, age: age, avatar: avatar, photo: false,
    stars: 0, best: {}, games: { iqra: 0, alif: {}, jawi: {}, sambung: 0, wuduk: 0, solat: 0, kedai: 0, nuh: false, adab: {} }, stickers: 0, certs: {}, level: levelFor(age) };
}
function levelFor(a) { return a <= 6 ? "pra" : "t" + Math.min(6, a - 6); }
function young() { var p = P(); return !p || p.age <= 7; }
function addStars(n) { var p = P(); p.stars += n; var before = p.stickers; p.stickers = Math.min(STICKERS.length, Math.floor(p.stars / 25)); save(); return p.stickers > before; }
var STICKERS = ["🌟","🌙","🕌","🐪","🌴","📖","🐘","🦁","🐢","🦋","🌈","🍉","🚀","🏆","🎈","🐬","🌻","🍎","🎨","🧸","🐝","🦒","⛵","🎁","👑"];

/* ================= utiliti ================= */
var app = document.getElementById("app");
function $(s) { return app.querySelector(s); }
function $$(s) { return Array.prototype.slice.call(app.querySelectorAll(s)); }
function on(s, fn) { $$(s).forEach(function (el) { el.addEventListener("click", function (e) { fn(el, e); }); }); }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
var shuffle = GEN.shuffle, pick = GEN.pick, rnd = GEN.rnd;
function isAr(s) { return /[؀-ۿ]/.test(s); }
function theme(t) { document.body.className = "t-" + t; }
var tm = null; function toast(m) { var t = document.getElementById("toast"); t.textContent = m; t.hidden = false; clearTimeout(tm); tm = setTimeout(function () { t.hidden = true; }, 2600); }
var modalOpen = false;
function modal(html, wire) { var m = document.getElementById("modal"); m.innerHTML = '<div class="box">' + html + '</div>'; m.hidden = false; modalOpen = true;
  Array.prototype.forEach.call(m.querySelectorAll("[data-close]"), function (b) { b.addEventListener("click", closeModal); }); if (wire) wire(m); }
function closeModal() { var m = document.getElementById("modal"); m.hidden = true; m.innerHTML = ""; modalOpen = false; }
function confetti() {
  var cols = ["#FF7A59", "#FFC93C", "#5CC46A", "#4FA3D9", "#B9A6F2"];
  for (var i = 0; i < 36; i++) { var c = document.createElement("i"); c.className = "confetti"; c.style.left = Math.random() * 100 + "vw"; c.style.background = cols[i % 5];
    c.style.animationDelay = Math.random() * .6 + "s"; document.body.appendChild(c); (function (c) { setTimeout(function () { c.remove(); }, 2600); })(c); }
}

/* ================= bunyi ================= */
var actx = null;
function ac() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) {} return actx; }
function tone(freqs, type, gap, len, vol) { var a = ac(); if (!a) return; freqs.forEach(function (f, i) { var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * gap;
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + len + .02); }); }
var SFX = {
  ok: function () { tone([660, 880], "triangle", .12, .18, .25); },
  no: function () { tone([300, 220], "square", .12, .18, .1); },
  pop: function () { tone([900, 1300], "sine", .04, .1, .2); },
  kring: function () { tone([1568, 2093, 1568, 2093], "triangle", .07, .25, .18); },
  win: function () { tone([523, 659, 784, 1047], "triangle", .12, .3, .25); },
  step: function () { tone([440], "sine", 0, .12, .12); }
};

/* ================= suara ================= */
var AK = { ms: {}, en: {}, ar: {} }, AKL = { ms: {}, en: {}, ar: {} };
try { ["ms", "en", "ar"].forEach(function (l) { (window.AUDIO_KEYS && AUDIO_KEYS[l] || "").split(",").forEach(function (k) { if (k) AK[l][k] = 1; }); (window.AUDIO_KEYS_LOCAL && AUDIO_KEYS_LOCAL[l] || "").split(",").forEach(function (k) { if (k) { AKL[l][k] = 1; AK[l][k] = 1; } }); }); } catch (e) {}
function clipPath(l, k) { return (AKL[l][k] || !window.AUDIO_KEYS_LOCAL ? "" : updBase()) + "audio/" + l + "/" + k + ".mp3"; }
var hasClips = !!window.AUDIO_KEYS, clipQ = [], clipEl = null, clipGen = 0, ttsWatch = null, lastTtsStart = 0;
function clipsFor(text, lang) { var out = [];
  VOICE.segs(text, lang).forEach(function (seg) { var k = VOICE.key(lang, seg);
    if (AK[lang][k]) { out.push(clipPath(lang, k)); return; }
    VOICE.words(seg).forEach(function (w) { var k2 = VOICE.key(lang, w); if (AK[lang][k2]) out.push(clipPath(lang, k2)); }); });
  return out; }
function playList(list, done) { stopClips(); if (!list.length) { if (done) done(); return false; } clipQ = list.slice(); var gen = ++clipGen;
  (function next() { if (gen !== clipGen) return; if (!clipQ.length) { if (done) done(); return; } clipEl = new Audio(clipQ.shift()); clipEl.onended = next; clipEl.onerror = next;
    try { var p = clipEl.play(); if (p && p.catch) p.catch(function () { next(); }); } catch (e) { next(); } })(); return true; }
function stopClips() { clipGen++; clipQ = []; if (clipEl) { try { clipEl.pause(); } catch (e) {} clipEl = null; } }
window.onTtsEvent = function (ev) { if (ev === "start") lastTtsStart = Date.now(); };
/* bahagian: [[teks, bahasa], ...] dibaca berturut-turut */
function sayParts(parts) {
  if (!S.voice) return; stopSpeak();
  var mode = S.voiceMode, langs = parts.map(function (p) { return p[1]; });
  var clipOnly = mode === "app" || (mode === "auto" && langs.some(function (l) { return S.phoneBad[l]; })) || langs.indexOf("ar") >= 0 && !(window.Android && mode === "phone");
  var all = []; parts.forEach(function (p) { all = all.concat(clipsFor(VOICE.sayify(p[0], p[1]), p[1])); });
  if (clipOnly && hasClips && all.length) { playList(all); return; }
  if (window.Android && window.Android.speak && parts.length === 1) {
    var lang = parts[0][1], r = "error"; try { r = String(window.Android.speak(VOICE.sayify(parts[0][0], lang), lang)); } catch (e) {}
    if (mode === "phone") return;
    if (r === "ok" || r === "wait") { var asked = Date.now();
      ttsWatch = setTimeout(function () { if (lastTtsStart < asked) { S.phoneBad[lang] = true; save(); try { window.Android.stopSpeak(); } catch (e) {} playList(all); } }, r === "wait" ? 4500 : 2500); return; }
    S.phoneBad[lang] = true; save(); playList(all); return;
  }
  if (!window.Android && mode !== "app" && window.speechSynthesis && parts.every(function (p) { return browserVoice(p[1]); })) {
    try { speechSynthesis.cancel(); parts.forEach(function (p) { var u = new SpeechSynthesisUtterance(VOICE.sayify(p[0], p[1])); var v = browserVoice(p[1]); u.voice = v; u.lang = v.lang; u.rate = .9; speechSynthesis.speak(u); }); return; } catch (e) {}
  }
  playList(all);
}
function say(text, lang) { sayParts([[text, lang || "ms"]]); }
function browserVoice(lang) { try { var vs = speechSynthesis.getVoices() || [], re = lang === "en" ? /^en/i : lang === "ar" ? /^ar/i : /^(ms|id|in)[-_]?/i;
  for (var i = 0; i < vs.length; i++) if (re.test(vs[i].lang)) return vs[i]; } catch (e) {} return null; }
try { if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = function () {}; } } catch (e) {}
function stopSpeak() { stopClips(); clearTimeout(ttsWatch); try { if (window.Android && window.Android.stopSpeak) window.Android.stopSpeak(); } catch (e) {} try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }

/* ================= watak ================= */
var FACE = '<ellipse cx="23.5" cy="29.5" rx="1.9" ry="2.3" fill="#1D2B53"/><ellipse cx="32.5" cy="29.5" rx="1.9" ry="2.3" fill="#1D2B53"/><circle cx="24.2" cy="28.7" r="0.6" fill="#fff"/><circle cx="33.2" cy="28.7" r="0.6" fill="#fff"/><ellipse cx="20.5" cy="34" rx="2.4" ry="1.5" fill="#F29C8A"/><ellipse cx="35.5" cy="34" rx="2.4" ry="1.5" fill="#F29C8A"/><path d="M25 35.5 Q28 38.5 31 35.5" stroke="#1D2B53" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
function girl(c) { c = c || "#5CC46A"; return '<path d="M28 6 C15 6 9 17 10 29 C10.5 38 8 46 5 55 Q28 60 51 55 C48 46 45.5 38 46 29 C47 17 41 6 28 6 Z" fill="' + c + '"/><path d="M14 40 Q28 50 42 40" stroke="rgba(0,0,0,.15)" stroke-width="1.5" fill="none"/><ellipse cx="28" cy="29" rx="11" ry="12.5" fill="#F6C9A3"/><path d="M16.5 26 C17 15 39 15 39.5 26" stroke="rgba(0,0,0,.18)" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + FACE + '<circle cx="28" cy="45" r="2.2" fill="#FFC93C"/>'; }
function boy(c) { c = c || "#8FD3F4"; return '<path d="M9 56 C11 46 19 42 28 42 C37 42 45 46 47 56 Z" fill="' + c + '"/><path d="M23 42 L28 49 L33 42" stroke="#1D2B53" stroke-width="1.6" fill="none" stroke-linejoin="round"/><circle cx="15" cy="30" r="3" fill="#E3A97E"/><circle cx="41" cy="30" r="3" fill="#E3A97E"/><circle cx="28" cy="29" r="13" fill="#EDB98F"/><path d="M15.5 23 C15.5 11 40.5 11 40.5 23 L40.5 24.5 L15.5 24.5 Z" fill="#fff" stroke="#1D2B53" stroke-width="1.5" stroke-linejoin="round"/><path d="M18 20.5 L20.5 18.5 L23 20.5 L25.5 18.5 L28 20.5 L30.5 18.5 L33 20.5 L35.5 18.5 L38 20.5" stroke="#5CC46A" stroke-width="1.4" fill="none"/>' + FACE; }
function cat() { return '<path d="M15 22 L17 8 L25 17 Z M41 22 L39 8 L31 17 Z" fill="#FFB347"/><circle cx="28" cy="31" r="17" fill="#FFB347"/>' + FACE.replace(/F29C8A/g, "FF8F6B") + '<path d="M12 33 L20 34 M12 37 L20 36 M44 33 L36 34 M44 37 L36 36" stroke="#1D2B53" stroke-width="1.2"/>'; }
function charSvg(kind, size) { var inner = kind === "boy" ? boy() : kind === "cat" ? cat() : girl(); return '<svg viewBox="0 0 56 56" width="' + (size || 56) + '" height="' + (size || 56) + '" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#fff"/>' + inner + '</svg>'; }
function avatarHtml(p, size) { if (!p) return charSvg("girl", size); if (p.photo) { var src = sget("photo_" + p.id); if (src) return '<img src="' + src + '" alt="">'; } return charSvg(p.avatar, size); }

/* ================= navigasi ================= */
var stack = [];
function go(fn) { var a = [].slice.call(arguments, 1); stack.push({ fn: fn, a: a }); show(); }
function replace(fn) { var a = [].slice.call(arguments, 1); stack.pop(); stack.push({ fn: fn, a: a }); show(); }
function home() { stack = []; go(scrHome); }
var cleanup = [];
function show() { stopSpeak(); cleanup.forEach(function (f) { try { f(); } catch (e) {} }); cleanup = []; window.scrollTo(0, 0); var t = stack[stack.length - 1]; t.fn.apply(null, t.a); $$("[data-back]").forEach(function (b) { b.addEventListener("click", back); }); }
function back() { if (modalOpen) { closeModal(); return true; } if (stack.length > 1) { stack.pop(); show(); return true; } return false; }
window.onAndroidBack = function () { return back(); };
function render(html) { app.innerHTML = '<div class="screen">' + html + '</div>'; }
function topBar(title, sub, right) { return '<div class="top"><button class="back" data-back aria-label="Kembali"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 L7 12 L15 20" stroke="#1D2B53" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1>' + title + (sub ? '<span class="sub">' + sub + '</span>' : '') + '</h1>' + (right || "") + '</div>'; }
function starPill() { return '<span class="pill sun"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z" fill="#1D2B53"/></svg><span id="starN">' + (P() ? P().stars : 0) + '</span></span>'; }

/* ================= seret & lepas ================= */
/* el boleh diseret ke mana-mana .drop; onDrop(dropEl) pulangkan true jika diterima. Ketik juga berfungsi (onTap). */
function draggable(el, onDrop, onTap) {
  var sx, sy, ghost = null, moved = false, ox, oy;
  function pt(e) { var t = e.touches ? e.touches[0] : e; return { x: t.clientX, y: t.clientY }; }
  function hit(x, y) { var found = null; $$(".drop").forEach(function (d) { var r = d.getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) found = d; }); return found; }
  function down(e) { var p = pt(e); sx = p.x; sy = p.y; moved = false; var r = el.getBoundingClientRect(); ox = p.x - r.left; oy = p.y - r.top;
    document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); }
  function move(e) { var p = pt(e); if (!moved && Math.abs(p.x - sx) + Math.abs(p.y - sy) < 8) return;
    if (!moved) { moved = true; ghost = el.cloneNode(true); ghost.classList.add("dragging"); var r = el.getBoundingClientRect(); ghost.style.width = r.width + "px"; ghost.style.height = r.height + "px"; document.body.appendChild(ghost); el.style.opacity = ".3"; }
    ghost.style.left = (p.x - ox) + "px"; ghost.style.top = (p.y - oy) + "px";
    $$(".drop").forEach(function (d) { d.classList.remove("hot"); }); var h = hit(p.x, p.y); if (h) h.classList.add("hot"); }
  function up(e) { document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up);
    $$(".drop").forEach(function (d) { d.classList.remove("hot"); });
    if (!moved) { if (onTap) onTap(); return; }
    var p = { x: e.clientX, y: e.clientY }, h = hit(p.x, p.y); if (ghost) ghost.remove(); ghost = null; el.style.opacity = "";
    if (h) onDrop(h); }
  el.addEventListener("pointerdown", down);
}

/* ================= visual soalan ================= */
function clockSvg(h, m) { var ticks = ""; for (var i = 1; i <= 12; i++) { var a = (i * 30 - 90) * Math.PI / 180; ticks += '<text x="' + (100 + 70 * Math.cos(a)).toFixed(1) + '" y="' + (100 + 70 * Math.sin(a) + 7).toFixed(1) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#1D2B53" font-family="Nunito">' + i + '</text>'; }
  m = m || 0; var ha = ((h % 12) + m / 60) * 30 - 90, ma = m * 6 - 90, hr = ha * Math.PI / 180, mr = ma * Math.PI / 180;
  return '<svg viewBox="0 0 200 200" role="img" aria-label="Jam"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#4FA3D9" stroke-width="8"/>' + ticks +
    '<line x1="100" y1="100" x2="' + (100 + 44 * Math.cos(hr)).toFixed(1) + '" y2="' + (100 + 44 * Math.sin(hr)).toFixed(1) + '" stroke="#FF7A59" stroke-width="9" stroke-linecap="round"/>' +
    '<line x1="100" y1="100" x2="' + (100 + 66 * Math.cos(mr)).toFixed(1) + '" y2="' + (100 + 66 * Math.sin(mr)).toFixed(1) + '" stroke="#1D2B53" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#1D2B53"/></svg>'; }
function shapeSvg(n) { var f = 'fill="#FFC93C" stroke="#1D2B53" stroke-width="5" stroke-linejoin="round"';
  var inner = { bulatan: '<circle cx="100" cy="100" r="78" ' + f + '/>', segitiga: '<polygon points="100,20 182,170 18,170" ' + f + '/>', segiempatsama: '<rect x="28" y="28" width="144" height="144" ' + f + '/>', segiempattepat: '<rect x="10" y="50" width="180" height="100" ' + f + '/>',
    kon: '<path d="M100 18 L168 160 A68 20 0 0 1 32 160 Z" ' + f + '/>' }[n] || ""; return '<svg viewBox="0 0 200 200" role="img" aria-label="bentuk">' + inner + '</svg>'; }
function fracSvg(n, d) { var s = ""; for (var i = 0; i < d; i++) { var a0 = (i * 360 / d - 90) * Math.PI / 180, a1 = ((i + 1) * 360 / d - 90) * Math.PI / 180;
  s += '<path d="M100 100 L' + (100 + 80 * Math.cos(a0)).toFixed(1) + ' ' + (100 + 80 * Math.sin(a0)).toFixed(1) + ' A80 80 0 ' + (360 / d > 180 ? 1 : 0) + ' 1 ' + (100 + 80 * Math.cos(a1)).toFixed(1) + ' ' + (100 + 80 * Math.sin(a1)).toFixed(1) + ' Z" fill="' + (i < n ? "#FF7A59" : "#fff") + '" stroke="#1D2B53" stroke-width="5" stroke-linejoin="round"/>'; }
  return '<svg viewBox="0 0 200 200" role="img" aria-label="pecahan">' + s + '</svg>'; }
function visual(v) {
  if (!v) return "";
  var m;
  if ((m = /^clock:(\d+)(?::(\d+))?$/.exec(v))) return '<div class="visual">' + clockSvg(+m[1], +(m[2] || 0)) + '</div>';
  if (v.indexOf("shape:") === 0) return '<div class="visual">' + shapeSvg(v.slice(6)) + '</div>';
  if (v.indexOf("frac:") === 0) { var p = v.split(":"); return '<div class="visual">' + fracSvg(+p[1], +p[2]) + '</div>'; }
  if (v.indexOf("picto:") === 0) return '<div class="visual"><table style="width:100%;border-collapse:collapse;font-size:16px">' + v.slice(6).split("|").map(function (r) { var q = r.split("="); return '<tr><td style="font-weight:800;padding:4px">' + esc(q[0]) + '</td><td style="font-size:22px">' + new Array(+q[2] + 1).join(q[1]) + '</td></tr>'; }).join("") + '</table></div>';
  if (v.indexOf("grp:") === 0) { var g = v.slice(4).split("|"); return '<div class="visual"><div class="groups"><div><b>Kumpulan A</b>' + g[0] + '</div><div><b>Kumpulan B</b>' + g[1] + '</div></div></div>'; }
  if (v.indexOf("ar:") === 0) { var t = v.slice(3); return '<div class="visual"><div class="arb' + (t.length > 6 ? " sm" : "") + '" lang="ar">' + esc(t) + '</div></div>'; }
  if (v.indexOf("txt:") === 0) return '<div class="visual"><div class="big">' + esc(v.slice(4)) + '</div></div>';
  var count = Array.from ? Array.from(v.replace(/[️‍ ➕➖]/g, "")).length : v.length;
  return '<div class="visual"><div class="emo' + (count > 3 ? " many" : "") + '">' + v + '</div></div>';
}

/* ================= persediaan & pemain ================= */
function scrSetup(editId) {
  theme("sky");
  var p = null; S.players.forEach(function (x) { if (x.id === editId) p = x; });
  var st = { name: p ? p.name : "", age: p ? p.age : 6, avatar: p ? p.avatar : "girl", photo: p ? p.photo : false, photoData: p && p.photo ? sget("photo_" + p.id) : null };
  function draw() {
    render((editId ? topBar("Ubah pemain") : '<div class="center" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:10px"><div style="display:flex;gap:6px">' + charSvg("girl", 104) + charSvg("boy", 104) + '</div><h1 class="disp" style="margin:0;font-size:31px;line-height:1.05">Selamat datang ke<br>' + APP + '!</h1><p style="margin:0;font-weight:700">Mari kenal dulu. Siapa nama kamu?</p></div>') +
      '<div class="card" style="display:flex;flex-direction:column;gap:14px">' +
      '<div class="field"><label for="nm">Nama penuh (dicetak pada sijil)</label><textarea id="nm" class="input" rows="2" maxlength="300" placeholder="Taip nama di sini">' + esc(st.name) + '</textarea><span class="muted" id="wc"></span></div>' +
      '<div class="field"><label>Umur</label><div class="ages">' + [5, 6, 7, 8, 9, 10, 11, 12].map(function (a) { return '<button data-age="' + a + '" class="' + (st.age === a ? "on" : "") + '">' + a + '</button>'; }).join("") + '</div><span class="muted">Game dan soalan disesuaikan ikut umur.</span></div>' +
      '<div class="field"><label>Gambar profil</label><div class="avs"><label class="cam" for="ph" style="width:66px;height:66px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10px;font-weight:800;border:3px dashed #FF7A59;background:#FFF1EC">' + (st.photoData ? '<img src="' + st.photoData + '" alt="" style="width:46px;height:46px;border-radius:50%;object-fit:cover">' : '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 H8 L10 5 H14 L16 8 H20 V19 H4 Z" fill="none" stroke="#1D2B53" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="#1D2B53" stroke-width="2"/></svg>') + 'Gambar</label><input id="ph" type="file" accept="image/*" hidden>' +
      ["girl", "boy", "cat"].map(function (k) { return '<button data-av="' + k + '" class="' + (!st.photo && st.avatar === k ? "on" : "") + '" aria-label="Watak ' + k + '">' + charSvg(k, 52) + '</button>'; }).join("") + '</div>' +
      '<span class="muted">Gambar disimpan dalam telefon ini sahaja.</span></div>' +
      '<div class="err" id="err"></div><button class="btn ink block" id="go">' + (editId ? "Simpan" : "Jom main!") + '</button></div>' +
      (S.players.length && !editId ? '<button class="btn white block" id="cancel">Batal</button>' : "") + FOOT);
    var nm = $("#nm"); function wc() { var n = (nm.value.trim().match(/\S+/g) || []).length; $("#wc").textContent = n + "/30 patah perkataan"; $("#wc").style.color = n > 30 ? "var(--bad)" : ""; nm.style.height = "auto"; nm.style.height = nm.scrollHeight + 6 + "px"; }
    nm.addEventListener("input", function () { st.name = nm.value; wc(); }); wc();
    on("[data-age]", function (el) { st.age = +el.getAttribute("data-age"); draw(); });
    on("[data-av]", function (el) { st.avatar = el.getAttribute("data-av"); st.photo = false; draw(); });
    $("#ph").addEventListener("change", function (e) { var f = e.target.files && e.target.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { var img = new Image(); img.onload = function () { var s = Math.min(img.width, img.height), cv = document.createElement("canvas"); cv.width = cv.height = 256;
        cv.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256); st.photoData = cv.toDataURL("image/jpeg", .82); st.photo = true; draw(); }; img.src = rd.result; }; rd.readAsDataURL(f); });
    on("#cancel", function () { back(); });
    on("#go", function () {
      var v = st.name.replace(/\s+/g, " ").trim(), n = (v.match(/\S+/g) || []).length;
      if (v.length < 2) { $("#err").textContent = "Tulis nama dahulu (sekurang-kurangnya 2 huruf)."; return; }
      if (n > 30) { $("#err").textContent = "Nama terlalu panjang. Maksimum 30 patah perkataan."; return; }
      var pl = p || newPlayer(v, st.age, st.avatar); pl.name = v; pl.age = st.age; pl.avatar = st.avatar; pl.photo = !!(st.photo && st.photoData);
      if (pl.photo) sset("photo_" + pl.id, st.photoData); else sdel("photo_" + pl.id);
      if (!p) { pl.level = levelFor(st.age); S.players.push(pl); }
      S.cur = pl.id; save(); if (editId) { toast("Disimpan."); back(); } else home();
    });
  }
  draw();
}
function scrChoosePlayer() {
  theme("sky");
  render('<div class="center" style="padding-top:12px"><h1 class="disp" style="margin:0;font-size:30px">Siapa yang main hari ini?</h1></div><div class="players">' +
    S.players.map(function (p) { return '<button class="player" data-p="' + p.id + '"><span class="ava">' + avatarHtml(p, 48) + '</span><b>' + esc(p.name) + '</b><span class="pill sun">★ ' + p.stars + '</span></button>'; }).join("") + '</div>' + FOOT);
  on("[data-p]", function (el) { S.cur = el.getAttribute("data-p"); save(); home(); });
}

/* ================= skrin utama ================= */
function scrHome() {
  theme("sky"); var p = P();
  var st = [
    ["jawi", "Jawi &amp; Iqra'", "Iqra' 1 · m/s " + Math.min(IQRA.length, p.games.iqra + 1), '<span class="ar" style="font-size:34px">ب</span>', "#FF7A59", 22, 8],
    ["solat", "Game Solat", "Wuduk &amp; solat", "🕌", "#8FD3F4", null, 104],
    ["kedai", "Kedai Runcit", "Tambah &amp; tolak", "🏪", "#FFC93C", 18, 200],
    ["bahasa", "Bahasa &amp; Nabi", "3 bahasa · cerita", "⛵", "#B9A6F2", null, 296],
    ["adab", "Puzzle Adab", "Doa harian", "🧩", "#5CC46A", 30, 392]
  ];
  render('<div class="hello"><span class="ava">' + avatarHtml(p, 58) + '</span><div class="who"><div class="hi">Assalamualaikum,</div><div class="nm">' + esc(p.name) + '</div></div>' + starPill() + '</div>' +
    '<div class="seg"><button data-y="1" class="' + (p.age <= 7 ? "on" : "") + '">Umur 5–7</button><button data-y="0" class="' + (p.age > 7 ? "on" : "") + '">Umur 8–12</button></div>' +
    '<div class="map"><svg viewBox="0 0 390 560" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C80 80 150 110 220 90 C300 70 340 100 390 90 L390 560 L0 560 Z" fill="#7FD48A"/><path d="M0 200 C90 170 170 210 260 185 C320 170 360 190 390 185 L390 560 L0 560 Z" fill="#5CC46A"/><path d="M195 40 C120 120 300 160 200 240 C110 310 300 350 190 440 C120 495 220 520 195 560" stroke="#FFF1C2" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="345" cy="36" r="24" fill="#FFC93C"/></svg>' +
    st.map(function (s) { return '<button class="station" data-g="' + s[0] + '" style="top:' + s[6] + 'px;' + (s[5] !== null ? "left:" + s[5] + "px" : "right:18px") + '"><span class="ic" style="background:' + s[4] + '">' + s[3] + '</span><span><b>' + s[1] + '</b><span class="s">' + s[2] + '</span></span></button>'; }).join("") +
    '<button class="station" data-g="kelas" style="top:488px;right:18px;background:#1D2B53;color:#fff"><span class="ic" style="background:#FFC93C">📚</span><span><b>Bilik Darjah</b><span class="s" style="color:#FFE08A">7 subjek</span></span></button></div>' +
    (S.updAvail > window.CONTENT_VERSION ? '<button class="btn grass block" id="upd">🎁 Kandungan baharu ada! Tekan untuk kemas kini</button>' : "") + nav("home") + FOOT);
  on("#upd", function () { updateFlow(); });
  on("[data-y]", function (el) { var y = el.getAttribute("data-y") === "1"; if (y !== (p.age <= 7)) { p.age = y ? 6 : 9; save(); } replace(scrHome); });
  on("[data-g]", function (el) { var g = el.getAttribute("data-g"); ({ jawi: function () { go(scrJawi, "iqra"); }, solat: function () { go(scrSolat, "wuduk"); }, kedai: function () { go(scrKedai); }, bahasa: function () { go(scrBahasa, "tri"); }, adab: function () { go(scrAdab, 0); }, kelas: function () { go(scrSubjek); } })[g](); });
  wireNav();
}
function nav(cur) {
  function b(id, label, path) { return '<button data-nav="' + id + '" class="' + (cur === id ? "on" : "") + '"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>' + label + '</button>'; }
  var c = function (id) { return cur === id ? "#1D2B53" : "#3B4A72"; };
  return '<nav class="nav">' + b("home", "Taman", '<path d="M3 11 L12 3 L21 11 V21 H14 V15 H10 V21 H3 Z" fill="' + c("home") + '"/>') +
    b("kelas", "Subjek", '<path d="M3 6 C6 4 9 4 12 6 C15 4 18 4 21 6 V19 C18 17 15 17 12 19 C9 17 6 17 3 19 Z" fill="none" stroke="' + c("kelas") + '" stroke-width="2"/><path d="M12 6 V19" stroke="' + c("kelas") + '" stroke-width="2"/>') +
    b("hadiah", "Hadiah", '<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z" fill="none" stroke="' + c("hadiah") + '" stroke-width="2" stroke-linejoin="round"/>') +
    b("ibubapa", "Ibu bapa", '<circle cx="12" cy="8" r="4" fill="none" stroke="' + c("ibubapa") + '" stroke-width="2"/><path d="M4 21 C4 15 20 15 20 21" fill="none" stroke="' + c("ibubapa") + '" stroke-width="2" stroke-linecap="round"/>') + '</nav>';
}
function wireNav() { on("[data-nav]", function (el) { var n = el.getAttribute("data-nav");
  if (n === "home") home(); else if (n === "kelas") { stack = [stack[0]]; go(scrSubjek); } else if (n === "hadiah") { stack = [stack[0]]; go(scrHadiah); } else { stack = [stack[0]]; go(scrGate); } }); }

/* ================= Bilik Darjah ================= */
function scrSubjek() {
  theme("mist"); var p = P(), lv = p.level || "t1";
  render(topBar("Bilik Darjah", "DSKP KPM · Fardu Ain KAFA (JAKIM)", starPill()) +
    '<div class="chips">' + LEVELS.map(function (l) { return '<button class="chip' + (lv === l[0] ? " on" : "") + '" data-lv="' + l[0] + '">' + l[1] + '</button>'; }).join("") + '</div>' +
    '<div class="sgrid">' + SUBJECT_META.map(function (s) { var n = GEN.topicList(s.id, lv).length, d = doneCount(s.id, lv);
      return '<button class="subj h-' + s.hue + (s.wide ? " wide" : "") + '" data-s="' + s.id + '"><span class="g' + (s.arGlyph ? " ar" : "") + '">' + s.glyph + '</span><span style="display:flex;flex-direction:column;gap:2px;margin-top:auto"><b>' + s.name + '</b><span class="p">' + d + '/' + n + ' topik' + (p.certs[s.id + "_" + lv] ? " · 🏅" : "") + '</span></span></button>'; }).join("") + '</div>' +
    '<div class="card" style="padding:10px 12px"><span class="muted">Prasekolah ikut KSPK, Tahun 1–6 ikut KSSR. Pendidikan Islam ikut KSSR dan sukatan KAFA JAKIM.</span></div>' + nav("kelas") + FOOT);
  on("[data-lv]", function (el) { p.level = el.getAttribute("data-lv"); save(); replace(scrSubjek); });
  on("[data-s]", function (el) { go(scrTopik, el.getAttribute("data-s"), lv); });
  wireNav();
}
function bestOf(s, lv, i) { var b = P().best[s + "_" + lv]; return b && b[i] || 0; }
function doneCount(s, lv) { var n = GEN.topicList(s, lv).length, d = 0; for (var i = 0; i < n; i++) if (bestOf(s, lv, i) >= 8) d++; return d; }
function starStr(b) { return b >= 10 ? "★★★" : b >= 7 ? "★★☆" : b >= 4 ? "★☆☆" : "☆☆☆"; }
function meta(id) { for (var i = 0; i < SUBJECT_META.length; i++) if (SUBJECT_META[i].id === id) return SUBJECT_META[i]; }
function lvName(lv) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i][0] === lv) return LEVELS[i][1]; }
function scrTopik(sid, lv) {
  theme({ bm: "peach", bi: "butter", mt: "ice", sn: "mint", jw: "butter", ar: "lilac", pi: "mist" }[sid]);
  var m = meta(sid), list = GEN.topicList(sid, lv), d = doneCount(sid, lv);
  render(topBar(m.name + " · " + lvName(lv), "Pilih topik: belajar, main game atau kuiz", starPill()) +
    '<div class="card" style="padding:12px 14px"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:14px;margin-bottom:6px"><span>Kemajuan</span><span>' + d + ' / ' + list.length + ' topik</span></div><div class="progress"><i style="width:' + Math.round(100 * d / list.length) + '%"></i></div>' +
    (P().certs[sid + "_" + lv] ? '<button class="btn small block" id="cert" style="margin-top:10px">🏅 Lihat sijil</button>' : '<span class="muted" style="display:block;margin-top:6px">Lengkapkan semua topik dengan 3 bintang untuk dapat sijil.</span>') + '</div>' +
    list.map(function (tp, i) { var b = bestOf(sid, lv, i), special = tp.g === "keretapi" || tp.g === "kebun" || tp.g === "surih";
      return '<div class="topic"><div class="hd"><span class="no' + (b >= 8 ? " ok" : "") + '">' + (b >= 8 ? "✓" : i + 1) + '</span><b>' + esc(tp.t) + '</b><span class="st">' + starStr(b) + '</span></div><div class="acts">' +
        (special ? '<button data-play="' + i + '" style="background:#FFC93C">Main game</button>' :
        '<button data-learn="' + i + '" style="background:#F3F7FF">Belajar</button><button data-game="' + i + '" style="background:#FFC93C">Main game</button><button data-quiz="' + i + '" style="background:#8FD3F4">Kuiz</button>') + '</div></div>'; }).join("") + FOOT);
  on("[data-learn]", function (el) { go(scrLearn, sid, lv, +el.getAttribute("data-learn")); });
  on("[data-game]", function (el) { startTopic(sid, lv, +el.getAttribute("data-game"), true); });
  on("[data-quiz]", function (el) { startTopic(sid, lv, +el.getAttribute("data-quiz"), false); });
  on("[data-play]", function (el) { startTopic(sid, lv, +el.getAttribute("data-play"), true); });
  on("#cert", function () { go(scrCert, sid, lv); });
}
function startTopic(sid, lv, i, asGame) {
  var r = GEN.topic(sid, lv, i), ctx = { sid: sid, lv: lv, i: i, t: r.t, lang: r.lang };
  if (r.g === "keretapi") return go(scrKeretapi, ctx);
  if (r.g === "kebun") return go(scrKebun, ctx, r.sort || "hidup");
  if (r.g === "surih") return go(scrSurih, ctx);
  var qs = shuffle(r.q).slice(0, 10);
  if (!asGame) return go(scrQuiz, ctx, qs);
  if (r.g === "belon") return go(scrBelon, ctx, qs);
  if (r.g === "tangkap") return go(scrTangkap, ctx, qs);
  return go(scrBelon, ctx, qs);
}
function recordTopic(ctx, score) {
  if (!ctx || !ctx.sid) return false; var p = P(), k = ctx.sid + "_" + ctx.lv; p.best[k] = p.best[k] || [];
  if (score > (p.best[k][ctx.i] || 0)) p.best[k][ctx.i] = score;
  var list = GEN.topicList(ctx.sid, ctx.lv), all = true; for (var i = 0; i < list.length; i++) if ((p.best[k][i] || 0) < 10) all = false;
  var newCert = all && !p.certs[k]; if (newCert) p.certs[k] = today(); save(); return newCert;
}
var BULAN = ["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"];
function today() { var d = new Date(); return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear(); }

/* ---------- kad belajar ---------- */
function scrLearn(sid, lv, i) {
  var r = GEN.topic(sid, lv, i), cards = r.learn || [];
  render(topBar(esc(r.t), "Ketik kad untuk dengar") + '<div class="lgrid ' + (cards.length > 12 && !cards[0][4] ? "c3" : "c2") + '">' +
    cards.map(function (c, k) { var big = c[0], ar = c[4] || isAr(big), vis = /^shape:/.test(big) ? '<span style="width:64px;height:64px;display:block">' + shapeSvg(big.slice(6)) + '</span>' : '<span class="' + (ar ? "a" : "w") + '" style="' + (ar ? "" : "font-size:22px;font-family:var(--display)") + '">' + esc(big) + '</span>';
      return '<button class="lt" data-k="' + k + '" style="min-height:96px;gap:4px">' + vis + (c[2] && !/^\d+$/.test(c[2]) ? '<span class="e"' + (c[2].length > 4 ? ' style="font-size:18px"' : "") + '>' + c[2] + '</span>' : "") + '<span class="n" style="font-size:13px">' + esc(c[1]) + '</span></button>'; }).join("") + '</div>' +
    '<button class="btn ink block" id="toquiz">Sudah faham? Jom main game</button>' + FOOT);
  on("[data-k]", function (el) { var c = cards[+el.getAttribute("data-k")];
    if (c[3] === "ar") sayParts([[c[0], "ar"], [c[1], "ms"]]); else if (isAr(c[0])) say(c[1], "ms"); else if (/^[A-Z] [a-z]$/.test(c[0])) say(c[0][2] + ", " + (c[3] === "en" ? "for" : "untuk") + ", " + c[1], c[3]); else say(c[0] === c[1] ? c[1] : (/^\d|×|^[a-z]/.test(c[0]) ? c[0] + ". " + c[1] : c[1] + ". " + c[0]), c[3]); });
  on("#toquiz", function () { stack.pop(); startTopic(sid, lv, i, true); });
}

/* ---------- kuiz biasa ---------- */
function prepQ(q) { var opts = shuffle([q.answer].concat(q.wrong)); return { q: q, opts: opts }; }
function qSay(q, lang) { if (q.sayAr) return [[q.text, lang], [q.sayAr, "ar"]]; return [[(q.p && window.PASSAGES ? PASSAGES[q.p] + ". " : "") + q.text, lang]]; }
function scrQuiz(ctx, qs) {
  theme("sky"); var i = 0, score = 0, marks = [];
  function step() {
    var item = prepQ(qs[i]), q = item.q, ar = q.ar;
    render(topBar(esc(ctx.t), "Kuiz", starPill()) + '<div style="display:flex;align-items:center;gap:10px"><div class="dots">' + qs.map(function (_, k) { return '<i class="' + (k < i ? (marks[k] ? "ok" : "no") : k === i ? "now" : "") + '"></i>'; }).join("") + '</div><b class="muted">' + (i + 1) + '/' + qs.length + '</b></div>' +
      '<div class="qcard pop">' + (q.p && window.PASSAGES ? '<div style="background:#FFF8E1;border-radius:14px;padding:10px 12px;font-weight:700;line-height:1.55">' + esc(PASSAGES[q.p]) + '</div>' : "") + visual(q.v) + '<p class="qtext">' + esc(q.text) + '</p><button class="speak" id="say">🔊 Dengar</button></div>' +
      '<div class="opts' + (item.opts.some(function (o) { return o.length > 16; }) ? " one" : "") + '">' + item.opts.map(function (o, k) { return '<button class="opt' + (ar || isAr(o) ? " ar" : "") + '" data-o="' + k + '">' + esc(o) + '</button>'; }).join("") + '</div><div id="fb"></div>');
    on("#say", function () { sayParts(qSay(q, ctx.lang)); }); setTimeout(function () { sayParts(qSay(q, ctx.lang)); }, 250);
    on("[data-o]", function (el) {
      if ($("#nx")) return; var pickd = item.opts[+el.getAttribute("data-o")], ok = pickd === q.answer;
      $$("[data-o]").forEach(function (b) { if (item.opts[+b.getAttribute("data-o")] === q.answer) b.classList.add("right"); });
      if (!ok) el.classList.add("wrong", "shake"); marks[i] = ok; if (ok) { score++; addStars(1); var s = document.getElementById("starN"); if (s) s.textContent = P().stars; }
      ok ? SFX.ok() : SFX.no();
      var msg = ok ? pick(ctx.lang === "en" ? ["Correct! Well done!", "Great job!", "Excellent!"] : ["Betul! Hebat!", "Pandai!", "Syabas!", "Masya-Allah, betul!"]) : (ctx.lang === "en" ? "The answer is: " : "Jawapannya: ") + q.answer;
      $("#fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + ' pop">' + (ok ? "⭐ " : "💡 ") + esc(msg) + '</div><button class="btn ink block" id="nx" style="margin-top:10px">' + (i < qs.length - 1 ? "Seterusnya →" : "Lihat keputusan") + '</button>';
      say(ok ? (ctx.lang === "en" ? "Correct!" : "Betul!") : msg, isAr(q.answer) ? "ms" : ctx.lang);
      on("#nx", function () { i++; if (i < qs.length) step(); else finish(ctx, score, qs.length); });
      $("#nx").scrollIntoView({ behavior: "smooth", block: "end" });
    });
  }
  step();
}
function finish(ctx, score, total) { var s10 = Math.round(score * 10 / total), cert = recordTopic(ctx, s10); replace(scrWin, { title: ctx.t, score: score, total: total, ctx: ctx, cert: cert }); }

/* ---------- game Letup Belon ---------- */
function scrBelon(ctx, qs) {
  theme("sky"); var i = 0, score = 0, lives = 3, timers = [];
  cleanup.push(function () { timers.forEach(clearTimeout); });
  var COL = ["#FF7A59", "#5CC46A", "#FFC93C", "#B9A6F2", "#8FD3F4", "#fff"];
  function step() {
    timers.forEach(clearTimeout); timers = [];
    if (i >= qs.length || lives <= 0) return finish(ctx, score, qs.length);
    var item = prepQ(qs[i]), q = item.q, speed = young() ? 9 : 7;
    render(topBar("Letup Belon", esc(ctx.t), '<span class="pill">' + (i + 1) + '/' + qs.length + '</span>') +
      '<div class="card" style="display:flex;gap:12px;align-items:center;padding:10px 12px">' + (q.v ? '<div style="flex:none;max-width:120px">' + visual(q.v).replace('class="visual"', 'class="visual" style="min-height:0"').replace(/font-size:\d+px/g, "") + '</div>' : charSvg("cat", 54)) +
      '<div style="flex:1;min-width:0"><b class="disp" style="font-size:19px;line-height:1.2;display:block">' + esc(q.text) + '</b><button class="speak" id="say" style="margin-top:6px">🔊 Dengar</button></div></div>' +
      '<div class="sky" id="sky"></div><div class="dark" style="display:flex;justify-content:space-between;font-weight:800"><span>Skor ' + score + '</span><span>' + new Array(lives + 1).join("❤️") + '</span></div>' + FOOT);
    var sky = $("#sky"), W = sky.clientWidth;
    on("#say", function () { sayParts(qSay(q, ctx.lang)); }); timers.push(setTimeout(function () { sayParts(qSay(q, ctx.lang)); }, 200));
    var n = 0;
    function spawn() {
      var opts = shuffle(item.opts);
      opts.forEach(function (o, k) {
        var b = document.createElement("button"); b.className = "balloon" + (isAr(o) ? " ar" : ""); b.textContent = o; b.style.background = COL[(n + k) % COL.length];
        b.style.left = Math.max(4, Math.min(W - 100, (W / opts.length) * k + rnd(0, Math.max(4, W / opts.length - 100)))) + "px"; b.style.bottom = (-120 - k * 40) + "px";
        b.style.animationDuration = (speed + k * .7) + "s"; if (o.length > 6) b.style.fontSize = "18px";
        b.addEventListener("click", function () {
          if (b.classList.contains("popd")) return; b.classList.add("popd"); SFX.pop();
          if (o === q.answer) { score++; addStars(1); SFX.ok(); say(ctx.lang === "en" ? "Yes!" : "Betul!", ctx.lang); i++; timers.push(setTimeout(step, 700)); }
          else { lives--; SFX.no(); say(ctx.lang === "en" ? "Try again" : "Cuba lagi", ctx.lang); if (lives <= 0) timers.push(setTimeout(step, 700)); else { var dl = document.querySelector(".dark span:last-child"); if (dl) dl.textContent = new Array(lives + 1).join("❤️"); } }
        });
        sky.appendChild(b);
      });
      n++;
      timers.push(setTimeout(function () { if (document.body.contains(sky)) { sky.innerHTML = ""; spawn(); } }, (speed + opts.length * .7) * 1000));
    }
    spawn();
  }
  step();
}

/* ---------- game Tangkap Jawapan ---------- */
function scrTangkap(ctx, qs) {
  theme("night"); var i = 0, score = 0, timers = [], bx = 0.5, active = true;
  cleanup.push(function () { active = false; timers.forEach(clearTimeout); });
  var COL = ["#FF7A59", "#5CC46A", "#8FD3F4", "#B9A6F2", "#FFC93C"];
  function step() {
    timers.forEach(clearTimeout); timers = [];
    if (i >= qs.length) return finish(ctx, score, qs.length);
    var item = prepQ(qs[i]), q = item.q, dur = young() ? 7.5 : 6, caught = false;
    render(topBar("Tangkap Jawapan", esc(ctx.t), '<span class="pill sun">Skor ' + score + '</span>') +
      '<div class="qcard" style="padding:12px">' + (q.v ? visual(q.v) : "") + '<p class="qtext center">' + esc(q.text) + '</p></div>' +
      '<div class="sky" id="field" style="background:#2E3D6B;height:380px;touch-action:none"><svg class="basket" id="bk" viewBox="0 0 130 70" aria-hidden="true"><path d="M6 10 H124 L108 64 H22 Z" fill="#C98A4B"/><path d="M14 24 H116 M18 40 H112" stroke="#8B5A2B" stroke-width="4"/></svg></div>' +
      '<div class="row"><button class="btn white" id="L" aria-label="Kiri">◀</button><button class="btn white" id="R" aria-label="Kanan">▶</button></div><p class="center muted" style="margin:0;color:#FFE08A">Gerakkan bakul (atau sentuh tempat) untuk tangkap jawapan betul</p>' + FOOT);
    var f = $("#field"), W = f.clientWidth, bk = $("#bk");
    function place() { bk.style.left = (bx * (W - 120)) + "px"; } place();
    on("#L", function () { bx = Math.max(0, bx - .22); place(); }); on("#R", function () { bx = Math.min(1, bx + .22); place(); });
    f.addEventListener("pointerdown", function (e) { var r = f.getBoundingClientRect(); bx = Math.max(0, Math.min(1, (e.clientX - r.left - 60) / (W - 120))); place(); });
    timers.push(setTimeout(function () { sayParts(qSay(q, ctx.lang)); }, 200));
    var opts = shuffle(item.opts), lanes = shuffle([0, 1, 2, 3].slice(0, Math.max(opts.length, 3)));
    opts.forEach(function (o, k) {
      var d = document.createElement("div"); d.className = "fall" + (isAr(o) ? " ar" : ""); d.textContent = o; d.style.background = COL[k % COL.length];
      var lane = lanes[k] / Math.max(1, lanes.length - 1); d.style.left = (lane * (W - 80) + 3) + "px"; var delay = k * 1.1 + Math.random() * .6;
      d.style.animationDuration = dur + "s"; d.style.animationDelay = delay + "s"; if (o.length > 5) d.style.fontSize = "15px";
      f.appendChild(d);
      (function check() { if (!active || caught || !document.body.contains(d)) return;
        var dr = d.getBoundingClientRect(), br = bk.getBoundingClientRect();
        if (dr.bottom >= br.top + 10 && dr.top < br.bottom && dr.right > br.left + 10 && dr.left < br.right - 10) {
          d.remove(); if (o === q.answer) { caught = true; score++; addStars(1); SFX.ok(); say(ctx.lang === "en" ? "Yes!" : "Betul!", ctx.lang); i++; timers.push(setTimeout(step, 700)); }
          else { SFX.no(); bk.classList.add("shake"); setTimeout(function () { bk.classList.remove("shake"); }, 400); }
          return; }
        timers.push(setTimeout(check, 60)); })();
    });
    timers.push(setTimeout(function () { if (!caught && active) { toast("Jawapannya: " + q.answer); i++; step(); } }, (dur + opts.length * 1.1 + 1.2) * 1000));
  }
  step();
}

/* ---------- Kereta Api Suku Kata ---------- */
var KA_WORDS = [["ru","mah","🏠"],["bu","ku","📘"],["ba","ju","👕"],["ku","cing","🐱"],["pi","sang","🍌"],["bu","nga","🌺"],["ga","jah","🐘"],["i","kan","🐟"],["a","yam","🐔"],["bo","la","⚽"],["ma","ta","👁️"],["ka","sut","👟"],["pa","yung","☂️"],["ka","tak","🐸"],["ke","re","ta","🚗"],["se","ko","lah","🏫"],["ba","si","kal","🚲"],["ma","ta","ha","ri","☀️"]];
function scrKeretapi(ctx) {
  theme("peach"); var words = shuffle(KA_WORDS.filter(function (w) { return young() ? w.length <= 3 : true; })).slice(0, 6), wi = 0, score = 0;
  function step() {
    var w = words[wi], em = w[w.length - 1], syl = w.slice(0, -1), got = 0;
    var pool = []; KA_WORDS.forEach(function (o) { o.slice(0, -1).forEach(function (x) { if (syl.indexOf(x) < 0 && pool.indexOf(x) < 0) pool.push(x); }); });
    var tiles = shuffle(syl.concat(shuffle(pool).slice(0, 2)));
    render(topBar("Kereta Api Suku Kata", "Perkataan " + (wi + 1) + " daripada " + words.length) +
      '<div class="card center"><div style="font-size:74px;line-height:1.2">' + em + '</div><span class="muted">Sambung gerabak untuk bina perkataan</span></div>' +
      '<div class="card" style="padding:16px 8px 10px;overflow:hidden"><div id="train" style="display:flex;align-items:flex-end;gap:4px;transition:transform 1.2s ease-in">' +
      '<svg width="78" height="74" viewBox="0 0 88 80" aria-hidden="true" style="flex:none"><rect x="8" y="22" width="58" height="40" rx="6" fill="#1D2B53"/><rect x="48" y="6" width="26" height="56" rx="6" fill="#1D2B53"/><rect x="54" y="14" width="14" height="14" rx="3" fill="#BFE6FF"/><rect x="14" y="2" width="12" height="20" rx="3" fill="#3B4A72"/><circle cx="22" cy="68" r="10" fill="#FFC93C" stroke="#1D2B53" stroke-width="3"/><circle cx="56" cy="68" r="10" fill="#FFC93C" stroke="#1D2B53" stroke-width="3"/></svg>' +
      syl.map(function (_, k) { return '<div class="slot drop" data-slot="' + k + '" style="min-width:64px;margin-bottom:12px"></div>'; }).join("") + '</div><div style="height:6px;border-radius:3px;background:#C98A4B;margin-top:4px"></div></div>' +
      '<div class="row" style="justify-content:center">' + tiles.map(function (t, k) { return '<button class="tile" data-t="' + k + '">' + t + '</button>'; }).join("") + '</div><div id="fb"></div>' + FOOT);
    $$("[data-t]").forEach(function (el) {
      var t = tiles[+el.getAttribute("data-t")];
      function tryPut(slotIdx) {
        if (el.classList.contains("used")) return false;
        if (slotIdx !== got) slotIdx = got;
        if (syl[slotIdx] === t) { var s = $('[data-slot="' + slotIdx + '"]'); s.textContent = t; s.classList.add("filled"); el.classList.add("used"); got++; SFX.step(); say(t, "ms");
          if (got === syl.length) { score++; addStars(1); SFX.win(); setTimeout(function () { say(syl.join(" + ") + " = " + syl.join(""), "ms"); }, 400); $("#train").style.transform = "translateX(120%)";
            $("#fb").innerHTML = '<div class="fb ok pop">⭐ ' + syl.join("-") + ' = ' + syl.join("") + '!</div><button class="btn ink block" id="nx" style="margin-top:10px">' + (wi < words.length - 1 ? "Seterusnya →" : "Selesai") + '</button>';
            on("#nx", function () { wi++; if (wi < words.length) step(); else finish(ctx, score, words.length); }); }
          return true; }
        el.classList.add("shake"); setTimeout(function () { el.classList.remove("shake"); }, 400); SFX.no(); return false;
      }
      draggable(el, function (drop) { tryPut(+drop.getAttribute("data-slot")); }, function () { tryPut(got); });
    });
    setTimeout(function () { say(syl.join(""), "ms"); }, 300);
  }
  step();
}

/* ---------- Kebun Ajaib / isih ---------- */
function scrKebun(ctx, sortId) {
  theme("mint"); var S2 = SORTS[sortId], items = shuffle(S2.items).slice(0, 8), k = 0, score = 0, grow = 0;
  function plant() { var g = Math.min(4, grow); return '<svg viewBox="0 0 354 260" width="100%" height="230" aria-hidden="true"><rect width="354" height="260" fill="#BFE6FF"/><circle cx="296" cy="52" r="30" fill="#FFC93C"/><path d="M0 190 Q177 172 354 190 L354 260 L0 260 Z" fill="#8B5A2B"/>' +
    (g >= 1 ? '<path d="M177 190 V' + (190 - 22 * g) + '" stroke="#3E9C4B" stroke-width="8" stroke-linecap="round"/>' : '<ellipse cx="177" cy="186" rx="10" ry="6" fill="#C98A4B"/>') +
    (g >= 2 ? '<path d="M177 166 C152 160 142 142 144 130 C162 130 174 146 177 160 Z" fill="#5CC46A"/>' : "") + (g >= 3 ? '<path d="M177 150 C202 144 212 126 210 114 C192 114 180 130 177 144 Z" fill="#5CC46A"/>' : "") +
    (g >= 4 ? '<circle cx="177" cy="96" r="16" fill="#FF7A59"/><circle cx="177" cy="96" r="7" fill="#FFC93C"/>' : "") + '</svg>'; }
  function step() {
    if (k >= items.length) return finish(ctx, score, items.length);
    var it = items[k];
    render(topBar(sortId === "tanam" ? "Kebun Ajaib" : "Isih Sains", esc(ctx.t)) +
      (sortId === "tanam" ? '<div class="card" style="padding:0;overflow:hidden">' + plant() + '</div>' : "") +
      '<div class="center"><div class="sortitem" id="it" style="display:inline-flex"><span class="e">' + it[0] + '</span><span class="w">' + esc(it[1]) + '</span></div></div>' +
      '<p class="center label" style="margin:0">Seret ke kumpulan yang betul</p>' +
      '<div class="bins"><button class="bin drop" data-b="0" style="background:#5CC46A">' + esc(S2.bins[0]) + '</button><button class="bin drop" data-b="1" style="background:#FF7A59">' + esc(S2.bins[1]) + '</button></div><div id="fb"></div>' + FOOT);
    say(it[1], "ms");
    function choose(b) { if ($("#nx")) return; var ok = b === it[2]; if (ok) { score++; addStars(1); if (sortId === "tanam" && it[2] === 0) grow++; }
      ok ? SFX.ok() : SFX.no();
      $("#fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + ' pop">' + (ok ? "⭐ Betul!" : "Belum betul. " + esc(it[1]) + ": " + esc(S2.bins[it[2]])) + '</div><button class="btn ink block" id="nx" style="margin-top:10px">Seterusnya →</button>';
      say(ok ? "Betul!" : it[1] + ", " + S2.bins[it[2]], "ms"); if (sortId === "tanam" && ok) { var c = document.querySelector(".card svg"); if (c) c.outerHTML = plant(); }
      on("#nx", function () { k++; step(); }); }
    draggable($("#it"), function (d) { choose(+d.getAttribute("data-b")); });
    on("[data-b]", function (el) { choose(+el.getAttribute("data-b")); });
  }
  step();
}

/* ---------- Surih huruf ---------- */
function scrSurih(ctx) {
  theme("butter"); var list = JAWI, idx = 0, color = "#FF7A59";
  function step() {
    var L = list[idx];
    render(topBar("Surih Huruf", "Jawi · huruf " + (idx + 1) + " daripada " + list.length, '<span class="pill">' + esc(L[1]) + '</span>') +
      '<div class="trace" id="tr"><div class="ghost" lang="ar">' + L[0] + '</div><canvas id="cv"></canvas></div>' +
      '<div class="row" style="justify-content:center">' + ["#FF7A59", "#5CC46A", "#4FA3D9", "#B9A6F2", "#1D2B53"].map(function (c) { return '<button class="sw' + (c === color ? " on" : "") + '" data-c="' + c + '" style="background:' + c + '" aria-label="warna"></button>'; }).join("") + '</div>' +
      '<div class="row"><button class="btn white" id="clr">Padam</button><button class="btn ink" id="hear">Dengar "' + esc(L[1]) + '"</button></div>' +
      '<div class="row"><button class="btn white" id="prev">← Sebelum</button><button class="btn" id="done">Siap! ⭐</button></div>' + FOOT);
    var cv = $("#cv"), c = cv.getContext("2d"), dpr = window.devicePixelRatio || 1, r = cv.getBoundingClientRect(), drawing = false, last = null, ink = 0;
    cv.width = r.width * dpr; cv.height = r.height * dpr; c.scale(dpr, dpr); c.lineCap = c.lineJoin = "round"; c.lineWidth = 18;
    function pos(e) { var b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    cv.addEventListener("pointerdown", function (e) { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", function (e) { if (!drawing) return; var p = pos(e); c.strokeStyle = color; c.beginPath(); c.moveTo(last.x, last.y); c.lineTo(p.x, p.y); c.stroke(); ink += Math.abs(p.x - last.x) + Math.abs(p.y - last.y); last = p; });
    cv.addEventListener("pointerup", function () { drawing = false; });
    on("[data-c]", function (el) { color = el.getAttribute("data-c"); $$(".sw").forEach(function (s) { s.classList.remove("on"); }); el.classList.add("on"); });
    on("#clr", function () { c.clearRect(0, 0, cv.width, cv.height); ink = 0; });
    on("#hear", function () { say(L[1], "ms"); }); setTimeout(function () { say(L[1], "ms"); }, 300);
    on("#prev", function () { if (idx > 0) { idx--; step(); } });
    on("#done", function () { if (ink < 120) { toast("Surih huruf itu dahulu ya!"); return; } addStars(1); SFX.win(); confetti(); var p = P(); p.games.jawi[L[0]] = 1; save();
      idx++; if (idx >= list.length) { recordTopic(ctx, 10); replace(scrWin, { title: "Surih huruf Jawi", score: list.length, total: list.length, ctx: null }); } else setTimeout(step, 600); });
  }
  step();
}

/* ================= ganjaran ================= */
function scrWin(o) {
  theme("gold"); var full = o.score === o.total, pct = o.score / o.total;
  var headline = full ? "Masya-Allah, hebat!" : pct >= .7 ? "Bagus, " + esc(P().name.split(" ")[0]) + "!" : "Teruskan usaha!";
  render('<div class="screen win" style="gap:14px;padding-top:8px">' +
    '<div style="display:flex;gap:4px;justify-content:center">' + charSvg("girl", 96) + charSvg("boy", 96) + '</div>' +
    '<h1>' + headline + '</h1><p style="margin:0;font-size:17px;font-weight:800">' + esc(o.title) + ': ' + o.score + '/' + o.total + '</p>' +
    '<div class="row" style="justify-content:center"><div class="stat"><b>' + "★★★".slice(0, pct >= 1 ? 3 : pct >= .7 ? 2 : pct >= .4 ? 1 : 0) + "☆☆☆".slice(0, 3 - (pct >= 1 ? 3 : pct >= .7 ? 2 : pct >= .4 ? 1 : 0)) + '</b><span>bintang topik</span></div><div class="stat"><b>' + P().stars + '</b><span>jumlah bintang</span></div><div class="stat"><b>' + P().stickers + '</b><span>pelekat</span></div></div>' +
    (o.cert ? '<div class="dark" style="display:flex;gap:12px;align-items:center;text-align:left;width:100%"><span style="font-size:40px">🏅</span><span><b>Sijil terbuka!</b><br><span style="color:#FFE08A;font-weight:700;font-size:13px">Semua topik ' + esc(meta(o.ctx.sid).name) + ' ' + lvName(o.ctx.lv) + ' lengkap.</span></span></div>' : "") +
    '<div class="row" style="width:100%">' + (o.cert ? '<button class="btn ink" id="cert">Lihat sijil</button>' : "") + '<button class="btn white" data-back>Kembali</button>' + (o.ctx ? '<button class="btn ink" id="again">Main lagi</button>' : "") + '</div>' + FOOT + '</div>');
  app.querySelector(".screen").classList.add("win");
  if (pct >= .7) { SFX.win(); confetti(); } say(headline.replace(/<[^>]+>/g, ""), "ms");
  on("#again", function () { stack.pop(); startTopic(o.ctx.sid, o.ctx.lv, o.ctx.i, true); });
  on("#cert", function () { replace(scrCert, o.ctx.sid, o.ctx.lv); });
}
function scrHadiah() {
  theme("gold"); var p = P(), certs = [];
  SUBJECT_META.forEach(function (s) { LEVELS.forEach(function (l) { if (p.certs[s.id + "_" + l[0]]) certs.push([s, l]); }); });
  render(topBar("Hadiah " + esc(p.name.split(" ")[0]), "Kumpul bintang · 25 bintang = 1 pelekat", starPill()) +
    '<div class="card"><h2>Pelekat (' + p.stickers + '/' + STICKERS.length + ')</h2><div class="stickers">' + STICKERS.map(function (s, i) { return '<div class="stk' + (i < p.stickers ? "" : " lock") + '">' + (i < p.stickers ? s : "?") + '</div>'; }).join("") + '</div></div>' +
    '<div class="card"><h2>Sijil</h2>' + (certs.length ? certs.map(function (c) { return '<button class="player" data-c="' + c[0].id + '|' + c[1][0] + '" style="margin-bottom:6px;background:#FFF8DA"><span style="font-size:30px">🏅</span><b>' + c[0].name + ' · ' + c[1][1] + '</b></button>'; }).join("") : '<p>Belum ada sijil. Lengkapkan semua topik satu subjek dengan 3 bintang untuk dapat sijil.</p>') + '</div>' +
    '<div class="card"><h2>Pencapaian game</h2><p>Iqra\' 1: muka surat ' + p.games.iqra + '/' + IQRA.length + ' · Wuduk: ' + (p.games.wuduk ? "✓" : "–") + ' · Solat: ' + (p.games.solat ? "✓" : "–") + ' · Kedai: ' + p.games.kedai + ' pelanggan · Nabi Nuh: ' + (p.games.nuh ? "✓" : "–") + ' · Adab: ' + Object.keys(p.games.adab).length + '/' + ADAB.length + '</p></div>' + nav("hadiah") + FOOT);
  on("[data-c]", function (el) { var x = el.getAttribute("data-c").split("|"); go(scrCert, x[0], x[1]); });
  wireNav();
}

/* ---------- sijil ---------- */
function wrapWords(c, text, maxW) { var w = text.split(" "), lines = [], cur = ""; w.forEach(function (x) { var t = cur ? cur + " " + x : x; if (c.measureText(t).width <= maxW || !cur) cur = t; else { lines.push(cur); cur = x; } }); if (cur) lines.push(cur); return lines; }
function drawCert(cv, name, subj, date) {
  var W = 1600, F = '"Baloo","Nunito",sans-serif', c = cv.getContext("2d"), size, lines;
  for (size = 92; size >= 34; size -= 4) { c.font = "800 " + size + "px " + F; lines = wrapWords(c, name, W - 320); if (lines.length * size * 1.2 <= 250) break; }
  var blockH = Math.max(115, lines.length * size * 1.2), d = blockH - 115, H = 1130 + d; cv.width = W; cv.height = H; c = cv.getContext("2d");
  c.fillStyle = "#FFFDF5"; c.fillRect(0, 0, W, H); c.strokeStyle = "#1D2B53"; c.lineWidth = 26; c.strokeRect(30, 30, W - 60, H - 60); c.strokeStyle = "#FFC93C"; c.lineWidth = 8; c.strokeRect(64, 64, W - 128, H - 128);
  function star(x, y, r) { c.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } c.closePath(); c.fillStyle = "#FFC93C"; c.fill(); }
  [[120, 120], [W - 120, 120], [120, H - 120], [W - 120, H - 120]].forEach(function (p) { star(p[0], p[1], 38); });
  c.textAlign = "center"; c.fillStyle = "#3E9C4B"; c.font = "800 44px " + F; c.fillText(APP.toUpperCase(), W / 2, 190);
  c.fillStyle = "#1D2B53"; c.font = "800 104px " + F; c.fillText("SIJIL PENGHARGAAN", W / 2, 320);
  c.fillStyle = "#3B4A72"; c.font = "600 40px " + F; c.fillText("Dengan ini disahkan bahawa", W / 2, 410);
  c.fillStyle = "#FF7A59"; c.font = "800 " + size + "px " + F; var t0 = 445 + (blockH - lines.length * size * 1.2) / 2; lines.forEach(function (l, i) { c.fillText(l, W / 2, t0 + size * .98 + i * size * 1.2); });
  c.fillStyle = "#1D2B53"; c.font = "600 40px " + F; c.fillText("telah melengkapkan semua topik dengan cemerlang bagi", W / 2, 650 + d);
  c.font = "800 66px " + F; c.fillStyle = "#3E9C4B"; c.fillText(subj, W / 2, 740 + d);
  var mx = W / 2, my = 870 + d; c.fillStyle = "#FF7A59"; c.beginPath(); c.moveTo(mx - 60, my - 40); c.lineTo(mx - 95, my + 120); c.lineTo(mx - 40, my + 95); c.lineTo(mx - 15, my + 140); c.lineTo(mx, my); c.fill();
  c.beginPath(); c.moveTo(mx + 60, my - 40); c.lineTo(mx + 95, my + 120); c.lineTo(mx + 40, my + 95); c.lineTo(mx + 15, my + 140); c.lineTo(mx, my); c.fill();
  c.beginPath(); c.arc(mx, my, 76, 0, 7); c.fillStyle = "#FFC93C"; c.fill(); c.lineWidth = 8; c.strokeStyle = "#D9A21A"; c.stroke(); c.fillStyle = "#1D2B53"; c.font = "800 70px " + F; c.fillText("★", mx, my + 24);
  c.textAlign = "left"; c.font = "700 34px " + F; c.fillText("Tarikh: " + date, 170, 940 + d);
  c.textAlign = "center"; c.font = "700 30px " + F; c.fillStyle = "#3B4A72"; c.fillText(APP, W - 360, 940 + d);
  c.font = "600 26px " + F; c.fillText("© Hak milik " + OWNER + " · WhatsApp " + WA_SHOW, W / 2, H - 92);
}
function scrCert(sid, lv) {
  theme("gold"); var m = meta(sid), date = P().certs[sid + "_" + lv] || today();
  render(topBar("Sijil " + m.name, lvName(lv)) + '<canvas id="certCanvas" aria-label="Sijil"></canvas><div class="row"><button class="btn ink" id="sv">Simpan ke galeri</button><button class="btn white" data-back>Kembali</button></div>' + FOOT);
  var cv = $("#certCanvas"); var drawIt = function () { drawCert(cv, P().name, m.name + " · " + lvName(lv), date); }; drawIt(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawIt);
  on("#sv", function () { saveImage(cv.toDataURL("image/png"), "sijil-" + sid + "-" + lv + ".png"); });
}
function saveImage(url, name) { try { if (window.Android && window.Android.saveImage) { var r = window.Android.saveImage(url, name); if (r && r !== "fail") { toast("Disimpan: " + r); return; } } } catch (e) {}
  modal('<h2>Simpan sijil</h2><p>Tekan lama pada gambar untuk menyimpan, atau ambil tangkapan skrin.</p><img src="' + url + '" alt="Sijil" style="width:100%;border-radius:10px"><button class="btn ink block" data-close>Tutup</button>'); }

/* ================= ibu bapa ================= */
function scrGate() {
  theme("mist"); var a = rnd(6, 12), b = rnd(3, 9);
  render(topBar("Untuk ibu bapa") + '<div class="card"><h2>Soalan ibu bapa</h2><p>Bahagian ini untuk ibu bapa. Jawab soalan ini untuk masuk.</p><p class="disp" style="font-size:34px;color:#1D2B53;margin:6px 0">' + a + ' × ' + b + ' = ?</p>' +
    '<input id="ans" class="input" inputmode="numeric" autocomplete="off" placeholder="Jawapan"><div class="err" id="err"></div><button class="btn ink block" id="ok">Masuk</button></div>' + nav("ibubapa") + FOOT);
  on("#ok", function () { if (+$("#ans").value === a * b) replace(scrParent); else { $("#err").textContent = "Jawapan salah. Cuba lagi."; $("#ans").value = ""; } });
  wireNav();
}
function scrParent() {
  theme("mist"); var p = P();
  var msg = "Assalamualaikum. Saya ada cadangan / penambahbaikan untuk app " + APP + ":\n\n";
  render(topBar("Ibu bapa") +
    '<div class="card"><h2>Pemain</h2><div class="players">' + S.players.map(function (x) { return '<div class="player" style="flex-wrap:wrap;background:' + (x.id === S.cur ? "#FFF8DA" : "#F3F7FF") + '"><span class="ava">' + avatarHtml(x, 48) + '</span><b style="flex:1 1 160px">' + esc(x.name) + '<br><span class="muted">Umur ' + x.age + ' · ★ ' + x.stars + '</span></b><span class="row" style="flex:1 1 100%"><button class="btn small white" data-use="' + x.id + '">' + (x.id === S.cur ? "Sedang main ✓" : "Pilih pemain ini") + '</button><button class="btn small white" data-edit="' + x.id + '">✏️ Ubah / gambar</button></span></div>'; }).join("") + '</div>' +
    '<button class="btn grass block" id="add" style="margin-top:10px">+ Tambah pemain (adik-beradik)</button></div>' +
    '<div class="card"><h2>Suara</h2><p>Automatik: guna suara telefon jika ada, jika tidak guna suara dalam app.</p><div class="seg">' + [["auto", "Automatik"], ["app", "Dalam app"], ["phone", "Telefon"]].map(function (m) { return '<button data-vm="' + m[0] + '" class="' + (S.voiceMode === m[0] ? "on" : "") + '">' + m[1] + '</button>'; }).join("") + '</div>' +
    '<div class="row" style="margin-top:10px"><button class="btn small white" id="vtest">🔊 Uji suara</button><button class="btn small white" id="vonoff">' + (S.voice ? "Matikan suara" : "Hidupkan suara") + '</button></div></div>' +
    '<div class="card"><h2>Cadangan &amp; penambahbaikan</h2><p>Hantar cadangan kepada pemilik app melalui WhatsApp ' + WA_SHOW + ' atau emel ' + OWNER + '.</p>' +
    '<div class="row"><a class="btn wa" target="_blank" rel="noopener" id="wa" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(msg) + '">💬 WhatsApp</a><a class="btn ink" target="_blank" rel="noopener" id="em" href="mailto:' + OWNER + '?subject=' + encodeURIComponent("Cadangan " + APP) + '&body=' + encodeURIComponent(msg) + '">✉️ Emel</a></div></div>' +
    '<div class="card"><h2>Kemas kini kandungan</h2><p>Versi kandungan sekarang: <b>' + window.CONTENT_VERSION + '</b>. Tekan untuk muat turun soalan, topik dan game baharu tanpa pasang semula app.</p><button class="btn grass block" id="upd">🔄 Semak &amp; kemas kini</button>' +
    '<details style="margin-top:10px"><summary class="muted">Tetapan lanjutan</summary><div class="field" style="margin-top:8px"><label for="uu">Alamat kemas kini</label><input id="uu" class="input" style="font-size:14px" value="' + esc(updBase()) + '"><button class="btn small white" id="uus" style="margin-top:6px">Simpan alamat</button></div></details></div>' +
    '<div class="card"><h2>Set semula</h2><p>Padam kemajuan ' + esc(p.name) + ' (bintang, markah, sijil).</p><button class="btn coral block" id="reset">Set semula kemajuan</button></div>' +
    '<div class="card"><h2>Tentang</h2><p>' + APP + ' versi ' + window.CONTENT_VERSION + '. Game belajar untuk umur 5–12: Jawi &amp; Iqra\', Solat, Kedai Runcit, Bahasa &amp; Cerita Nabi, Adab, dan Bilik Darjah 7 subjek ikut DSKP KPM dan sukatan KAFA JAKIM.</p><p style="margin:0"><b>© Hak milik ' + OWNER + '</b></p></div>' + nav("ibubapa") + FOOT);
  on("[data-use]", function (el) { S.cur = el.getAttribute("data-use"); save(); replace(scrParent); });
  on("[data-edit]", function (el) { go(scrSetup, el.getAttribute("data-edit")); });
  on("#add", function () { go(scrSetup, null); });
  on("[data-vm]", function (el) { S.voiceMode = el.getAttribute("data-vm"); S.phoneBad = {}; save(); replace(scrParent); });
  on("#upd", function () { updateFlow(); });
  on("#uus", function () { var v = $("#uu").value.trim(); if (!/^https:\/\//.test(v)) { toast("Alamat mesti bermula dengan https://"); return; } S.updUrl = v; S.updChecked = 0; save(); toast("Alamat disimpan."); });
  on("#vtest", function () { S.voice = true; save(); sayParts([["Assalamualaikum. Selamat belajar.", "ms"], ["Hello!", "en"], ["مَرْحَبًا", "ar"]]); });
  on("#vonoff", function () { S.voice = !S.voice; save(); replace(scrParent); });
  ["#wa", "#em"].forEach(function (id) { var a = $(id); a.addEventListener("click", function (e) { try { if (window.Android && window.Android.openUrl) { e.preventDefault(); window.Android.openUrl(a.href); } } catch (x) {} }); });
  on("#reset", function () { modal('<h2>Set semula kemajuan?</h2><p>Semua bintang, markah dan sijil ' + esc(p.name) + ' akan dipadam.</p><div class="row"><button class="btn white" data-close>Batal</button><button class="btn coral" id="yes">Ya, padam</button></div>',
    function (m) { m.querySelector("#yes").addEventListener("click", function () { var n = newPlayer(p.name, p.age, p.avatar); n.id = p.id; n.photo = p.photo; S.players[S.players.indexOf(p)] = n; save(); closeModal(); toast("Kemajuan diset semula."); replace(scrParent); }); }); });
  wireNav();
}

/* ================= kemas kini ================= */
function updBase() { var u = (S.updUrl || DEFAULT_UPDATE_URL).trim(); return /\/$/.test(u) ? u : u + "/"; }
function fetchText(url) { return fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); }); }
function checkUpdate(silent, cb) {
  if (!window.fetch) { if (cb) cb(null, "Telefon ini tidak menyokong kemas kini."); return; }
  fetchText(updBase() + "update.json?t=" + Date.now()).then(function (t) { var m = JSON.parse(t);
    S.updChecked = Date.now(); S.updAvail = m.version > window.CONTENT_VERSION ? m.version : 0; S.updNotes = m.notes || ""; save(); if (cb) cb(m, null); })
  .catch(function (e) { if (cb) cb(null, "Tidak dapat menyemak. Pastikan ada internet."); });
}
function doUpdate(m, done) {
  var files = m.files || [], i = 0, got = {};
  (function next() {
    if (i >= files.length) {
      try { files.forEach(function (f) { localStorage.setItem("tic_upd_" + f, got[f]); }); localStorage.setItem("tic_upd_manifest", JSON.stringify({ version: m.version, files: files })); }
      catch (e) { done("Ruang storan telefon penuh. Kemas kini gagal."); return; }
      S.updAvail = 0; save(); done(null); return; }
    var f = files[i++]; if (f === "audio/keys_local.js") { got[f] = ""; return next(); }
    fetchText(updBase() + f + "?v=" + m.version).then(function (t) { got[f] = t; next(); }).catch(function () { done("Muat turun gagal (" + f + "). Cuba lagi."); });
  })();
}
function updateFlow() {
  modal('<div class="big">🔄</div><h2 class="center">Menyemak kemas kini...</h2><p class="center">Versi kandungan sekarang: ' + window.CONTENT_VERSION + '</p>');
  checkUpdate(false, function (m, err) {
    if (err) { modal('<h2>Tidak dapat menyemak</h2><p>' + esc(err) + '</p><button class="btn ink block" data-close>Tutup</button>'); return; }
    if (!(m.version > window.CONTENT_VERSION)) { modal('<div class="big">✅</div><h2 class="center">Sudah versi terkini</h2><p class="center">Versi kandungan: ' + window.CONTENT_VERSION + '</p><button class="btn ink block" data-close>OK</button>'); return; }
    modal('<div class="big">🎁</div><h2 class="center">Kandungan baharu ada!</h2><p class="center">Versi ' + m.version + (m.notes ? ": " + esc(m.notes) : "") + '</p><button class="btn grass block" id="go">Kemas kini sekarang</button><button class="btn white block" data-close>Nanti</button>',
      function (box) { box.querySelector("#go").addEventListener("click", function () {
        modal('<div class="big">⏬</div><h2 class="center">Sedang memuat turun...</h2><p class="center">Jangan tutup app.</p>');
        doUpdate(m, function (e2) { if (e2) { modal('<h2>Kemas kini gagal</h2><p>' + esc(e2) + '</p><button class="btn ink block" data-close>Tutup</button>'); return; }
          modal('<div class="big">🎉</div><h2 class="center">Kemas kini berjaya!</h2><p class="center">App akan dibuka semula.</p>'); setTimeout(function () { location.reload(); }, 1200); }); }); });
  });
}

/* ================= mula ================= */
function start() {
  window.__bootOK = true;
  if (!S.updChecked || Date.now() - S.updChecked > 6 * 3600 * 1000) setTimeout(function () { checkUpdate(true, function () { if (stack.length === 1 && stack[0].fn === scrHome && S.updAvail) replace(scrHome); }); }, 1500);
  if (!S.players.length) go(scrSetup, null);
  else if (S.players.length > 1) go(scrChoosePlayer);
  else { S.cur = S.players[0].id; home(); }
}
