// Pruebas de la v5.1.0 (pruebas): criterios comunes con la aplicación de actigrafía (diciembre de 2026).
// 1 cronotipo por edad (5 categorías) · 2 MSFsc con la fórmula del MCTQ · 3 DLMO = dormirse en días libres − 2 h ·
// 4 cada noche con sus dos fechas («12→13») · 5 adultos: duración con la noche, sueño de 24 h para la alerta de
// hipersomnia · 6 el sueño que acaba en las 2 h antes de acostarse se muestra aparte y no es siesta.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./harness');

async function loginDoctor(app) {
  app.doc.getElementById('luser').value = 'medico';
  app.doc.getElementById('lpass').value = 'clinica';
  app.doc.getElementById('loginBtn').click();
  await app.sleep(1200);
}
const h = (hh, mm = 0) => hh * 60 + mm;

test('1 · cronotipo por edad: los mismos límites que actigrafía, en un eje que empieza a las 16:00', async () => {
  const app = await loadApp();
  const c = (msf, edad) => app.evj(`cronotipoEdad(${msf},${edad})`);
  // adulto (21-65 años): límites 2:30 · 4:00 · 5:30 · 7:00
  assert.equal(c(h(2, 0), 40).t, 'Matutino extremo');
  assert.equal(c(h(3, 30), 40).t, 'Matutino moderado');
  assert.equal(c(h(4, 30), 40).t, 'Intermedio');
  assert.equal(c(h(6), 40).t, 'Vespertino moderado');
  assert.equal(c(h(8), 40).t, 'Vespertino extremo');
  // un MSFsc antes de medianoche es matutino extremo (antes salía «extremadamente vespertino»)
  assert.equal(c(h(23, 30), 40).t, 'Matutino extremo');
  // y uno a primera hora de la tarde, vespertino extremo
  assert.equal(c(h(13), 40).t, 'Vespertino extremo');
  // la edad cambia los límites: 4:30 es intermedio a los 40 años y matutino moderado a los 17 (límites 3:30 · 5:00)
  assert.equal(c(h(4, 30), 17).t, 'Matutino moderado');
  assert.equal(c(h(4, 30), 70).t, 'Intermedio');            // desde los 66 años: 1:30 · 3:00 · 4:30 · 6:00 (el límite cuenta en la categoría anterior, como en actigrafía)
  assert.equal(c(h(4, 45), 70).t, 'Vespertino moderado');
  assert.equal(c(h(4, 30), 8).t, 'Vespertino moderado');    // hasta los 12 años: 1:00 · 2:30 · 4:00 · 5:30
  assert.equal(c('null', 40), null);
  assert.deepEqual(app.errors, []);
});

test('2 y 3 · MSFsc del MCTQ (semana 5:2, solo si en libres se duerme más) y DLMO = dormirse en libres − 2 h', async () => {
  const app = await loadApp();
  const f = (lab, fes, total) => app.evj(`circadianoMCTQ(${JSON.stringify(lab)},${JSON.stringify(fes)},${JSON.stringify(total)})`);
  // 7 h entre semana, 9 h en libres: SDweek = (5·420 + 2·540)/7 = 454,3; corrección = (540 − 454,3)/2 = 42,9 min
  const r = f({ n: 10, mid: h(3, 30), sd: 420, so: h(23) }, { n: 4, mid: h(5, 30), sd: 540, so: h(1) }, { n: 14, mid: h(4), sd: 450, so: h(23, 30) });
  assert.equal(r.MSF, h(5, 30));
  assert.ok(Math.abs(r.corr - 300 / 7) < 1e-9, String(r.corr));
  assert.ok(Math.abs(r.MSFsc - (h(5, 30) - 300 / 7)) < 1e-9);
  assert.equal(r.DLMO, h(23));   // 01:00 − 2 h
  assert.equal(r.usedFreeDays, true);
  // si en libres no se duerme más, no se corrige
  assert.equal(f({ n: 10, mid: h(3, 30), sd: 480, so: h(23) }, { n: 4, mid: h(4), sd: 450, so: h(0) }, null).corr, 0);
  // sin días libres: todas las noches y sin corrección; el DLMO cruza la medianoche hacia atrás
  const s = f({ n: 14, mid: h(3), sd: 420, so: h(23, 30) }, { n: 0, mid: null, sd: null, so: null }, { n: 14, mid: h(3), sd: 420, so: h(0, 30) });
  assert.equal(s.usedFreeDays, false); assert.equal(s.MSFsc, h(3)); assert.equal(s.DLMO, h(22, 30));
  assert.deepEqual(app.errors, []);
});

