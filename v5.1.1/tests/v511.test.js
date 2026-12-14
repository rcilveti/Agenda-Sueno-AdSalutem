// Pruebas de la v5.1.1 (pruebas): las dos salvaguardas que el informe de actigrafía aplica desde su 2.10.0
// (14-12-2026), ahora también en el diario.
// 1 con menos de 7 noches con datos no se valoran la regularidad (DE del punto medio) ni el jet-lag social ·
// 2 con una DE del punto medio de más de 2 h (horario disperso: turnos, ritmo irregular) no se valoran el jet-lag
//   social, el cronotipo ni el DLMO · 3 misma versión de datos que la v5.1.0 de la raíz.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./harness');
const fs = require('fs');
const path = require('path');

async function loginDoctor(app) {
  app.doc.getElementById('luser').value = 'medico';
  app.doc.getElementById('lpass').value = 'clinica';
  app.doc.getElementById('loginBtn').click();
  await app.sleep(1200);
}
const analisis = app => {
  app.ev(`document.querySelector('nav.tabs button[data-view="analisis"]').click(); renderAnalysis()`);
  return app.ev(`document.getElementById('analisisContent').textContent`);
};
// un diario de prueba con «noches» noches anotadas y, si se pide, horarios muy dispersos
async function diario(app, id, noches, disperso) {
  await app.ev(`(async()=>{ patient=${JSON.stringify(id)}; await upsertIndex(patient,'Prueba 5.1.1');
    await saveRec(patient,{patient,name:'Prueba 5.1.1',start:'2026-11-02',birth:'1979-04-04',sex:'F',cat:'demo',state:Array.from({length:DAYS},blankDay)});
    await populatePatients(); await selectPatient(patient); })()`);
  app.ev(`(()=>{ for(let d=0;d<${noches};d++){
    const b=${disperso ? `['23:00','07:30','15:30'][Math.floor(d/7)%3]` : `'23:30'`};
    const f=${disperso ? `['07:00','15:00','23:00'][Math.floor(d/7)%3]` : `'07:00'`};
    AgendaPuente.guardar(d,{gd:{b,s:20,w:[],f,r:f},ev:[],sie:null,qs:3,qd:3,qe:3}); } })()`);
  await app.sleep(80); app.ev('flushAutoSave()'); await app.sleep(250);
}

test('versión 5.1.1 de pruebas', async () => {
  const app = await loadApp();
  assert.equal(app.ev('APP_VERSION'), '5.1.1');
  assert.match(app.ev('APP_DATE'), /pruebas/);
  assert.deepEqual(app.errors, []);
});

test('1 · salvaguardas: 7 noches y 2 h de DE del punto medio, como actigrafía', async () => {
  const app = await loadApp();
  assert.equal(app.ev('NOCHES_MINIMAS'), 7);
  assert.equal(app.ev('DISPERSO_MIN'), 120);
  assert.deepEqual(app.evj('guardasHorario({n:6,midSd:40})'), { n: 6, pocas: true, disperso: false });
  assert.deepEqual(app.evj('guardasHorario({n:7,midSd:120})'), { n: 7, pocas: false, disperso: false });
  assert.deepEqual(app.evj('guardasHorario({n:21,midSd:121})'), { n: 21, pocas: false, disperso: true });
  // regularidad: con pocas noches no se valora; sin la salvaguarda, los cortes de siempre
  assert.equal(app.evj('evRegularidad(95,{pocas:true})').txt, 'No valorable (< 7 noches)');
  assert.equal(app.evj('evRegularidad(95,{pocas:false})').txt, 'Irregular');
  assert.equal(app.evj('evRegularidad(50,null)').txt, 'Regular');
  // jet-lag: con horario disperso, «—» y no valorable; con pocas noches, el valor y no valorable
  assert.equal(app.evj('evJetLag(150,{disperso:true})').txt, 'No valorable (horario disperso)');
  assert.equal(app.evj('evJetLag(150,{pocas:true})').txt, 'No valorable (< 7 noches)');
  assert.equal(app.evj('evJetLag(150,{})').txt, 'Marcado');
  assert.equal(app.ev('jetLagVisible(150,{disperso:true})'), null);
  assert.equal(app.ev('jetLagVisible(150,{pocas:true})'), 150);
  // DLMO: la edad manda (antes de los 12 años no se valora); después, el horario disperso
  assert.equal(app.evj('cutDLMO(1440-30,40,{disperso:true})').txt, 'No valorable (horario disperso)');
  assert.equal(app.evj('cutDLMO(1440-30,8,{disperso:true})').txt, 'No se valora (< 12 años)');
  assert.equal(app.evj('cutDLMO(21*60,40)').txt, 'Habitual (19-24 h)');
  assert.deepEqual(app.errors, []);
});

