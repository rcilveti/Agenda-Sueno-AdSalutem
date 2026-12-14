# Agenda de Sueño v5.1.1 (pruebas) · diciembre de 2026

Versión de pruebas en `/v5.1.1/`. La v5.1.0 sigue siendo la versión principal, en la raíz. Parte de la
v5.1.0 y solo cambia cálculos y textos del análisis, el resumen para la consulta, el informe clínico y
las exportaciones. Lo que ve y anota el paciente no cambia, y guarda los diarios con la misma versión de
datos: un diario se abre entero en la raíz y en `/v5.1.1/`, en los dos sentidos.

Añade las dos salvaguardas que el informe de actigrafía aplica desde su 2.10.0 (14-12-2026), para que
los dos informes digan lo mismo con pocas noches o con horarios de turnos. El diario ya usaba la DE
circular del punto medio y el punto medio del MCTQ.

| Situación | Antes (v5.1.0) | Ahora (v5.1.1, igual que actigrafía 2.10.0) |
|-----------|----------------|---------------------------------------------|
| Menos de 7 noches con datos | Regularidad y jet-lag social valorados como siempre | No se valoran la regularidad (DE del punto medio) ni el jet-lag social; se muestran los valores con «No valorable (< 7 noches)» y un aviso. RU-SATED deja la regularidad sin evaluar |
| Horario disperso: DE del punto medio > 2 h (turnos, ritmo irregular) | Jet-lag social, cronotipo y DLMO valorados con las medias de laborables y festivos | Las medias no representan ninguna noche: no se valoran el jet-lag social (ni el SJLsc, que se muestran como «—»), el cronotipo ni el DLMO (se muestra su hora solo como dato). Aviso en «Horarios del sueño», en la fiabilidad del cronotipo, en el resumen para la consulta y en el informe clínico, que habla de «horario disperso» en lugar de «irregularidad de horarios» |

Dónde se ve:

- **Análisis**: aviso bajo «Horarios del sueño»; cronotipo «No valorable»; DLMO con «No valorable
  (horario disperso)»; filas de regularidad y jet-lag con la valoración nueva.
- **Informe clínico**: frase sobre las noches que faltan o sobre el horario disperso; sin cronotipo,
  DLMO ni jet-lag en esos casos, y sin las recomendaciones que dependen de ellos.
- **CSV** (sección `METRICAS`): filas nuevas `regularidad_valoracion`, `horario_disperso` (1/0) y
  `jet_lag_social_valoracion`; `cronotipo` y `DLMO_valoracion` dicen «No valorable (horario disperso)».
  Los valores numéricos se exportan igual. La sección `NOCHES`, que lee actigrafía, no cambia.
- **Excel** (análisis y comparación de diarios) y **análisis longitudinal**: las mismas valoraciones.

Casos de demostración: solo cambia «Trabajo a turnos» (DE del punto medio ±195 min), que pasa a horario
disperso: cronotipo y DLMO «No valorable» y jet-lag «—». Los demás 33 casos dan lo mismo que en la v5.1.0
(ninguno tiene menos de 7 noches).

Pruebas: `v5.1.1/tests/v511.test.js` (7 pruebas) y las de la raíz ejecutadas contra esta versión.
