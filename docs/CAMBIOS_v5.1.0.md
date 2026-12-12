# Agenda de Sueño v5.1.0 · diciembre de 2026

Versión principal desde el 12 de diciembre de 2026: ocupa la raíz del sitio. La v5.0.0 sigue disponible en
`/v5.0.0/` (y congelada en la rama `version-5.0.0`).

Criterios comunes con la aplicación de informes de actigrafía (versión 2.4.0), para que el mismo
paciente salga igual en los dos informes. Parte de la v5.0.0 y solo cambia cálculos y textos del
análisis, el resumen para la consulta, el informe clínico y las exportaciones. Lo que ve y anota el
paciente no cambia.

| # | Qué | Antes (v5.0.0) | Ahora (v5.1.0, igual que actigrafía) |
|---|-----|----------------|--------------------------------------|
| 1 | Cronotipo | 7 categorías fijas de adulto | 5 categorías con límites por edad (≤ 12, 13-20, 21-65 y > 65 años), en un eje que empieza a las 16:00 |
| 2 | MSFsc | Corrección con el tiempo total de sueño y media simple | Fórmula del MCTQ: duración de dormirse a despertar, semana ponderada 5:2 y corrección solo si en días libres se duerme más |
| 3 | DLMO | MSFsc − 7 h | Hora media de dormirse en días libres − 2 h (sin días libres, todas las noches) |
| 4 | Fecha de cada noche | La de la tarde («12/6») | Las dos fechas («12→13/6») en análisis, tablas, informe y Excel |
| 5 | Sueño de 24 h en adultos | Solo en menores | En adultos la duración se valora con el sueño nocturno; el de 24 h (noche + siestas) se muestra y activa la alerta de hipersomnia (≥ 11 h, ICSD-3; > 10 h, o > 9 h desde los 65 años, «sueño prolongado») |
| 6 | Sueño antes de acostarse | Contaba como siesta | El sueño que acaba en las 2 h antes de acostarse (hasta 1 h después) se muestra aparte y no es siesta ni suma en las 24 h. Las demás siestas anotadas cuentan todas (actigrafía exige ≥ 30 min porque no distingue bien una siesta corta de un rato quieto) |
| 7 | Tiempo en cama tras el último despertar | — | Sin cambios: la escala de 3 niveles por edad del diario es la que ahora usa actigrafía |

## Segunda ronda: puntos de corte (12-12-2026)

Los cuatro son los que ya usaba actigrafía, que no cambia.

| Qué | Antes (v5.0.0) | Ahora (v5.1.0) |
|-----|----------------|----------------|
| Duración del sueño | 7:00-9:00 en adultos (7:00-8:00 desde 65 años); en menores, rangos de la AASM 2016 | Tabla de la NSF (Hirshkowitz 2015) en horas enteras: adecuado 7:00-9:59 en adultos (7:00-8:59 desde 65), «corto» y «por encima del rango» = puede ser apropiado (6 h y 10 h), insuficiente y excesivo fuera. En menores, también la NSF, con los bebés de 0-3 y 4-11 meses por separado |
| Latencia | Normal ≤ 20, límite ≤ 30 (desde 65 años, 30/45) | NSF (Ohayon 2017), todas las edades: normal ≤ 30, límite 31-45, prolongada > 45 |
| Eficiencia | Objetivo por edad (90 % en menores, menor desde los 40) | NSF, todas las edades: ≥ 85 % dentro de objetivo, ≤ 74 % baja (≤ 64 % de 18 a 25 años) |
| Despertares | Todos los anotados; normal ≤ 1, frecuentes > 2 | Solo los de 5 min o más (el total se muestra aparte); NSF: normal ≤ 1 (≤ 2 desde 65 años), frecuentes ≥ 4 |

El WASO y el despertar terminal mantienen sus cortes por edad (el WASO de actigrafía se mide de otra forma y
da más minutos), y el SRI sus propios cortes. El «IS» pasa a llamarse «IS del diario (sueño/vigilia)», porque
no es comparable con el IS de actigrafía, que se calcula con la actividad.

Ya coincidían antes y no cambian: jet-lag social (MSF − MSW), SRI (200·P − 100) y la clasificación de las noches laborables y festivas (cuenta el día en
que se despierta).

