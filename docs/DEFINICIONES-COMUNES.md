# Definiciones comunes: diario de sueño y actigrafía · AdSalutem

Criterios que comparten la Agenda de Sueño (diario, desde la v5.1.0) y la aplicación de informes de
actigrafía (desde la v2.4.1; la comparación, desde la v2.5.0). Decididos el 12 de diciembre de 2026. Si se cambia uno, hay que cambiarlo en
las dos aplicaciones y en esta tabla, que está copiada en la documentación de cada una.

## Noches y días

| Parámetro | Definición común |
|-----------|------------------|
| Fecha de cada noche | Se rotula con sus dos fechas, «12→13». Por dentro, las dos identifican la noche por la fecha de la tarde, así que al cruzar datos no hay que convertir nada. |
| Noche laborable o libre | La del día en que se despierta (regla del MCTQ): la del viernes al sábado es libre; la del domingo al lunes, laborable. |
| Siestas | El sueño que termina entre 2 h antes y 1 h después de acostarse no es siesta: se muestra aparte («sueño antes de acostarse») y no suma en las 24 h. El mínimo es distinto a propósito: el diario cuenta todas las siestas anotadas; actigrafía sin diario, las de 30 min o más, porque no distingue bien una siesta corta de un rato quieto. Actigrafía con diario (3.4.0): cada siesta anotada se confirma si hay al menos 15 min de sueño medido a ± 90 min de la hora anotada (horas del actígrafo); la que no, y el sueño diurno no anotado, no cuentan salvo que el clínico los acepte en la revisión de siestas. El botón de eventos (dos pulsaciones de día) marca siestas con prioridad. |

## Cantidad y continuidad del sueño

| Parámetro | Criterio común | Fuente |
|-----------|----------------|--------|
| Duración del sueño | Tabla por edad de la NSF en horas enteras: adecuado = recomendado (adultos 7:00-9:59; desde 65 años, 7:00-8:59); «corto» y «por encima del rango» = puede ser apropiado (adultos 6 h y 10 h; de 18 a 25 años, hasta 11:59); insuficiente y excesivo = no recomendado. Bebés de 0-3 y de 4-11 meses por separado. | Hirshkowitz 2015 (NSF) |
| Qué sueño se valora | Adultos (18 años o más): el nocturno. Menores: el de 24 h (noche + siestas). | AASM/SRS; NSF |
| Sueño de 24 h y alerta de hipersomnia | Adultos: se muestra el sueño de 24 h (noche + siestas). Alerta (no puntúa) si llega a 11 h (ICSD-3) o si pasa de 10 h (9 h desde los 65 años; «sueño prolongado»). | ICSD-3; NSF |
| Latencia de sueño | Normal ≤ 30 min, límite 31-45, prolongada > 45, a todas las edades. Ojo: el diario la cuenta desde acostarse; actigrafía, desde apagar la luz. | Ohayon 2017 (NSF) |
| Eficiencia | Dentro de objetivo ≥ 85 %, baja ≤ 74 % (≤ 64 % de 18 a 25 años), límite entre medias, a todas las edades. | Ohayon 2017 (NSF) |
| Despertares | Solo los de 5 min o más. Normal ≤ 1 por noche (≤ 2 desde los 65 años), frecuentes ≥ 4, límite entre medias. El diario muestra aparte el total de despertares anotados. | Ohayon 2017 (NSF) |
| Deuda de sueño semanal | Fórmula del MCTQ con el sueño nocturno medio de laborables (W) y festivos (F): media ponderada O = (5·W + 2·F)/7; si O > W, deuda = (O − W)·5; si no, (O − F)·2. Normal < 2 h. Las dos aplicaciones usan el sueño real (sin la vigilia intercalada; en actigrafía, AcT), no la duración de dormirse a despertar del MCTQ original: la deuda es algo distinta de la del cuestionario, pero igual en las dos. | Roenneberg 2019 (MCTQ) |
| Siestas por semana | Más de 2 por semana, frecuentes. No se valora antes de los 6 años. | Ítem 1b de actigrafía |
| Siestas tardías | Las que empiezan desde las 16:00. Alguna en el registro = tardías. No se valora antes de los 6 años. | Ítem 5d de actigrafía |
| Tiempo en cama tras el último despertar | Adultos: normal ≤ 15 min, límite ≤ 30, elevado > 30. Menores: 15/25. Desde 65 años: 25/45. | Natale 2015 (diario de consenso) |

