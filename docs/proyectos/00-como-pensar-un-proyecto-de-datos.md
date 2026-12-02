# Cómo pensar un proyecto de datos

Esta guía es el marco común de todos los proyectos del portafolio (E-00 a E-04). La idea central: **un proyecto pequeño y terminado vale más que uno grande y planeado.**

## 1. Empieza por una pregunta, no por un dataset
- Escribe la pregunta en una frase que entienda alguien que no programa: *"¿En qué horas se concentran los viajes en Bogotá?"*, no *"EDA de movilidad"*.
- Añade **para quién** es la respuesta y **qué decisión** cambiaría. Si no cambia ninguna decisión, la pregunta es débil.
- Define cómo sabrás que respondiste: una tabla, un gráfico o una métrica concreta.

## 2. Datos: fuente, licencia y diccionario
- Anota en el README la URL, la fecha de descarga, la licencia y la cita.
- Guarda el diccionario de datos (qué significa cada columna).
- Los datos crudos van en `data/raw/`, que está en `.gitignore`. El README explica cómo bajarlos.
- Antes de analizar: valores faltantes, duplicados, tipos de dato, rangos imposibles y, si hay clases, su balance.

## 3. Exploración (EDA)
- Mira cada variable sola (distribución) y luego en pares (relaciones).
- Desconfía de los promedios: mira también medianas, percentiles y dispersión.
- Cada gráfico responde una pregunta. Si no puedes escribir su título como una frase con hallazgo, sobra.

## 4. Método y métricas
- Antes de un modelo, una **línea base** simple (una regla, un umbral, la media). El modelo tiene que ganarle.
- Elige la métrica según el costo del error. Con clases desbalanceadas, la exactitud global engaña: usa precisión, recall o F1 por clase.
- Separa entrenamiento y prueba **antes** de mirar los resultados.

## 5. Comunicación
- **Una nota escrita para no técnicos** (unas 600 palabras): qué pregunté, qué encontré, por qué importa y qué no sé todavía.
- Los límites también son hallazgos: decir qué no se puede concluir demuestra criterio.

## 6. El README del repo (lo primero que abre un reclutador)
1. La pregunta, en una frase.
2. El hallazgo principal, con un gráfico.
3. Datos: fuente, licencia y tamaño.
4. Método, en 4 a 6 pasos.
5. Limitaciones.
6. Cómo reproducirlo (`requirements.txt` o `environment.yml`, y los comandos).

## Qué mira un reclutador en 30 segundos
- Que el proyecto **esté terminado** y se entienda sin abrir el código.
- Un gráfico claro y un hallazgo concreto.
- Código limpio: notebook que corre de principio a fin, sin celdas rotas ni rutas de tu PC.
- Honestidad: mejor *"el modelo falla en X"* que una métrica perfecta sospechosa.

## Estructura de repo sugerida
```
nombre-del-proyecto/
├─ README.md
├─ data/
│  ├─ raw/          # en .gitignore
│  └─ processed/    # en .gitignore si pesa
├─ notebooks/
│  └─ 01-exploracion.ipynb
├─ sql/             # consultas, si aplica
├─ src/             # funciones reutilizables
├─ reports/
│  ├─ figures/
│  └─ nota-para-no-tecnicos.md
└─ requirements.txt
```

## Definición de "terminado" (igual para todos)
- [ ] Repo público con el README de arriba.
- [ ] Notebook que corre de principio a fin.
- [ ] Al menos 1 gráfico **real** que reemplaza el boceto del sitio.
- [ ] Nota para no técnicos.
- [ ] Ficha actualizada en `src/content/projects/{es,en}/` (ver `docs/como-editar-contenido.md`).
- [ ] Repo fijado en el perfil de GitHub.
