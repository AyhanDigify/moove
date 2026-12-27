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
    var FR = { uhf: 'UHF RFID (860–960 MHz) — read with fixed or handheld readers', nfc: 'HF / NFC (13.56 MHz) — read with smartphones and HF readers', dual: 'Dual frequency — UHF for readers and NFC for smartphones' };
    var CHIP = { uhf: 'UHF chip such as NXP UCODE 9 or Impinj M830; on-metal or high-memory chips where required', nfc: a.app === 'library' ? 'HF chip such as NXP ICODE SLIX2 (ISO 15693)' : 'NFC chip such as NXP NTAG213 / NTAG216 (NFC Forum Type 2)', dual: 'Dual-frequency chip such as EM Microelectronic EM4425 (UHF + NFC)' };
    var face, adh;
    if (a.m === 'hard') { face = 'Rigid tag body — ABS, PCB, ceramic or polyester construction'; adh = 'Screw, rivet, cable tie or double-sided tape'; }
    else if (a.s === 'fabric') { face = a.e === 'wash' ? 'Wash-resistant textile tag construction' : 'Textile label or hang tag'; adh = a.m === 'label' ? 'Adhesive suited to the fabric — tested on your item' : 'Sewn-in or hang-tag attachment'; }
    else if (a.s === 'metal') { face = 'On-metal construction — printable PET face or rigid body, metal-tuned inlay'; adh = 'Strong permanent acrylic or double-sided tape'; }
    else if (a.e === 'heat') { face = 'Heat-resistant face such as polyimide (PI) or PET, verified for your process'; adh = 'Adhesive selected and tested for your temperature range'; }
    else if (a.e === 'outdoor' || a.e === 'harsh' || a.s === 'plastic' || a.s === 'rubber') { face = 'White PP, BOPP or PET film'; adh = a.s === 'plastic' ? 'Strong permanent rubber-based or high-tack hot-melt' : 'Permanent acrylic'; }
    else if (a.s === 'glass') { face = 'White or clear PET / PP film'; adh = 'Clear permanent acrylic'; }
    else { face = 'Coated paper — or PP film if the label must resist moisture'; adh = 'General-purpose permanent rubber-based'; }
    var rows = [['Frequency', FR[fr]], ['Chip', CHIP[fr]], ['Face material', face], ['Adhesive / fixing', adh], ['Printing & encoding', 'Blank, pre-printed or variable data; EPC / NFC encoded and matched to the print']];
    var ozet = 'Selection Wizard answers:\n' + ['app', 'fr', 's', 'e', 'm'].map(function (k) { return '- ' + (L[k][a[k]] || 'Not sure').trim(); }).join('\n') + '\n\nSuggested construction:\n' + rows.map(function (r) { return '- ' + r[0] + ': ' + r[1]; }).join('\n');
    var h = '<span class="ey">Your recommendation</span><h2>Suggested construction</h2><table>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td><b>' + esc(r[1]) + '</b></td></tr>'; }).join('') + '</table>' +
      '<p class="note">A starting point — we confirm the final construction with samples on your product and reader set-up.</p>';
    if (puan.length) h += '<h3 style="margin-bottom:14px">Matching label types</h3><div class="grid g4">' + puan.map(function (x) {
      return '<a class="card" href="' + x.it.u + '"><div class="im pr"><img src="' + x.it.i + '" alt="' + esc(x.it.n) + '" loading="lazy"></div><div class="bd"><span class="k">' + esc(x.it.f) + '</span><b>' + esc(x.it.n) + '</b><small>' + x.it.c + ' products</small></div></a>';
    }).join('') + '</div>';
    else h += '<p>No standard label type matches all your answers — this is exactly what we build to order. Send us your answers and we will propose a construction.</p>';
    h += '<div class="btns" style="margin-top:24px"><a class="btn bp" href="' + QU + '?wizard=' + encodeURIComponent(ozet) + '">Get a quote with these answers →</a></div>';
    out.innerHTML = h; out.hidden = false; out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