test('4 · cada noche se rotula con sus dos fechas, también entre meses y años', async () => {
  const app = await loadApp();
  app.ev(`initState(); startDate=new Date('2026-12-30T00:00:00');`);
  assert.equal(app.evj('labelNoche(0)').dn, '30→31/12');
  assert.equal(app.evj('labelNoche(1)').dn, '31/12→1/1');
  assert.equal(app.evj('labelNoche(2)').dn, '1→2/1');
  assert.deepEqual(app.errors, []);
});

test('5 · alerta de hipersomnia con el sueño de 24 h, solo en adultos', async () => {
  const app = await loadApp();
  const a = (min, edad) => app.evj(`(alertaHipersomnia(${min},${edad})||{k:null}).k`);
  assert.equal(a(h(11), 30), 'icsd');
  assert.equal(a(h(10, 30), 30), 'prolongado');
  assert.equal(a(h(10), 30), null);
  assert.equal(a(h(9, 30), 70), 'prolongado');   // > 9 h desde los 65 años
  assert.equal(a(h(12), 10), null);              // en menores la duración ya se valora con las 24 h
  // caso de ejemplo: noche de 9 h 29 min más siestas → 11 h en 24 h
  await loginDoctor(app);
  await app.ev(`selectPatient('caso-hipersomnia')`);
  app.ev(`document.querySelector('nav.tabs button[data-view="analisis"]').click(); renderAnalysis()`);
  const t = app.ev(`document.getElementById('analisisContent').textContent`);
  assert.match(t, /24 h con siestas \d\d:\d\d \(≥ 11 h, ICSD-3\)/);
  assert.match(t, /24 h, con siestas: \d\d:\d\d/);
  assert.deepEqual(app.errors, []);
});

test('6 · el sueño que acaba en las 2 h antes de acostarse no es siesta: se muestra aparte', async () => {
  const app = await loadApp();
  app.ev(`initState(); startDate=new Date('2026-06-01T00:00:00');
    state[0].sie=[{t:'15:00',d:60},{t:'21:30',d:40}];`);
  // a las 23:00 a la cama: la siesta de las 15:00 es siesta; la de las 21:30 acaba a las 22:10 y es «antes de acostarse»
  assert.deepEqual(app.evj(`_siestasYPrevias(0,${h(23)})`), { nap: 60, prev: 40 });
  // a la 01:00 a la cama: la de las 21:30 acaba 2 h 50 min antes y vuelve a ser siesta
  assert.deepEqual(app.evj(`_siestasYPrevias(0,${h(1)})`), { nap: 100, prev: 0 });
  await loginDoctor(app);
  await app.ev(`selectPatient('caso-ritmo-irregular')`);
  app.ev(`document.querySelector('nav.tabs button[data-view="analisis"]').click(); renderAnalysis()`);
  const t = app.ev(`document.getElementById('analisisContent').textContent`);
  assert.match(t, /\+120′ antes de acostarse/);
  assert.match(t, /Se queda dormido antes de acostarse en 1 noche/);
  // y en el Excel del paciente, en su propia columna de la hoja «Diario»
  const hojas = {};
  app.win.XLSX = { utils: { book_new: () => ({}), aoa_to_sheet: a => a, book_append_sheet: (wb, ws, n) => { hojas[n] = ws; } }, writeFile: () => {} };
  app.ev('exportExcel()');
  const dia = hojas['Diario'].map(f => [...f]), k = dia[0].indexOf('Sueño antes de acostarse (min)');
  assert.equal(dia[0][k - 1], 'Siesta (min)');
  assert.equal(dia.slice(1).reduce((a, f) => a + (+f[k] || 0), 0), 120);
  assert.deepEqual(app.errors, []);
});

test('los diarios guardados en la v5.1.0 se siguen abriendo en la v5.0.0 de la raíz (misma versión de datos)', async () => {
  const app = await loadApp();
  await loginDoctor(app);
  await app.ev(`selectPatient('caso-normal')`);
  app.ev(`state[3].cmt='nota de la v5.1.0'`);
  app.doc.getElementById('saveBtn').click(); await app.sleep(400);
  const r = JSON.parse(app.storage()['agendasueno3:caso-normal']);
  assert.ok(['4.9.9', '5.0.0'].includes(r.ver), r.ver);
  assert.equal(app.ev('APP_VERSION'), '5.1.0');
  assert.deepEqual(app.errors, []);
});