test('2 · trabajo a turnos (horario disperso): sin jet-lag, cronotipo ni DLMO en el análisis, el informe, el CSV y el Excel', async () => {
  const app = await loadApp();
  await loginDoctor(app);
  await app.ev(`selectPatient('caso-trabajo-turnos')`);
  const A = app.evj('(()=>{const A=analysisData();return {G:A.G,midSd:A.total.midSd,chrono:A.chrono}})()');
  assert.equal(A.G.disperso, true);
  assert.ok(A.midSd > 120, String(A.midSd));
  assert.equal(A.chrono, 'No valorable (horario disperso)');
  const t = analisis(app);
  assert.match(t, /Horario disperso: el punto medio del sueño varía ±\d+ min entre noches \(más de 2 h\)/);
  assert.match(t, /Jet-lag social \(\|MSF−MSW\|\).*No se valora con menos de 7 noches ni con un horario disperso.*—No valorable \(horario disperso\)/);
  assert.match(t, /Cronotipo estimado/);
  assert.match(t, /no se valoran el cronotipo ni el DLMO/);
  assert.match(t, /no se valoran el jet-lag social, el cronotipo ni el DLMO/);   // informe clínico
  assert.match(t, /horario disperso \(turnos o ritmo irregular\)/);
  assert.doesNotMatch(t, /El cronotipo estimado \(MSFsc/);
  assert.doesNotMatch(t, /jet-lag social marcado/);
  // el resumen para la consulta lo señala
  assert.match(t, /Horario disperso \(punto medio ±\d+ min\): no se valoran jet-lag social, cronotipo ni DLMO/);
  // CSV: métricas con la valoración y la marca
  const csv = app.ev('buildUnifiedCsv()');
  assert.match(csv, /\nhorario_disperso;1;/);
  assert.match(csv, /\ncronotipo;No valorable \(horario disperso\);/);
  assert.match(csv, /\nDLMO_valoracion;No valorable \(horario disperso\);/);
  assert.match(csv, /\njet_lag_social_valoracion;No valorable \(horario disperso\);/);
  // Excel
  const hojas = {};
  app.win.XLSX = { utils: { book_new: () => ({}), aoa_to_sheet: a => a, book_append_sheet: (wb, ws, n) => { hojas[n] = ws; } }, writeFile: () => {} };
  app.ev('exportExcel()');
  const fila = n => hojas['Análisis'].find(f => f[0] === n);
  assert.equal(fila('Jet-lag social (|MSF−MSW|)')[1], '');
  assert.equal(fila('Jet-lag social (|MSF−MSW|)')[2], 'No valorable (horario disperso)');
  assert.equal(fila('Cronotipo estimado')[1], 'No valorable (horario disperso)');
  assert.equal(fila('DE del punto medio del sueño')[2], 'Irregular');
  assert.deepEqual(app.errors, []);
});

test('3 · un horario regular no cambia: ni avisos ni valoraciones distintas', async () => {
  const app = await loadApp();
  await loginDoctor(app);
  await app.ev(`selectPatient('caso-ritmo-irregular')`);   // DE ±106 min: irregular, pero no disperso
  assert.equal(app.evj('analysisData().G.disperso'), false);
  const t = analisis(app);
  assert.doesNotMatch(t, /Horario disperso|No valorable/);
  assert.match(t, /irregularidad de horarios/);
  assert.match(t, /Horarios irregulares \(DE del punto medio ±\d+ min\)/);
  assert.deepEqual(app.errors, []);
});

test('4 · menos de 7 noches: ni regularidad ni jet-lag social', async () => {
  const app = await loadApp();
  await loginDoctor(app);
  await diario(app, 'pac-511-pocas', 5, true);
  const A = app.evj('(()=>{const A=analysisData();return {G:A.G,R:A.rusated.dims.find(d=>d.clave==="R")}})()');
  assert.deepEqual(A.G, { n: 5, pocas: true, disperso: A.G.disperso });
  assert.equal(A.R.ok, null);
  assert.match(A.R.detalle, /No evaluable con menos de 7 noches/);
  const t = analisis(app);
  assert.match(t, /Solo 5 noches con datos: no se valoran la regularidad de los horarios ni el jet-lag social/);
  assert.match(t, /Desviación del punto medio del sueño \(DE\).*No valorable \(< 7 noches\)/);
  assert.match(t, /Con 5 noches con datos no se valoran la regularidad de los horarios ni el jet-lag social/);
  assert.doesNotMatch(t, /irregularidad de horarios/);
  assert.match(app.ev('buildUnifiedCsv()'), /\nregularidad_valoracion;No valorable \(< 7 noches\);/);
  assert.deepEqual(app.errors, []);
});

test('5 · 7 noches regulares: se valoran con normalidad', async () => {
  const app = await loadApp();
  await loginDoctor(app);
  await diario(app, 'pac-511-siete', 7, false);
  assert.deepEqual(app.evj('analysisData().G'), { n: 7, pocas: false, disperso: false });
  const t = analisis(app);
  assert.doesNotMatch(t, /No valorable \(< 7 noches\)|Horario disperso/);
  assert.match(t, /Desviación del punto medio del sueño \(DE\).*Regular/);
  assert.deepEqual(app.errors, []);
});

// la v5.1.1 de pruebas no cambia la versión de datos: un diario anotado en ella se abre en la v5.1.0 de la raíz
const RAIZ = [path.join(__dirname, '..', '..', 'index.html')].find(f => fs.existsSync(f)) || '';
test('6 · un diario anotado en la 5.1.1 se abre entero en la 5.1.0 de la raíz', { skip: !RAIZ }, async () => {
  const app = await loadApp();
  await loginDoctor(app);
  await diario(app, 'pac-511-datos', 21, false);
  const ver = JSON.parse(app.storage()['agendasueno3:pac-511-datos']).ver;
  assert.ok(['4.9.9', '5.0.0'].includes(ver), ver);
  const raiz = await loadApp({ file: RAIZ, storage: app.storage(), quiet: true });
  assert.equal(raiz.ev('APP_VERSION'), '5.1.0');
  await loginDoctor(raiz);
  await raiz.ev(`selectPatient('pac-511-datos')`);
  assert.equal(raiz.ev('_diasConDatos(state)'), 21);
  assert.ok(!raiz.doc.getElementById('avisoVersion'));
  assert.deepEqual(app.errors, []);
});
