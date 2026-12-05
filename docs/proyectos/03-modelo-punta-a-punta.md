# E-03 · Modelo de punta a punta

> Está en **"Lo que viene"**: arranca cuando E-01 y E-02 estén publicados.

**Idea:** de datos crudos a una **demo en Streamlit** que cualquiera pueda probar.
**Stack:** Pandas · scikit-learn (con `Pipeline`) · Streamlit Community Cloud (gratis).

## Dataset candidato
- **Resultados Saber 11 (ICFES):** ¿qué factores socioeconómicos y del colegio predicen el puntaje global? Fuente: https://www.icfes.gov.co/data-icfes y publicaciones en https://www.datos.gov.co. Confirmar licencia y estado abierto.
- **Ética:** los datos son anonimizados, pero el README debe hablar de sesgo y dejar claro que el modelo no sirve para decidir sobre personas.

## Hitos
1. Elegir problema y dataset; escribir la pregunta.
2. Limpieza y *feature engineering* dentro de un `Pipeline`.
3. Línea base y dos modelos; validación cruzada.
4. Interpretar: qué variables pesan y dónde falla.
5. App en Streamlit: formulario de entrada, predicción y explicación.
6. Desplegar en Streamlit Community Cloud y enlazarla.

## Cómo publicarlo en el sitio
Cambiar `status` de `semilla` a `curso` en `src/content/projects/{es,en}/e-03.md`, añadir `cover`, `why`, `data`, `method` y el resto de campos. La página de caso de estudio se crea sola.