## Tercera ronda: regularidad, jet-lag y parámetros que solo tenía actigrafía (12-12-2026)

| Qué | Antes | Ahora (en las dos aplicaciones) |
|-----|-------|---------------------------------|
| Regularidad | Diario: la mayor DE de acostarse o levantarse (≤ 30 regular, > 60 muy variable). Actigrafía: ítem 4d con la DE del punto medio, pero las frases con la de acostarse y levantarse | DE del punto medio del sueño (Huang y Redline 2019): regular ≤ 60 min, límite 61-90, irregular > 90. Las DE de acostarse y de levantarse quedan como dato descriptivo |
| Variabilidad de la duración | Diario: DE del TST, ≤ 30 regular, > 60 muy variable. Actigrafía: estable si el rango ≤ 2 h | DE del sueño nocturno: estable ≤ 60 min, límite 61-90, variable > 90 |
| Jet-lag social | Diario: 3 niveles. Actigrafía: sin desplazamiento por debajo de 2 h | 3 niveles: sin jet-lag < 1 h, leve 1-2 h, marcado ≥ 2 h (el ítem 4c de actigrafía sigue puntuando con 2 h) |
| Deuda de sueño semanal | Solo actigrafía | MCTQ con el sueño nocturno medio de laborables y festivos (semana 5:2); normal < 2 h |
| Siestas por semana | Solo actigrafía | Más de 2 por semana, frecuentes; no se valora antes de los 6 años |
| Siestas tardías | Solo actigrafía | Las que empiezan desde las 16:00; alguna en el registro = tardías; no se valora antes de los 6 años |
| Rango del DLMO | Solo actigrafía | Habitual entre las 19 y las 24 h; antes, adelantado; después, retrasado; no se valora antes de los 12 años |
| SJLsc (Jankowski) | Solo el diario | También en actigrafía, con la misma fórmula (informativo) |

En el diario aparecen en la tabla «Indicadores de regularidad», en el recuadro del DLMO, en el resumen para la
consulta, en el texto clínico, en la exportación de datos y en el Excel («Análisis» y «Pacientes»). Siestas y
deuda también entran en las recomendaciones. La «Variabilidad horaria» se sigue exportando como dato descriptivo.

Efecto en los casos de demostración: «Retraso de fase» pasa de «muy variable» (DE de acostarse 98 min) a
regular (DE del punto medio 53 min), con deuda de 5 h y DLMO retrasado; «Ritmo irregular» y «Trabajo a
turnos» siguen irregulares; la anciana de 80 años y la hipersomnia muestran siestas frecuentes y tardías.

**Compatibilidad.** Los diarios se guardan con la misma versión de datos que la v5.0.0 (4.9.9 con un
solo diario; 5.0.0 con varios), así que un diario se abre entero en la v5.1.0 (raíz) y en la v5.0.0
(`/v5.0.0/`), en los dos sentidos.

**Pruebas.** `tests/v510.test.js` cubre los cambios de las tres rondas, la conexión con actigrafía y
el paso de los diarios entre la v5.1.0 y la v5.0.0. Las demás pruebas son las de la v5.0.0, con el número de versión
actualizado; las de la v5.0.0 siguen en `v5.0.0/tests/`.

## Conexión con actigrafía (12-12-2026)

El CSV que se exporta (copia de seguridad o «Exportar») lleva una sección nueva, `# SECCION=NOCHES`,
con una fila por noche anotada y los datos que la aplicación de actigrafía (versión 2.5.0 o
posterior) necesita para comparar el sueño percibido con el medido:

`noche; fecha; tipo; fuente; acostarse; dormirse; despertar_final; levantarse; latencia; waso;
despertares_5min; despertares_total; despertar_terminal; tst; tib; eficiencia; siestas_min;
antes_acostarse_min; cal_sueno; cal_despertar; cal_dia; atipico`

- `fecha` es la fecha de la tarde de la noche (AAAA-MM-DD), la misma clave que usa actigrafía.
- Horas en HH:MM y duraciones en minutos, ya calculadas por el diario (rejilla o editor de minutos).
- Calidades de 1 a 5; `atipico` = 1 si el día está marcado como atípico.
- Al importar el CSV en la Agenda la sección se ignora (las métricas se recalculan), y las versiones
  anteriores también la ignoran. Los enlaces comprimidos no la llevan, para no alargarlos.
