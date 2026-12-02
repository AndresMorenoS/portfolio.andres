# E-04 · Ventas de un e-commerce, con SQL

> Reemplaza a la app RAG original: para un perfil de **analista**, un caso SQL de negocio es más valioso. Está en **"Lo que viene"**.

**Pregunta:** ¿Qué clientes vuelven a comprar, cuándo dejan de hacerlo y qué le diría eso a quien decide?
**Stack:** SQL (SQLite o PostgreSQL) · Python/Pandas para gráficos · Power BI o similar para el dashboard.

## Dataset
- **Brazilian E-Commerce Public Dataset by Olist** (Kaggle, búscalo como "olist"): unos 100 mil pedidos en varias tablas relacionales (clientes, pedidos, pagos, reseñas, vendedores, productos). **Verifica la licencia** en la página del dataset antes de usarlo.

## Lo que demuestra
- `JOIN` entre varias tablas, `GROUP BY`, funciones de ventana (`ROW_NUMBER`, `LAG`), CTE.
- **Cohortes de retención:** mes de primera compra frente a meses siguientes (el boceto del sitio muestra este triángulo).
- Métricas de negocio: ticket promedio, recompra, tiempo de entrega frente a calificación de la reseña, ventas por región.

## Hitos
1. Cargar las tablas y dibujar el modelo relacional.
2. 8 a 10 consultas que respondan preguntas de negocio (guardadas en `sql/`, cada una con su pregunta como comentario).
3. Tabla de cohortes y su gráfico.
4. Dashboard con 3 o 4 vistas.
5. Nota para no técnicos: tres recomendaciones concretas.

## Cómo publicarlo en el sitio
Cambiar `status` de `semilla` a `curso` en `src/content/projects/{es,en}/e-04.md` y completar los campos del caso de estudio.
