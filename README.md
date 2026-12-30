# Computación en la nube para sistemas inteligentes

Cuadernos de práctica y laboratorios del curso **Computación en la nube para sistemas inteligentes** de la Especialización en Inteligencia Artificial de la CUN.

**Docente:** Héctor Jaime Estrada Toledo

**Página del curso:** [ing-estrada.github.io/Computacion_en_la_Nube](https://ing-estrada.github.io/Computacion_en_la_Nube/)

El curso empieza con las bases de Python y termina con un modelo publicado como aplicación web. No se necesita experiencia previa en programación.

## Contenido

| Sesión | Cuaderno | Qué se practica | Requisitos | Abrir |
|---|---|---|---|---|
| 0 | [Fundamentos de Python](Sesion_0_Fundamentos_de_Python/S0_Fundamentos_de_Python.ipynb) | Aprenda a tomar decisiones, repetir tareas y organizar datos con código. | Se ejecuta en la página del curso o en Colab. | [Página](https://ing-estrada.github.io/Computacion_en_la_Nube/cuaderno.html?c=s0) · [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_0_Fundamentos_de_Python/S0_Fundamentos_de_Python.ipynb) |
| 1 | [¿Qué es la nube?](Sesion_1_Que_es_la_nube/S1_Que_es_la_nube.ipynb) | Mida la máquina que le presta Google, consulte un servicio real y compruebe la elasticidad. | Necesita Google Colab. | [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_1_Que_es_la_nube/S1_Que_es_la_nube.ipynb) |
| 2 | [Recursos en la nube](Sesion_2_Recursos_en_la_nube/S2_Recursos_y_primera_API.ipynb) | Compare CPU y GPU, calcule costos y convierta un modelo en una API protegida. | Necesita Google Colab. GPU recomendada. | [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_2_Recursos_en_la_nube/S2_Recursos_y_primera_API.ipynb) |
| 3 | [IA para big data](Sesion_3_IA_para_big_data/S3_Big_data_con_Spark.ipynb) | Procese un millón de ventas con Spark, resuma con SQL y entrene un modelo. | El laboratorio no requiere programar. El cuaderno necesita Google Colab. | [Laboratorio](https://ing-estrada.github.io/Computacion_en_la_Nube/laboratorios/S3_IA_para_big_data.html) · [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_3_IA_para_big_data/S3_Big_data_con_Spark.ipynb) |
| 4 | [IA para analítica](Sesion_4_IA_para_analitica/S4_Analitica_predictiva.ipynb) | Prediga qué clientes se van a retirar, explique por qué y decida a quién llamar. | El laboratorio no requiere programar. El cuaderno se ejecuta en la página del curso o en Colab. | [Página](https://ing-estrada.github.io/Computacion_en_la_Nube/cuaderno.html?c=s4) · [Laboratorio](https://ing-estrada.github.io/Computacion_en_la_Nube/laboratorios/S4_IA_para_analitica.html) · [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_4_IA_para_analitica/S4_Analitica_predictiva.ipynb) |
| 5 | [Lenguaje natural en la nube](Sesion_5_PLN_en_la_nube/S5_PLN_con_transformers.ipynb) | Lea opiniones de clientes con modelos ya entrenados: sentimiento, entidades y temas. | Necesita Google Colab. | [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_5_PLN_en_la_nube/S5_PLN_con_transformers.ipynb) |
| 6 | [IA generativa y LLM](Sesion_6_IA_generativa_y_LLM/S6_LLM_y_RAG.ipynb) | Construya un asistente que responde con sus propios documentos (RAG). | Necesita Google Colab. GPU recomendada. | [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_6_IA_generativa_y_LLM/S6_LLM_y_RAG.ipynb) |
| 7 | [IA para imágenes](Sesion_7_IA_para_imagenes/S7_Vision_en_la_nube.ipynb) | Clasifique fotos y detecte objetos con modelos de visión. | Necesita Google Colab. GPU recomendada. | [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_7_IA_para_imagenes/S7_Vision_en_la_nube.ipynb) |
| 8 | [De prototipo a producción](Sesion_8_De_prototipo_a_produccion/S8_Despliegue_con_Gradio.ipynb) | Publique un modelo como aplicación web, registre su uso y prepare el contenedor. | Necesita Google Colab. El último paso pide una cuenta gratuita de Hugging Face. | [Colab](https://colab.research.google.com/github/Ing-Estrada/Computacion_en_la_Nube/blob/main/Sesion_8_De_prototipo_a_produccion/S8_Despliegue_con_Gradio.ipynb) |

Se recomienda seguir las sesiones en orden. La sesión 0 es para quien nunca ha programado.

## Cómo usar los cuadernos en Colab

1. Haga clic en **Colab** en la fila de la sesión. Necesita una cuenta de Google.
2. Guarde su propia copia: **Archivo → Guardar una copia en Drive**.
3. Si la tabla recomienda GPU, actívela: **Entorno de ejecución → Cambiar tipo de entorno → GPU (T4)**.
4. Ejecute las celdas en orden con **Shift + Enter**.

> **Claves.** Nunca escriba una clave en el código. Guárdela en el panel **Secretos** de Colab. La sesión 2 usa `API_KEY_DEMO` y el último paso de la sesión 8 usa `HF_TOKEN`.

> **Pasos opcionales con costo.** El paso 8 de las sesiones 5 y 7 usa servicios de Google Cloud y pide un proyecto con facturación activa. El resto de cada cuaderno funciona sin él.

## Estructura del repositorio

```text
Computacion_en_la_Nube/
├── Sesion_0_Fundamentos_de_Python/
│   └── S0_Fundamentos_de_Python.ipynb
├── Sesion_1_Que_es_la_nube/
│   └── S1_Que_es_la_nube.ipynb
├── Sesion_2_Recursos_en_la_nube/
│   └── S2_Recursos_y_primera_API.ipynb
├── Sesion_3_IA_para_big_data/
│   └── S3_Big_data_con_Spark.ipynb
├── Sesion_4_IA_para_analitica/
│   └── S4_Analitica_predictiva.ipynb
├── Sesion_5_PLN_en_la_nube/
│   └── S5_PLN_con_transformers.ipynb
├── Sesion_6_IA_generativa_y_LLM/
│   └── S6_LLM_y_RAG.ipynb
├── Sesion_7_IA_para_imagenes/
│   └── S7_Vision_en_la_nube.ipynb
├── Sesion_8_De_prototipo_a_produccion/
│   └── S8_Despliegue_con_Gradio.ipynb
├── docs/                 (página del curso y laboratorios)
├── herramientas/         (versión de la página)
├── .gitignore
└── README.md
```

## Página del curso

La carpeta `docs/` contiene el sitio que publica GitHub Pages. Los cuadernos de las sesiones 0 y 4 se ejecutan en el navegador con [Pyodide](https://pyodide.org/). El código y el avance de cada estudiante se guardan solo en su navegador. La página lee los cuadernos de la rama `main`, así que muestra los cambios poco después de subirlos.

Después de cambiar algo en `docs/`, ejecute `python herramientas/versionar.py` antes de subirlo. Así los navegadores cargan la versión nueva en lugar de la que tenían guardada.

Si cambia el nombre o la carpeta de un cuaderno, actualice también los enlaces en `docs/index.html` y `docs/js/cuaderno.js`.

Para probar el sitio en un computador: `python -m http.server --directory docs` y abra `http://localhost:8000`.
