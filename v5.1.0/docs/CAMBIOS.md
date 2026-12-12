# Agenda de Sueño v5.1.0 (pruebas) · diciembre de 2026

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

Ya coincidían antes y no cambian: jet-lag social (MSF − MSW), SRI (200·P − 100), regularidad del punto
medio (DE, corte de 60 min) y la clasificación de las noches laborables y festivas (cuenta el día en
que se despierta).

**Compatibilidad.** Los diarios se guardan con la misma versión de datos que la v5.0.0 (4.9.9 con un
solo diario; 5.0.0 con varios), así que se abren enteros en la raíz y al revés. Los enlaces y QR de
acceso que se generen desde esta carpeta llevan a esta versión: para probarla, mejor no dar accesos a
pacientes desde aquí.

**Pruebas.** `tests/v510.test.js` cubre los cambios de las dos rondas. Las demás pruebas son las de la v5.0.0, con
el número de versión actualizado.
