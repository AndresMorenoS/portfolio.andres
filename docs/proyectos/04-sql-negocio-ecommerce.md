# E-04 · Ventas de un e-commerce, con SQL y un agente de IA

> Está en **"Lo que viene"**. Primero va el análisis SQL de negocio; después, un agente que responde preguntas escribiendo SQL sobre la misma base, **medido** contra respuestas conocidas. Así une las dos cosas que más piden las ofertas de analista hoy: SQL sólido e IA aplicada a datos.

**Pregunta:** ¿Qué clientes vuelven a comprar, cuándo dejan de hacerlo y qué le diría eso a quien decide?
**Stack:** SQL (SQLite) · Python/Pandas · Power BI o similar · API de Claude con tool use · MCP (opcional).

## Dataset
- **Brazilian E-Commerce Public Dataset by Olist** (en Kaggle, búscalo como "olist"): unos 100 mil pedidos repartidos en tablas relacionales (clientes, pedidos, pagos, reseñas, vendedores y productos). **Verifica la licencia** en la página del dataset antes de usarlo.

## Fase 1 · Análisis SQL de negocio
Lo que demuestra:
- `JOIN` entre varias tablas, `GROUP BY`, funciones de ventana (`ROW_NUMBER`, `LAG`) y CTE.
- **Cohortes de retención:** el mes de la primera compra frente a los meses siguientes. El boceto del sitio muestra ese triángulo.
- Métricas de negocio: ticket promedio, recompra, tiempo de entrega frente a la calificación de la reseña, y ventas por región.

Hitos:
1. Cargar las tablas en SQLite y dibujar el modelo relacional.
2. Escribir de 8 a 10 consultas que respondan preguntas de negocio. Guárdalas en `sql/`, cada una con su pregunta como comentario.
3. Armar la tabla de cohortes y su gráfico.
4. Hacer un dashboard con 3 o 4 vistas.
5. Escribir una nota para no técnicos con tres recomendaciones concretas.

## Fase 2 · Agente que responde con SQL
**Idea:** alguien escribe "¿qué estado tuvo más recompra en 2017?". El agente escribe la consulta, la ejecuta, lee el resultado y responde **mostrando la consulta que usó**.

### Cómo se construye
1. **Contexto:** el prompt de sistema lleva el esquema (tablas, columnas y relaciones) y 5 ejemplos de pregunta → SQL correcto, sacados de la Fase 1.
2. **Herramienta `run_sql`:** una función de Python que recibe una consulta y devuelve como máximo 50 filas.
   - Abre la base **en solo lectura**: `sqlite3.connect("file:olist.db?mode=ro", uri=True)`.
   - Rechaza todo lo que no empiece por `SELECT` o `WITH`.
3. **Bucle del agente:** con la API de Claude y *tool use*, el modelo llama a `run_sql`, ve el resultado (o el error) y puede corregir la consulta. Limita el bucle a 5 intentos.
4. **Respuesta:** la respuesta en texto, la consulta final y un aviso si el resultado se truncó.
5. **Opcional, MCP:** expón la misma base como servidor MCP de solo lectura y úsala desde Claude Code. Es un buen extra para el README.

### Cómo se evalúa (esto es lo que más vale)
1. Escribe **25 preguntas** de dificultad variada (fáciles, con `JOIN`, con fechas, con ventanas) y calcula tú mismo la respuesta correcta con SQL. Guárdalas en `eval/preguntas.json`.
2. Haz un script `python eval/run.py` que pase las 25 preguntas por el agente y compare sus respuestas con las tuyas.
3. Reporta:
   - % de respuestas exactas;
   - % que fallan por tipo de error (`JOIN` mal hecho, fechas, agregación, pregunta ambigua);
   - costo aproximado y tiempo por pregunta;
   - **cuándo NO confiar en él**, con ejemplos.
4. Si quieres, compara dos configuraciones (sin ejemplos frente a 5 ejemplos, o dos modelos) y muestra la diferencia.

### Seguridad y buenas prácticas
- La clave de API va en `.env` (que está en `.gitignore`) y **nunca** se sube al repo.
- Base de solo lectura y límite de filas.
- Sin datos personales: Olist ya viene anonimizado.

## Entregables
- Repo con un README que explique la pregunta, cómo correrlo y los resultados.
- `sql/` con las consultas de la Fase 1, el dashboard y la nota para no técnicos.
- `agent/` con el agente y `eval/` con las preguntas, el script y una tabla de resultados.
- Un video corto (1–2 min) mostrando al agente responder y fallar en algo.

## Criterio de terminado
- Alguien clona el repo, pone su clave en `.env`, corre un comando y obtiene la misma tabla de evaluación.
- El README dice con honestidad qué tan bien funciona y dónde falla.

## Cómo publicarlo en el sitio
Cambia `status` de `semilla` a `curso` en `src/content/projects/{es,en}/e-04.md` y completa los campos del caso de estudio. Cuando el proyecto esté terminado y la evaluación sea reproducible, cambia en `src/content/skills.json` el estado de "IA aplicada: LLMs y agentes" de `creciendo` a `arraigado`.