## Horario y ritmo circadiano

| Parámetro | Criterio común | Fuente |
|-----------|----------------|--------|
| Punto medio del sueño | Entre dormirse y el despertar final: hora de dormirse + la mitad de la duración (dormirse → despertar). La actigrafía lo calcula así desde la 2.10.0 (antes usaba la «Central Phase Measure» de MotionWare, que en registros normales difiere menos de 1 min). | MCTQ |
| Jet-lag social | MSF − MSW (punto medio en días libres menos en laborables). Sin jet-lag < 1 h, leve 1-2 h, marcado ≥ 2 h (en actigrafía, el ítem 4a puntúa con 2 h). | Roenneberg/Wittmann 2006 |
| Jet-lag social corregido (SJLsc) | Si en días libres se duerme igual o más, diferencia de las horas de dormirse; si se duerme menos, de las de despertar; si sale negativa, MSF − MSW. Informativo, no puntúa. | Jankowski 2017 |
| MSFsc | MSF corregido por la deuda de sueño con la fórmula del MCTQ: duración de dormirse a despertar (SD), semana ponderada 5:2 (SDweek); solo se corrige si en días libres se duerme más que en laborables. | Roenneberg 2003 (MCTQ) |
| Cronotipo | 5 categorías (matutino extremo, matutino moderado, intermedio, vespertino moderado, vespertino extremo) con límites de MSFsc por edad, en un eje que empieza a las 16:00. Hasta 12 años: 1:00 · 2:30 · 4:00 · 5:30. De 13 a 20: 3:30 · 5:00 · 6:30 · 8:00. De 21 a 65: 2:30 · 4:00 · 5:30 · 7:00. Más de 65: 1:30 · 3:00 · 4:30 · 6:00. Un valor justo en el límite cuenta en la categoría anterior. | Tabla de la plantilla de actigrafía |
| DLMO estimado | Hora media de dormirse en días libres − 2 h (sin días libres, todas las noches). Habitual entre las 19 y las 24 h; antes, adelantado; después, retrasado; no se valora antes de los 12 años. Es una estimación indirecta, con un margen individual de 1-2 h. Actigrafía conserva como opción la fórmula de Reiter 2020. | Burgess/Eastman; Cheng 2020 |
| SRI | Misma fórmula (200·P − 100, de −100 a +100), pero no intercambiable: el diario lo calcula en franjas de 30 min con lo que recuerda el paciente y actigrafía en épocas de 30 s. Cada uno con sus cortes: diario, concordancia alta ≥ 80 y baja < 60 (descriptivo); actigrafía, bueno ≥ 81 y bajo < 71,6. | Phillips 2017; Windred 2023 |
| Regularidad horaria | DE del punto medio del sueño: regular ≤ 60 min, límite 61-90, irregular > 90. Las DE de acostarse y de levantarse se muestran solo como dato descriptivo. En las dos es la DE circular, igual a la habitual con horarios agrupados y válida cuando cruzan el corte del eje de la noche. En las dos (actigrafía desde la 2.10.0, diario desde la 5.1.1 de pruebas), con menos de 7 noches no se valoran la regularidad ni el jet-lag social, y con una DE de más de 2 h (horario disperso: turnos, ritmo irregular) no se valoran el jet-lag social, el cronotipo ni el DLMO. | Huang y Redline 2019 |
| Variabilidad de la duración | DE del sueño nocturno: estable ≤ 60 min, límite 61-90, variable > 90 (el mismo corte que la regularidad). | Huang y Redline 2019 |

