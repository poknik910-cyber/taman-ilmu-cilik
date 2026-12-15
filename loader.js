/* Pemuat: guna fail kemas kini yang disimpan (jika ada), jika tidak guna fail asal dalam app.
   Jika kemas kini rosak dan app tidak dapat dibuka, kemas kini dibuang secara automatik. */
(function () {
  var BASE_FILES = ["data_games.js", "data_t1.js", "data_subjects.js", "voice.js", "audio/keys_local.js", "audio/keys.js", "gen.js", "data_upper.js", "app.js", "i18n_data.js", "i18n.js", "games.js"];
  window.APP_BUILD_VERSION = 4;
  function get(k) { try { return localStorage.getItem("tic_" + k); } catch (e) { return null; } }
  function del(k) { try { localStorage.removeItem("tic_" + k); } catch (e) {} }
  var man = null; try { man = JSON.parse(get("upd_manifest") || "null"); } catch (e) { man = null; }
  if (man && !(man.version > window.APP_BUILD_VERSION)) { clearUpd(man); man = null; }
  var files = man && man.files ? man.files : BASE_FILES;
  window.CONTENT_VERSION = man ? man.version : window.APP_BUILD_VERSION;
  window.__bootOK = false;
  function clearUpd(m) { (m && m.files || []).forEach(function (f) { del("upd_" + f); }); del("upd_manifest"); }
  files.forEach(function (f) {
    var code = man ? get("upd_" + f) : null;
    if (f === "audio/keys_local.js") { document.write('<script src="audio/keys_local.js"><\/script>'); return; }
    if (code) document.write("<script>" + code.replace(/<\/script/gi, "<\\/script") + "\n//# sourceURL=" + f + "<\/script>");
    else document.write('<script src="' + f + '"><\/script>');
  });
  setTimeout(function () {
    if (!window.__bootOK && man) { clearUpd(man); location.reload(); }
  }, 4000);
})();
