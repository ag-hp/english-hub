# English Hub

Web interactiva para practicar gramática inglesa. Reúne el centro de inglés con flashcards de verbos irregulares y la ficha de diálogos en presente, creados originalmente en Gemini Canvas. La sección **Ejercicios de gramática** incorpora también diálogos en pasado. La sección **Speaking** permite consultar y escuchar la pronunciación en inglés.

**[Abrir English Hub](https://ag-hp.github.io/canva-web-ingles/)**

## Qué puedes practicar

| Sección | Contenido |
| --- | --- |
| Verbos irregulares | Flashcards para practicar la forma base (V1), el pasado simple (V2) y el participio (V3), con guía de uso. |
| Present | 20 diálogos de Present Simple, Present Continuous y Present Perfect. |
| Past | 20 diálogos de Past Simple, Past Continuous y Past Perfect. |
| Speaking | Búsqueda de palabras y frases cortas con transcripción AFI y grabaciones del diccionario cuando están disponibles. |

Cada ficha de diálogos tiene dos tandas de 10, con autocorrección opcional, pistas, soluciones y marcador. Los apartados de Vocabulary, Writing, Reading y Listening del centro original están previstos para futuras versiones.

## Cómo usarla

Entra como invitado o utiliza un perfil local. En el panel, selecciona **Grammar** y abre **Verbos irregulares** o elige **Present** o **Past** en **Ejercicios de gramática**. Los perfiles y el progreso de los verbos se guardan en el navegador. Las respuestas de los diálogos se reinician al recargar la ficha. En **Speaking**, puedes escuchar una grabación del diccionario o usar una voz sintetizada a velocidad normal o lenta, con acento estadounidense o británico. Si el diccionario no tiene transcripción, eSpeak NG puede generar un AFI aproximado.

## Ejecutar en local

La web usa HTML, JavaScript y Tailwind CSS mediante CDN. Desde la raíz del repositorio, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000). GitHub Pages publica la raíz de la rama `main`.

## Acceso con Google

La web publicada permite iniciar sesión con Google mediante Firebase Authentication. También se puede entrar como invitado o usar un perfil local.

### Configurar otro despliegue

1. Registra una aplicación web para English Hub en Firebase y habilita **Google** en **Authentication → Sign-in method**.
2. Añade `ag-hp.github.io` a **Authentication → Settings → Authorized domains**. Autoriza `localhost` si también vas a probar en local.
3. Copia la configuración pública de la aplicación web en `google-auth-config.js`. Para este proyecto solo necesitas configurar Firebase Authentication. El progreso del perfil se guarda en el navegador.

[Guía de Firebase Authentication para Google](https://firebase.google.com/docs/auth/web/google-signin)