## Lo que no se compara

| Parámetro | Por qué |
|-----------|---------|
| WASO | Cada aplicación con sus cortes. La actigrafía cuenta como vigilia cualquier movimiento dentro del periodo de sueño y da 30-40 min en sanos; el diario, solo los despertares que se recuerdan. Diario: normal ≤ 20 min (más a partir de los 40 años). Actigrafía: ≤ 40 bueno, ≥ 60 malo (desde 65 años, 60/90). |
| Estabilidad interdiaria (IS) | El diario la llama «IS del diario (sueño/vigilia)» y la calcula con el sueño y la vigilia anotados; actigrafía, con la actividad (NPCRA). Mismo nombre técnico, distinta medida. |
| Índices compuestos | RU-SATED en el diario (Buysse 2014); índice de calidad propio en actigrafía (no validado). Son complementarios. |

## Comparación del diario con la actigrafía (desde la v5.1.0 del diario y la v2.5.0 de actigrafía)

| Paso | Criterio |
|------|----------|
| Datos | La Agenda exporta en su CSV la sección `NOCHES` (una fila por noche: fecha de la tarde, horas en HH:MM, duraciones en minutos, calidades 1-5, atípico). La actigrafía la lee; las copias cifradas no se pueden comparar. |
| Diario en papel (actigrafía 2.6.0) | La actigrafía también lee la foto o el escaneo de la hoja de papel de la unidad: casilla de 15 min sombreada = dormido, ↓ = acostarse, ↑ = levantarse. Latencia = de ↓ al primer sombreado; WASO = huecos dentro del sueño; despertar final = fin del último sombreado; sin flecha reconocida, no hay latencia ni eficiencia esa noche salvo que se escriba la hora. Siestas y sueño antes de acostarse, con los criterios comunes. Horas redondeadas a 15 min. De lo escrito a mano solo se leen las valoraciones, por su posición en la hoja, y se revisan en el editor: desde 3.5.0 un número del 1 (muy mal) al 5 (muy bien), la misma escala que la Agenda (antes, MB = 5 … MM = 1, que se sigue leyendo en las hojas antiguas); las de cada noche son las de la fila de la mañana siguiente. La fecha de la primera fila se escribe a mano en la aplicación. Las comparaciones siguen las mismas reglas. |
| Emparejar | Por la fecha de la tarde, la clave de las dos aplicaciones (no hay que sumar ni restar días). |
| Noches que no cuentan | Excluidas en la actigrafía, sin diario, atípicas en el diario y la del cambio de hora. Con menos de 7 noches comparables no se interpreta. |
| Diferencias por noche | Diario − actigrafía: sueño total, latencia, WASO, eficiencia, despertares ≥ 5 min y horas de acostarse (frente a apagar la luz), dormirse, despertar final y levantarse. |
| Resumen | Media (sesgo), mediana y límites de acuerdo de Bland-Altman (± 1,96 DE); noches con 60 min o más por debajo y por encima; rho de Spearman entre la calidad del sueño percibida y el sueño medido. |
| Índice de percepción (IPS) | 100 · sueño total medio del diario / sueño total medio de la actigrafía (Manconi 2010; Sun 2022). |
| Patrón orientativo | Concordante: IPS 90-110 % y diferencia media < 60 min. Subestimación: IPS < 85 % o el diario da 60 min o más menos (compatible con insomnio paradójico si la actigrafía mide 6 h o más). Sobreestimación: el diario da 60 min o más. El resto: discrepancia leve. No validados para el MotionWatch 8: calibrar con 20-30 pacientes y controles de la unidad. |
| Avisos | Fechas que no coinciden, edad distinta en el diario y desfase horario sistemático (60 min o más de media al dormirse o al despertar: diario rellenado de memoria o reloj con otra hora). |
