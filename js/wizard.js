// MOOVE RFID etiket seçim sihirbazı — WZ (alt gruplar + etiketler) build.py'den gelir
(function () {
  var f = document.getElementById('wz'), out = document.getElementById('wr');
  var L = {}; f.querySelectorAll('.q').forEach(function (q) { var k = q.dataset.k; L[k] = {}; q.querySelectorAll('label').forEach(function (l) { L[k][l.querySelector('input').value] = l.textContent; }); });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function val(k) { var x = f.querySelector('input[name="' + k + '"]:checked'); return x ? x.value : null; }
  f.addEventListener('reset', function () { out.hidden = true; out.innerHTML = ''; });
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var a = { app: val('app'), fr: val('fr'), s: val('s'), e: val('e'), m: val('m') };
    var eksik = Object.keys(a).filter(function (k) { return a[k] === null; });
    if (eksik.length) { var q = f.querySelector('.q[data-k="' + eksik[0] + '"]'); q.scrollIntoView({ behavior: 'smooth', block: 'center' }); q.style.borderColor = '#B8862E'; return; }
    var puan = WZ.map(function (it) {
      var p = 0;
      if (it.a.indexOf(a.app) > -1) p += 6;
      if (a.fr) { if (it.fr === a.fr) p += 4; else if (a.fr === 'dual') p += 0; else p -= 4; }
      if (it.s.indexOf(a.s) > -1) p += 3;
      if (it.e.indexOf(a.e) > -1) p += 2; else if (a.e !== 'indoor') p -= 1;
      if (a.m) { if (it.m.indexOf(a.m) > -1) p += 2; else p -= 2; }
      return { it: it, p: p };
    }).filter(function (x) { return x.p > 3; }).sort(function (x, y) { return y.p - x.p; }).slice(0, 4);
    var fr = a.fr || (puan[0] ? puan[0].it.fr : 'uhf');
    var FR = { uhf: WL.fr_uhf, nfc: WL.fr_nfc, dual: WL.fr_dual };
    var CHIP = { uhf: WL.chip_uhf, nfc: a.app === 'library' ? WL.chip_lib : WL.chip_nfc, dual: WL.chip_dual };
    var face, adh;
    if (a.m === 'hard') { face = WL.face_hard; adh = WL.adh_hard; }
    else if (a.s === 'fabric') { face = a.e === 'wash' ? WL.face_wash : WL.face_textile; adh = a.m === 'label' ? WL.adh_fab_label : WL.adh_fab_sewn; }
    else if (a.s === 'metal') { face = WL.face_metal; adh = WL.adh_metal; }
    else if (a.e === 'heat') { face = WL.face_heat; adh = WL.adh_heat; }
    else if (a.e === 'outdoor' || a.e === 'harsh' || a.s === 'plastic' || a.s === 'rubber') { face = WL.face_film; adh = a.s === 'plastic' ? WL.adh_plastic : WL.adh_acrylic; }
    else if (a.s === 'glass') { face = WL.face_glass; adh = WL.adh_glass; }
    else { face = WL.face_paper; adh = WL.adh_paper; }
    var rows = [[WL.r_freq, FR[fr]], [WL.r_chip, CHIP[fr]], [WL.r_face, face], [WL.r_adh, adh], [WL.r_print, WL.print]];
    var ozet = WL.answers + '\n' + ['app', 'fr', 's', 'e', 'm'].map(function (k) { return '- ' + (L[k][a[k]] || WL.notsure).trim(); }).join('\n') + '\n\n' + WL.suggested + '\n' + rows.map(function (r) { return '- ' + r[0] + ': ' + r[1]; }).join('\n');
    var h = '<span class="ey">' + WL.your + '</span><h2>' + WL.sug_h + '</h2><table>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td><b>' + esc(r[1]) + '</b></td></tr>'; }).join('') + '</table>' +
      '<p class="note">' + WL.note + '</p>';
    if (puan.length) h += '<h3 style="margin-bottom:14px">' + WL.match + '</h3><div class="grid g4">' + puan.map(function (x) {
      return '<a class="card" href="' + x.it.u + '"><div class="im pr"><img src="' + x.it.i + '" alt="' + esc(x.it.n) + '" loading="lazy"></div><div class="bd"><span class="k">' + esc(x.it.f) + '</span><b>' + esc(x.it.n) + '</b><small>' + x.it.c + ' ' + WL.products + '</small></div></a>';
    }).join('') + '</div>';
    else h += '<p>' + WL.none + '</p>';
    h += '<div class="btns" style="margin-top:24px"><a class="btn bp" href="' + QU + '?wizard=' + encodeURIComponent(ozet) + '">' + WL.quote + '</a></div>';
    out.innerHTML = h; out.hidden = false; out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
