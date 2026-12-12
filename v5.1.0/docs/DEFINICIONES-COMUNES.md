# Definiciones comunes: diario de sueño y actigrafía · AdSalutem

Criterios que comparten la Agenda de Sueño (diario, desde la v5.1.0) y la aplicación de informes de
actigrafía (desde la v2.4.1). Decididos el 12 de diciembre de 2026. Si se cambia uno, hay que cambiarlo en
las dos aplicaciones y en esta tabla, que está copiada en la documentación de cada una.

## Noches y días

| Parámetro | Definición común |
|-----------|------------------|
| Fecha de cada noche | Se rotula con sus dos fechas, «12→13». Por dentro, las dos identifican la noche por la fecha de la tarde, así que al cruzar datos no hay que convertir nada. |
| Noche laborable o libre | La del día en que se despierta (regla del MCTQ): la del viernes al sábado es libre; la del domingo al lunes, laborable. |
| Siestas | El sueño que termina entre 2 h antes y 1 h después de acostarse no es siesta: se muestra aparte («sueño antes de acostarse») y no suma en las 24 h. El mínimo es distinto a propósito: el diario cuenta todas las siestas anotadas; actigrafía, las de 30 min o más, porque no distingue bien una siesta corta de un rato quieto. |

## Cantidad y continuidad del sueño

| Parámetro | Criterio común | Fuente |
|-----------|----------------|--------|
| Duración del sueño | Tabla por edad de la NSF en horas enteras: adecuado = recomendado (adultos 7:00-9:59; desde 65 años, 7:00-8:59); «corto» y «por encima del rango» = puede ser apropiado (adultos 6 h y 10 h; de 18 a 25 años, hasta 11:59); insuficiente y excesivo = no recomendado. Bebés de 0-3 y de 4-11 meses por separado. | Hirshkowitz 2015 (NSF) |
| Qué sueño se valora | Adultos (18 años o más): el nocturno. Menores: el de 24 h (noche + siestas). | AASM/SRS; NSF |
| Sueño de 24 h y alerta de hipersomnia | Adultos: se muestra el sueño de 24 h (noche + siestas). Alerta (no puntúa) si llega a 11 h (ICSD-3) o si pasa de 10 h (9 h desde los 65 años; «sueño prolongado»). | ICSD-3; NSF |
| Latencia de sueño | Normal ≤ 30 min, límite 31-45, prolongada > 45, a todas las edades. Ojo: el diario la cuenta desde acostarse; actigrafía, desde apagar la luz. | Ohayon 2017 (NSF) |
| Eficiencia | Dentro de objetivo ≥ 85 %, baja ≤ 74 % (≤ 64 % de 18 a 25 años), límite entre medias, a todas las edades. | Ohayon 2017 (NSF) |
| Despertares | Solo los de 5 min o más. Normal ≤ 1 por noche (≤ 2 desde los 65 años), frecuentes ≥ 4, límite entre medias. El diario muestra aparte el total de despertares anotados. | Ohayon 2017 (NSF) |
| Deuda de sueño semanal | Fórmula del MCTQ con el sueño nocturno medio de laborables (W) y festivos (F): media ponderada O = (5·W + 2·F)/7; si O > W, deuda = (O − W)·5; si no, (O − F)·2. Normal < 2 h. | Roenneberg 2019 (MCTQ) |
| Siestas por semana | Más de 2 por semana, frecuentes. No se valora antes de los 6 años. | Ítem 4a de actigrafía |
| Siestas tardías | Las que empiezan desde las 16:00. Alguna en el registro = tardías. No se valora antes de los 6 años. | Ítem 5c de actigrafía |
| Tiempo en cama tras el último despertar | Adultos: normal ≤ 15 min, límite ≤ 30, elevado > 30. Menores: 15/25. Desde 65 años: 25/45. | Natale 2015 (diario de consenso) |

## Horario y ritmo circadiano

| Parámetro | Criterio común | Fuente |
|-----------|----------------|--------|
| Punto medio del sueño | Entre dormirse y el despertar final. | MCTQ |
| Jet-lag social | MSF − MSW (punto medio en días libres menos en laborables). Sin jet-lag < 1 h, leve 1-2 h, marcado ≥ 2 h (en actigrafía, el ítem 4c puntúa con 2 h). | Roenneberg/Wittmann 2006 |
| Jet-lag social corregido (SJLsc) | Si en días libres se duerme igual o más, diferencia de las horas de dormirse; si se duerme menos, de las de despertar; si sale negativa, MSF − MSW. Informativo, no puntúa. | Jankowski 2017 |
| MSFsc | MSF corregido por la deuda de sueño con la fórmula del MCTQ: duración de dormirse a despertar (SD), semana ponderada 5:2 (SDweek); solo se corrige si en días libres se duerme más que en laborables. | Roenneberg 2003 (MCTQ) |
| Cronotipo | 5 categorías (matutino extremo, matutino moderado, intermedio, vespertino moderado, vespertino extremo) con límites de MSFsc por edad, en un eje que empieza a las 16:00. Hasta 12 años: 1:00 · 2:30 · 4:00 · 5:30. De 13 a 20: 3:30 · 5:00 · 6:30 · 8:00. De 21 a 65: 2:30 · 4:00 · 5:30 · 7:00. Más de 65: 1:30 · 3:00 · 4:30 · 6:00. Un valor justo en el límite cuenta en la categoría anterior. | Tabla de la plantilla de actigrafía |
| DLMO estimado | Hora media de dormirse en días libres − 2 h (sin días libres, todas las noches). Habitual entre las 19 y las 24 h; antes, adelantado; después, retrasado; no se valora antes de los 12 años. Es una estimación indirecta, con un margen individual de 1-2 h. Actigrafía conserva como opción la fórmula de Reiter 2020. | Burgess/Eastman; Cheng 2020 |
| SRI | Misma fórmula (200·P − 100, de −100 a +100), pero no intercambiable: el diario lo calcula en franjas de 30 min con lo que recuerda el paciente y actigrafía en épocas de 30 s. Cada uno con sus cortes: diario, concordancia alta ≥ 80 y baja < 60 (descriptivo); actigrafía, bueno ≥ 81 y bajo < 71,6. | Phillips 2017; Windred 2023 |
| Regularidad horaria | DE del punto medio del sueño: regular ≤ 60 min, límite 61-90, irregular > 90. Las DE de acostarse y de levantarse se muestran solo como dato descriptivo. | Huang y Redline 2019 |
| Variabilidad de la duración | DE del sueño nocturno: estable ≤ 60 min, límite 61-90, variable > 90 (el mismo corte que la regularidad). | Huang y Redline 2019 |

## Lo que no se compara

| Parámetro | Por qué |
|-----------|---------|
| WASO | Cada aplicación con sus cortes. La actigrafía cuenta como vigilia cualquier movimiento dentro del periodo de sueño y da 30-40 min en sanos; el diario, solo los despertares que se recuerdan. Diario: normal ≤ 20 min (más a partir de los 40 años). Actigrafía: ≤ 40 bueno, ≥ 60 malo (desde 65 años, 60/90). |
| Estabilidad interdiaria (IS) | El diario la llama «IS del diario (sueño/vigilia)» y la calcula con el sueño y la vigilia anotados; actigrafía, con la actividad (NPCRA). Mismo nombre técnico, distinta medida. |
| Índices compuestos | RU-SATED en el diario (Buysse 2014); índice de calidad propio en actigrafía (no validado). Son complementarios. |
