/* Suara: teks dipecah kepada segmen yang sama seperti semasa rakaman dibuat. */
var VOICE = (function () {
  var HAS = /[0-9A-Za-z؀-ۿ]/;
  function sayify(t, lang) {
    t = String(t || "");
    if (lang !== "ar") {
      t = t.replace(/RM\s?(\d+)\.(\d\d)/g, function (_, r, s) { return r + (lang === "en" ? " ringgit " : " ringgit ") + (+s) + " sen"; })
           .replace(/RM\s?(\d+)/g, "$1 ringgit").replace(/(\d+)\s?sen/g, "$1 sen");
      if (lang === "en") t = t.replace(/\+/g, " plus ").replace(/[−-](?=\s?\d)/g, " minus ").replace(/×/g, " times ").replace(/=/g, " equals ");
      else t = t.replace(/\+/g, " tambah ").replace(/\s[−-]\s/g, " tolak ").replace(/×/g, " darab ").replace(/÷/g, " bahagi ").replace(/=/g, " sama dengan ");
    }
    return t.replace(/_{2,}/g, lang === "en" ? ", blank, " : ", kosong, ").replace(/\.\.\./g, ", ").replace(/\s+/g, " ").trim();
  }
  function norm(t, lang) { return sayify(t, lang); }
  function segs(t, lang) {
    return norm(t, lang).split(/\s*[.?!,:;()…\n"،؟؛·|/]+\s*/).map(function (s) { return s.trim(); })
      .filter(function (s) { return s && HAS.test(s); });
  }
  function words(s) {
    return String(s).split(/[\s\-']+/).filter(function (w) { return HAS.test(w); });
  }
  function key(lang, s) {
    var str = lang + "|" + String(s).toLowerCase(), h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ("0000000" + (h >>> 0).toString(16)).slice(-8);
  }
  return { sayify: sayify, norm: norm, segs: segs, words: words, key: key };
})();
if (typeof module !== "undefined") module.exports = VOICE;
