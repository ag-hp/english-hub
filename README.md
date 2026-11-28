# English Hub

Web interactiva para practicar gramática inglesa. Reúne el centro de inglés con flashcards de verbos irregulares y la ficha de diálogos en presente, creados originalmente en Gemini Canvas. La sección **Ejercicios de gramática** cubre los 12 tiempos verbales habituales del inglés con diálogos en Present, Past y Future. La sección **Speaking** permite consultar y escuchar la pronunciación en inglés.

**[Abrir English Hub](https://ag-hp.github.io/english-hub/)**

## Qué puedes practicar

| Sección | Contenido |
| --- | --- |
| Verbos irregulares | Flashcards para practicar la forma base (V1), el pasado simple (V2) y el participio (V3), con una tabla de consulta de tres columnas y una guía de uso. |
| Present | 30 diálogos de Present Simple, Present Continuous, Present Perfect y Present Perfect Continuous. |
| Past | 30 diálogos de Past Simple, Past Continuous, Past Perfect y Past Perfect Continuous. |
| Future | 20 diálogos de Future Simple, Future Continuous, Future Perfect y Future Perfect Continuous. |
| Speaking | Búsqueda de palabras y frases cortas con transcripción AFI y grabaciones del diccionario cuando están disponibles. |

Puedes elegir cualquier tanda de 10 diálogos. Cada ficha tiene autocorrección opcional, pistas, soluciones y marcador. En Present y Past, la tercera tanda se dedica al Perfect Continuous. Cada bloque tiene un botón **Ver explicación** que abre una guía separada con los usos, las estructuras y ejemplos de afirmativa, negativa y pregunta. Los apartados de Vocabulary, Writing, Reading y Listening del centro original están previstos para futuras versiones.

## Cómo usarla

Entra como invitado o utiliza un perfil local. En **Grammar**, el bloque **Explicaciones** abre las guías de los tiempos y la tabla de verbos irregulares. En **Ejercicios de gramática** puedes practicar Present, Past y Future o abrir las flashcards de verbos irregulares. Los perfiles y el progreso de los verbos se guardan en el navegador. Las respuestas de los diálogos se reinician al recargar la ficha. En **Speaking**, puedes escuchar grabaciones del diccionario o una voz natural a velocidad normal o lenta, con acento estadounidense o británico. Si el dispositivo carece de una voz de alta calidad, Speaking descarga Kokoro y genera el audio en el navegador. La primera reproducción puede tardar mientras se descarga la voz. Si el diccionario no tiene transcripción, eSpeak NG puede generar un AFI aproximado.

## Ejecutar en local

La web usa HTML, JavaScript y Tailwind CSS mediante CDN. Desde la raíz del repositorio, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000). GitHub Pages publica la raíz de la rama `main`.

## Acceso con Google

La web publicada permite iniciar sesión con Google mediante Firebase Authentication. También se puede entrar como invitado o usar un perfil local.

### Configurar otro despliegue

1. Registra una aplicación web para English Hub en Firebase y habilita **Google** en **Authentication → Sign-in method**.
2. Añade `ag-hp.github.io` a **Authentication → Settings → Authorized domains**. Autoriza `localhost` si también vas a probar en local.
3. Copia la configuración pública de la aplicación web en `google-auth-config.js`. Para este proyecto solo necesitas configurar Firebase Authentication. El progreso del perfil se guarda en el navegador.

[Guía de Firebase Authentication para Google](https://firebase.google.com/docs/auth/web/google-signin)
