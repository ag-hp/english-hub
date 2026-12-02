# English Hub

Web interactiva para practicar inglés. Reúne el centro de inglés con flashcards de verbos irregulares y la ficha de diálogos en presente, creados originalmente en Gemini Canvas. Incluye ejercicios de los 12 tiempos verbales habituales, práctica de Reading, Writing y Listening, un buscador de Vocabulary y herramientas de pronunciación en Speaking.

**[Abrir English Hub](https://ag-hp.github.io/english-hub/)**

## Qué puedes practicar

| Sección | Contenido |
| --- | --- |
| Verbos irregulares | Flashcards para practicar la forma base (V1), el pasado simple (V2) y el participio (V3), con una tabla de consulta de tres columnas y una guía de uso. |
| Present | 30 diálogos de Present Simple, Present Continuous, Present Perfect y Present Perfect Continuous. |
| Past | 30 diálogos de Past Simple, Past Continuous, Past Perfect y Past Perfect Continuous. |
| Future | 20 diálogos de Future Simple, Future Continuous, Future Perfect y Future Perfect Continuous. |
| Writing | 40 temas de A2 a C2 con enunciado, editor, límite de palabras y corrección orientativa. |
| Reading | 10 textos originales de A2 a C2 con preguntas de opción múltiple, huecos y respuestas escritas. |
| Vocabulary | 620 palabras y expresiones en 18 categorías, con traducción al español y filtros combinables. |
| Listening | 10 audios de A2 a C2 con entrevistas, anuncios, reportajes y otros formatos, más ejercicios de comprensión. |
| Speaking | Búsqueda de palabras y frases cortas con AFI y grabaciones humanas de Wiktionary cuando están disponibles. |

Puedes elegir cualquier tanda de 10 diálogos. Cada ficha tiene autocorrección opcional, pistas, soluciones y marcador. En Present y Past, la tercera tanda se dedica al Perfect Continuous. Cada bloque tiene un botón **Ver explicación** que abre una guía separada con los usos, las estructuras y ejemplos de afirmativa, negativa y pregunta.

## Cómo usarla

Entra como invitado o utiliza un perfil local. En **Grammar**, el bloque **Explicaciones** abre las guías de los tiempos y la tabla de verbos irregulares. En **Ejercicios de gramática** puedes practicar Present, Past y Future o abrir las flashcards de verbos irregulares. Los perfiles y el progreso de los verbos se guardan en el navegador. Las respuestas de los diálogos se reinician al recargar la ficha. En **Speaking** aparecen primero las grabaciones de [Wiktionary](https://en.wiktionary.org/) y Wikimedia Commons, con un enlace a la ficha de cada pista. Si una frase no tiene una grabación propia, se buscan sus palabras por separado. La opción **Voz generada** utiliza una voz mejorada del dispositivo o Kokoro, con acento estadounidense o británico a velocidad normal o lenta. La primera reproducción con Kokoro puede tardar mientras se descarga el modelo. Si el diccionario no tiene transcripción, eSpeak NG puede generar un AFI aproximado.

## Writing

Elige el nivel, el tipo de texto y el tema. Escribe dentro del límite indicado y pulsa **Terminado** para ver una nota orientativa del 1 al 10, un desglose de la revisión y sugerencias. La corrección se ejecuta en el navegador y mantiene los borradores en la pestaña.

Los temas son originales. Las tareas se inspiran en [A2 Key](https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/), [B1 Preliminary](https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/?skill=writing), [B2 First](https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/), [C1 Advanced](https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/format/), [C2 Proficiency](https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/format/) y la [guía de Cambridge English para evaluar Writing](https://www.cambridgeenglish.org/images/600975-teacher-guide-for-writing-b2-first-for-schools.pdf). Las descripciones son práctica complementaria. En A2 y B1, los máximos son límites de esta práctica. En C1 las dos partes usan entre 220 y 260 palabras. En C2, los ensayos de síntesis tienen dos textos de apoyo y un límite de 240 a 280 palabras. Los temas de la segunda parte usan entre 280 y 320 palabras.

## Reading, Vocabulary y Listening

En **Reading** y **Listening**, elige nivel y tema. Pulsa **Terminado** para ver la nota orientativa del 1 al 10, las soluciones explicadas y las sugerencias para respuestas escritas. Las preguntas abiertas se revisan buscando las ideas clave. Listening usa diez conversaciones, entrevistas y testimonios humanos de [ELLLO](https://elllo.org/), reproducidos desde la fuente original. Algunas prácticas también tienen vídeo. Al finalizar aparece un resumen y un enlace a la transcripción del proveedor. Los niveles corresponden a la dificultad de las preguntas de English Hub.

En **Vocabulary**, busca en inglés o español, combina los filtros de categoría y tipo de palabra y ordena alfabéticamente en cualquiera de los dos idiomas. Cada entrada tiene su traducción debajo.

## Ejecutar en local

La web usa HTML, JavaScript y Tailwind CSS mediante CDN. Desde la raíz del repositorio, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000). GitHub Pages publica la raíz de la rama `main`.

## Acceso con Google

La web publicada permite iniciar sesión con Google mediante Firebase Authentication. También se puede entrar como invitado o usar un perfil local.

### Configurar otro despliegue

1. Registra una aplicación web para English Hub en Firebase y habilita **Google** en **Authentication → Sign-in method**.
2. Añade `ag-hp.github.io` a **Authentication → Settings → Authorized domains**. Autoriza `localhost` si también vas a probar en local.
3. Copia la configuración pública de la aplicación web en `google-auth-config.js`. Para este proyecto solo necesitas configurar Firebase Authentication. El progreso del perfil se guarda en el navegador.

[Guía de Firebase Authentication para Google](https://firebase.google.com/docs/auth/web/google-signin)
