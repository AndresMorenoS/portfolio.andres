# E-02 · Anomalías en tráfico de red

**Pregunta:** ¿Se puede distinguir un ataque del tráfico normal usando solo estadísticas de los flujos, sin leer el contenido de los paquetes?
**Por qué es el diferenciador:** cruza redes (de la carrera) con datos y machine learning.
**Stack:** Python · Pandas · scikit-learn.

## Datos
- **Principal: UNSW-NB15** (UNSW Canberra): https://research.unsw.edu.au/projects/unsw-nb15-dataset. Usar `UNSW_NB15_training-set.csv` y `UNSW_NB15_testing-set.csv`. Uso académico gratuito; citar a Moustafa y Slay (2015).
- **Comparación: CIC-IDS2017** (https://www.unb.ca/cic/datasets/ids-2017.html). Tiene errores de etiquetado documentados (Engelen, Rimmer y Joosen); mencionarlo en el caso de estudio demuestra criterio.

## Método
1. **Exploración:** distribución de cada variable, balance de clases, atípicos.
2. **Línea base:** reglas simples con umbrales (por ejemplo, bytes o duración fuera de rango).
3. **Modelos:** Isolation Forest (no supervisado) frente a Random Forest (supervisado).
4. **Evaluación honesta:** precisión y recall **por tipo de ataque**, matriz de confusión. Nunca solo la exactitud global.

## Hitos
- [ ] Descargar y documentar el dataset.
- [ ] EDA.
- [ ] Línea base.
- [ ] Los dos modelos.
- [ ] Evaluación por clase y análisis de errores.
- [ ] Nota para no técnicos, repo y notebook.

## Cómo publicarlo en el sitio
Igual que E-01: editar `src/content/projects/{es,en}/e-02.md` (`stage`, `repo`, `notebook`, `findings`, `learned`, `status`) y reemplazar el boceto por el gráfico real.
