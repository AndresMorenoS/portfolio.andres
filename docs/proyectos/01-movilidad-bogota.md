# E-01 · Cómo se mueve Bogotá

> **Primer proyecto por terminar:** el portafolio ya se publica como "en construcción"; este proyecto es el primero que debe cambiar su boceto por un gráfico real.

**Pregunta:** ¿En qué horas y localidades se concentran los viajes, y qué le diría eso a quien planea el transporte?
**Tipo:** análisis exploratorio + dashboard.
**Stack:** SQL (SQLite) · Python/Pandas · estadística descriptiva · **Power BI** (aquí se aprende; sirve de preparación para el PL-300).

## Datos (confirma licencia, fechas y formato al abrirlos)
- **Opción A (recomendada):** Encuesta de Movilidad 2023 Bogotá-Región, en el Observatorio de Movilidad: https://observatorio.movilidadbogota.gov.co. Confirmar si los microdatos se descargan y en qué formato.
- **Opción B (lista para usar):** Anuario de Siniestralidad vial en Datos Abiertos Bogotá: https://datosabiertos.bogota.gov.co/dataset/anuario-siniestralidad. Cambia la pregunta a *"¿dónde, cuándo y a quién le pasan los siniestros viales?"*.
- Complementos: TransMiBici, validaciones de TransMilenio, GTFS de TransMilenio y SITP (para mapas).

Revisa primero el Observatorio (unos 30 minutos). Si no hay microdatos, usa la opción B.

## Hitos
1. Elegir el dataset y documentar fuente y licencia.
2. Cargarlo en SQLite y responder **5 preguntas con SQL** (guárdalas en `sql/`).
3. EDA en Pandas: distribuciones por hora, día y localidad; faltantes y duplicados.
4. Estadística descriptiva: horas pico frente a valle, días hábiles frente a fin de semana.
5. Dashboard en Power BI con filtros por localidad y franja horaria. Publicarlo con *Publish to web* o subir capturas y el `.pbix`.
6. Nota para no técnicos.
7. Reemplazar el boceto del sitio por un gráfico real.

## Cómo publicarlo en el sitio
- Editar `src/content/projects/es/e-01.md` y `en/e-01.md`: subir `stage`, añadir `repo` y `notebook`, escribir `findings` y `learned`, cambiar `status` a `terminado` al final.
- Reemplazar `cover` por la imagen del gráfico real (en `src/assets/`) y quitar "boceto ilustrativo" de `coverAlt` y `figureCaption`.
