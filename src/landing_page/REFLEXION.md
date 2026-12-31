# Reflexión sobre el uso de inteligencia artificial



**Proyecto:** Atrio Sistemas – Landing Page UP06


**Camino:** B – Desarrollo asistido por IA

**Fecha de inicio:** 14 de diciembre de 2026



## 1. Objetivo del uso de IA



Se han utilizado herramientas de inteligencia artificial como apoyo durante la planificación, análisis y desarrollo de la landing page de Atrio Sistemas.



El objetivo no es delegar íntegramente el trabajo, sino utilizarlas como herramientas de consulta, contraste de ideas, detección de errores y mejora de la solución.



El alumno participa en las decisiones, revisa las propuestas, comprende los cambios y valida el resultado antes de incorporarlo al proyecto.



## 2. Registro de intervenciones



### Intervención 1. Análisis inicial del proyecto



- **Herramienta:** ChatGPT.

- **Objetivo:** revisar la estructura del repositorio existente antes de comenzar la landing page.

- **Contexto:** el proyecto ya contenía documentación y diagramas del sistema de reservas.

- **Decisión:** se mantuvo el repositorio existente y se decidió trabajar exclusivamente dentro de `src/landing_page/`.

- **Justificación:** evitar duplicidades y proteger el trabajo realizado anteriormente.



### Intervención 2. Búsqueda y elección del nombre corporativo



- **Herramienta:** ChatGPT.

- **Objetivo:** encontrar un nombre para la empresa tecnológica ficticia.

- **Contexto:** se buscaba una identidad que representara una empresa especializada en soluciones digitales para espacios y reservas.

- **Propuesta inicial:** Nexora.

- **Decisión:** se mantuvo la búsqueda de alternativas antes de cerrar la identidad.

- **Justificación:** se quiso contrastar si el nombre transmitía adecuadamente la especialización y personalidad de la empresa.



### Intervención 3. Contraste de identidad con otra IA



- **Herramienta:** Gemini Pro.

- **Objetivo:** evaluar la propuesta inicial y aportar alternativas.

- **Contexto:** se solicitó una revisión independiente del nombre Nexora.

- **Propuestas alternativas:** Atrio Sistemas y Cota Digital.

- **Decisión:** se eligió Atrio Sistemas.

- **Justificación:** Nexora se consideró demasiado genérico y Atrio Sistemas encajaba mejor con la identidad profesional y especializada que queríamos transmitir.



### Intervención 4. Definición de la dirección visual



- **Herramienta:** ChatGPT.

- **Objetivo:** establecer una línea visual para la web.

- **Contexto:** se buscaba una imagen profesional, clara y propia de un producto SaaS.

- **Decisión:** se propuso una paleta inicial azul profundo, verde técnico y fondos claros.

- **Justificación:** transmite una imagen tecnológica y facilita establecer una jerarquía visual. Los contrastes deberán comprobarse antes de su aplicación definitiva.



### Intervención 5. Selección de referencias profesionales



- **Herramienta:** ChatGPT.

- **Objetivo:** localizar referencias de páginas comerciales relacionadas con la gestión de espacios y reservas.

- **Contexto:** era necesario estudiar diseños profesionales sin copiarlos.

- **Decisión:** se seleccionaron Skedda, Robin y OfficeRnD.

- **Justificación:** ofrecen ejemplos útiles de navegación, presentación de funcionalidades y organización comercial.



### Intervención 6. Revisión de la planificación



- **Herramienta:** Gemini Pro.

- **Objetivo:** revisar la organización documental y los requisitos de Camino B.

- **Contexto:** se necesitaba evitar modificaciones en la documentación histórica del repositorio.

- **Decisión:** crear un README específico en `src/landing_page/`, comenzando con la identificación `Camino: B`.

- **Justificación:** mantener aislada la documentación de la landing page y respetar la estructura existente.



### Intervención 7. Desarrollo de la portada y navegación responsive



- **Herramienta:** ChatGPT.

- **Objetivo:** desarrollar la estructura principal de la landing page y adaptar la navegación a dispositivos móviles.

- **Contexto:** se necesitaba una portada corporativa con presentación del servicio, características principales y llamadas a la acción.

- **Propuesta:** utilizar HTML semántico, CSS y JavaScript para implementar un menú hamburguesa.

- **Decisión:** se incorporó una navegación horizontal para escritorio y un menú desplegable para pantallas pequeñas.

- **Justificación:** mejorar la experiencia de navegación y evitar que los enlaces desaparezcan o se amontonen en dispositivos móviles.

- **Comprobación:** se probaron las vistas de 360 y 1280 píxeles, verificando la apertura, cierre y comportamiento del menú al cambiar el tamaño de pantalla.

- **Commit relacionado:** `91cb2e8`.



### Intervención 8. Configuración y publicación mediante GitHub Pages



- **Herramienta:** ChatGPT.

- **Objetivo:** publicar la landing page en Internet para comprobar su funcionamiento fuera del entorno local.

- **Contexto:** el proyecto se encontraba dentro de `src/landing_page/` y el repositorio ya estaba alojado en GitHub.

- **Propuesta:** utilizar GitHub Pages con un flujo de trabajo de GitHub Actions.

- **Decisión:** seleccionar la publicación mediante GitHub Actions y adaptar el archivo `.github/workflows/static.yml` para utilizar exclusivamente la carpeta `src/landing_page/`.

- **Justificación:** mantener la estructura original del repositorio y evitar publicar documentación y otros archivos ajenos a la landing page.

- **Comprobación:** el flujo de GitHub Actions finalizó correctamente. Se verificó la carga de la web publicada, la navegación entre las cuatro páginas y el envío del formulario al backend de pruebas.

- **Resultado:** publicación accesible mediante HTTPS en `https://cascales27.github.io/proyecto-intermodular-reservas/`.

- **Commits relacionados:** `36cb8f6` (configuración de GitHub Pages) y `2cb6d8e` (documentación de la intervención).


### Intervención 9. Corrección de accesibilidad y semántica HTML en la página de cronología

- **Herramienta:** ChatGPT y Nu HTML Checker (W3C).
- **Objetivo:** corregir un aviso de validación relacionado con una sección sin encabezado.
- **Contexto:** durante la validación de `cronologia.html`, W3C detectó que la sección que agrupaba las fases del proyecto carecía de un encabezado identificativo.
- **Propuesta:** incorporar un encabezado semántico con la clase CSS `.sr-only`, de forma que estuviera disponible para tecnologías de asistencia sin alterar el diseño visual.
- **Decisión:** se aceptó la propuesta y se añadió el encabezado «Fases de nuestro proceso de trabajo», junto con la regla CSS correspondiente.
- **Justificación:** mejorar la estructura semántica y la accesibilidad de la página sin introducir elementos visuales innecesarios.
- **Comprobación:** se publicó el cambio mediante GitHub Actions y se repitió la validación de W3C sobre la página publicada. El resultado fue cero errores y cero avisos.
- **Commit relacionado:** `b304e5d`.

### Intervención 10. Revisión semántica y validación de la página de contacto

- **Herramienta:** ChatGPT y Nu HTML Checker (W3C).
- **Objetivo:** resolver los avisos detectados durante la validación de `contacto.html`.
- **Contexto:** el validador señaló que un contenedor exterior utilizaba un elemento `section` sin encabezado propio y mostró tres mensajes informativos por el uso de barras finales en elementos `input`.
- **Propuesta:** sustituir el contenedor exterior por un elemento `div` y eliminar las barras finales innecesarias de los campos `input`.
- **Decisión:** se aceptaron ambas correcciones después de revisar la estructura HTML.
- **Justificación:** utilizar los elementos semánticos adecuados y mantener un HTML limpio, sin alterar el funcionamiento del formulario.
- **Participación del alumno:** se conservó íntegramente el formulario desarrollado por el alumno, incluidos sus atributos de validación, el destino del envío y los comentarios que identifican el código propio sin IA.
- **Comprobación:** se publicó el cambio mediante GitHub Actions y se repitió la validación W3C. El resultado fue cero errores y cero avisos.
- **Commit relacionado:** `2e93d3a`.

### Intervención 11. Validación y mejora de accesibilidad del CSS

- **Herramienta:** ChatGPT y W3C CSS Validation Service.
- **Objetivo:** comprobar la validez de la hoja de estilos y corregir una propiedad obsoleta.
- **Contexto:** la primera validación confirmó que el CSS era válido, pero detectó un aviso por el uso de la propiedad `clip` en la clase `.sr-only`.
- **Propuesta:** sustituir `clip: rect(0, 0, 0, 0)` por `clip-path: inset(50%)`.
- **Decisión:** se aceptó la modificación tras revisar el cambio y comprobar que se limitaba a esa propiedad.
- **Justificación:** modernizar la técnica de ocultación visual utilizada para mantener disponible el encabezado para tecnologías de asistencia.
- **Comprobación:** se publicó el cambio mediante GitHub Actions y se repitió la validación CSS. El resultado fue cero errores y dos avisos informativos relativos a variables CSS.
- **Commit relacionado:** `0301902`.

### Intervención 12. Incorporación de la identidad visual y el favicon

- **Herramienta:** ChatGPT y recursos gráficos del proyecto.
- **Objetivo:** completar la identidad visual de Atrio Sistemas en las cuatro páginas de la landing page.
- **Contexto:** durante las comprobaciones de la web publicada se detectó que el encabezado todavía utilizaba el nombre de la empresa como texto y que el navegador solicitaba un favicon que no estaba disponible.
- **Propuesta:** incorporar el logotipo corporativo en formato SVG y crear un favicon SVG con los colores de la identidad visual.
- **Decisión:** se incorporó el logotipo blanco en las cuatro páginas, se adaptó su presentación mediante CSS y se añadió el favicon a los documentos HTML.
- **Justificación:** reforzar la coherencia visual de la web, mejorar su identificación en las pestañas del navegador y resolver la solicitud fallida de `/favicon.ico`.
- **Comprobación:** se revisó el resultado en local y, tras publicar los cambios mediante GitHub Actions, se comprobó la identidad visual y la desaparición del error del favicon en la web publicada.
- **Commit relacionado:** `6de19a0`.

### Intervención 13. Auditoría final de rendimiento, accesibilidad y calidad con Lighthouse

- **Herramienta:** Google Lighthouse 13.6.0 integrado en las herramientas de desarrollo del navegador.
- **Objetivo:** evaluar el rendimiento, la accesibilidad, las buenas prácticas y el posicionamiento SEO de las cinco páginas publicadas.
- **Contexto:** una vez completadas las correcciones HTML y CSS, la identidad visual y las mejoras de estabilidad de la navegación, se realizó una auditoría sobre la versión publicada mediante GitHub Pages.
- **Procedimiento:** se ejecutaron auditorías en modo navegación y dispositivo móvil, con emulación Moto G Power y limitación de red Slow 4G. Se analizaron las categorías Performance, Accessibility, Best Practices y SEO.
- **Resultado:** las cinco páginas obtuvieron una puntuación de **99 en Performance y 100 en Accessibility, Best Practices y SEO**.
- **Métricas observadas:** FCP y LCP de 1,8 segundos en la portada y 1,6 segundos en las otras cuatro páginas. TBT de 0 ms en todas ellas. El CLS fue de 0,008 en `index.html`, 0,001 en `proyecto-reservas.html` y `cronologia.html`, y 0 en `contacto.html` y `aviso-legal.html`, según los valores mostrados por Lighthouse.
- **Comprobación:** se auditaron `index.html`, `proyecto-reservas.html`, `cronologia.html`, `contacto.html` y `aviso-legal.html`. Se guardaron los cinco informes HTML y sus correspondientes capturas en `proceso/validacion/`.
- **Resultado final:** las cinco páginas presentan puntuaciones homogéneas y métricas de estabilidad visual muy bajas, con una mejora especialmente significativa en la portada tras corregir el desplazamiento del menú móvil.
- **Datos adicionales de la portada: el informe Lighthouse del 23 de diciembre de 2026 registra 7 peticiones y una transferencia total de 58.071 bytes (aproximadamente 57 KiB). No se conserva una medición inicial equivalente del peso y del número de peticiones, por lo que no es posible establecer una comparación antes/después para esos dos indicadores.

### Intervención 14. Optimización de la estabilidad visual mediante dimensiones de imagen

- **Problema detectado:** Lighthouse identificó imágenes sin dimensiones explícitas. En la portada se registró un CLS de 0,018, asociado al espacio no reservado para el logotipo.
- **Decisión:** declarar las dimensiones intrínsecas del logotipo SVG (`width="204"` y `height="64"`) en las cuatro páginas HTML.
- **Implementación:** se actualizaron `index.html`, `proyecto-reservas.html`, `cronologia.html` y `contacto.html`.
- **Resultado:** se declararon las dimensiones intrínsecas del logotipo para reservar su espacio antes de la carga y reducir el riesgo de desplazamientos del contenido (CLS).
- **Verificación:** las cuatro etiquetas se comprobaron mediante PowerShell y `git diff --check` no detectó errores.


### Intervención 15. Incorporación de la tabla de planificación del proyecto

- **Problema detectado:** la página de cronología mostraba las fases mediante tarjetas visuales, pero no incluía la tabla HTML exigida en el enunciado.
- **Decisión:** conservar las cuatro tarjetas y añadir una tabla semántica con las columnas fase, descripción, fecha de inicio, fecha fin y estado.
- **Implementación:** se incorporaron los elementos `table`, `caption`, `thead`, `tbody`, `th` y `td`, con cuatro filas correspondientes a las fases del proceso.
- **Adaptación responsive:** se creó un contenedor con desplazamiento horizontal para mantener la legibilidad de la tabla en dispositivos móviles.
- **Resultado:** se mantiene el diseño visual original y se incorpora la información estructurada requerida.
- **Archivos modificados:** `cronologia.html` y `css/style.css`.


### Intervención 16. Ampliación de la portada con comparativa y preguntas frecuentes

- **Herramienta:** ChatGPT.
- **Objetivo:** completar la portada con nuevas secciones de contenido profesional, de acuerdo con los requisitos de Camino B.
- **Contexto:** la portada ya incluía la presentación principal, las características del producto y una llamada a la acción, pero necesitaba incorporar al menos tres secciones adicionales de las propuestas en el enunciado, además del hero y los servicios.
- **Propuesta:** añadir una comparativa entre la gestión manual de recursos y la organización mediante Atrio Reservas, junto con un apartado de preguntas frecuentes.
- **Decisión:** se aceptó la propuesta y se incorporaron ambas secciones antes de la llamada a la acción final.
- **Propuesta rechazada:** se descartó incorporar una sección de prueba social sin cifras verificables ni clientes reales, para evitar contenido que pudiera transmitir una credibilidad no demostrada.
- **Criterio de contenido:** se utilizaron las funcionalidades descritas en la página del producto, evitando inventar estadísticas, clientes, integraciones o prestaciones no documentadas.
- **Implementación HTML:** la comparativa se estructuró mediante elementos `section` y `article`. Las cinco preguntas frecuentes utilizan los elementos nativos `details` y `summary`, por lo que su funcionamiento no depende de JavaScript.
- **Implementación CSS:** se reutilizaron las variables de color, tipografía, espaciado y bordes del sistema de diseño. La comparativa utiliza CSS Grid en escritorio y una única columna en dispositivos móviles. Se añadieron estados de foco visibles para las preguntas desplegables.
- **Comprobación:** se verificó visualmente la portada en escritorio y en móvil (360–390 píxeles). Se comprobó la distribución de las tarjetas, la ausencia de desplazamiento horizontal, la apertura y cierre de las cinco preguntas, la posición de la llamada a la acción y el funcionamiento del menú hamburguesa.
- **Resultado:** la portada incorpora las secciones de comparativa y preguntas frecuentes, mantiene su coherencia visual y se adapta correctamente a los dispositivos móviles.
- **Archivos modificados:** `index.html` y `css/style.css`.

### Intervención 17. Incorporación del Aviso Legal y actualización del pie de página

- **Herramienta:** ChatGPT.
- **Objetivo:** completar los elementos comunes de navegación y contenido legal de la web, siguiendo los requisitos del proyecto.
- **Contexto:** las páginas necesitaban incorporar un pie de página común con información corporativa, enlaces a redes sociales y acceso al Aviso Legal. También era necesario disponer de una página específica para este último contenido.
- **Propuesta:** crear `aviso-legal.html` y unificar el pie de página de las cinco páginas de la web.
- **Decisión:** se aceptó la propuesta, manteniendo la identidad visual y la estructura de navegación existentes.
- **Implementación HTML:** se creó `aviso-legal.html` con información sobre el carácter ficticio y académico de Atrio Sistemas, la finalidad demostrativa del sitio, las condiciones de uso, la propiedad intelectual, los enlaces externos y la protección de datos.
- **Actualización del pie de página:** se incorporaron la identidad corporativa, el copyright, los enlaces a Instagram y LinkedIn y el acceso al Aviso Legal en las cinco páginas. Los enlaces externos se configuraron para abrirse en una pestaña nueva mediante `target="_blank"` y `rel="noopener noreferrer"`.
- **Comprobación:** se revisaron visualmente las cinco páginas en escritorio y móvil. Se comprobó el funcionamiento de los enlaces a redes sociales y la navegación hacia el Aviso Legal desde los pies de página.
- **Resultado:** las cinco páginas disponen de un pie de página común y la web incorpora una página específica de Aviso Legal. La nueva página y los cambios quedan preparados para su publicación.
- **Archivos modificados:** `aviso-legal.html`, `index.html`, `proyecto-reservas.html`, `cronologia.html` y `contacto.html`.

### Intervención 18. Corrección del desplazamiento visual del menú móvil

- **Herramienta:** ChatGPT y Google Lighthouse.
- **Objetivo:** evitar el desplazamiento del contenido durante la carga inicial de las páginas en dispositivos móviles.
- **Contexto:** las auditorías detectaron un CLS elevado en la portada, asociado al cambio de disposición de la navegación móvil durante la inicialización de JavaScript.
- **Propuesta:** activar la clase CSS `js-activa` antes de cargar la hoja de estilos, evitando que el navegador muestre inicialmente una disposición distinta a la definitiva del menú.
- **Decisión:** se incorporó un pequeño script en el encabezado de las cinco páginas, antes de la referencia a `style.css`, manteniendo el funcionamiento progresivo de la navegación.
- **Implementación:** se aplicó la solución inicialmente en la portada y posteriormente se extendió a `proyecto-reservas.html`, `cronologia.html`, `contacto.html` y `aviso-legal.html`.
- **Comprobación:** se repitieron las auditorías Lighthouse en las cinco páginas. En la portada, el CLS pasó de 0,221 a 0,008, lo que supone una reducción aproximada del 96,4 %. Las otras cuatro páginas registraron valores entre 0 y 0,001.
- **Resultado:** se redujo considerablemente el desplazamiento visual durante la carga y se mantuvo el comportamiento responsive de la navegación.
- **Commits relacionados:** `74dbfae` y `4390c78`.

### Intervención 19. Corrección y mejora del flujo de despliegue de GitHub Pages

- **Herramienta:** ChatGPT y GitHub Actions.
- **Objetivo:** garantizar un proceso de publicación fiable de la landing page mediante GitHub Pages.
- **Contexto:** durante una ejecución del flujo de trabajo se produjo un fallo en el paso de despliegue, que informó de que no encontraba artefactos disponibles, aunque el paso anterior de subida había finalizado correctamente.
- **Propuesta:** separar la compilación y preparación del artefacto de la fase de despliegue, estableciendo una dependencia explícita entre ambos trabajos.
- **Decisión:** se reorganizó `.github/workflows/static.yml` en dos trabajos independientes, `build` y `deploy`, configurando `needs: build` para que el despliegue se ejecute después de completar la preparación del contenido.
- **Justificación:** mejorar la organización y secuencia del flujo CI/CD, evitando que el despliegue se inicie antes de que finalice el trabajo de compilación y subida del artefacto.
- **Comprobación:** tras publicar la modificación, las ejecuciones posteriores de GitHub Actions finalizaron correctamente. Se verificaron los despliegues correspondientes a las ejecuciones #14, #15 y #16.
- **Resultado:** el flujo de publicación quedó operativo y las actualizaciones de la landing page se desplegaron correctamente en GitHub Pages.
- **Commit relacionado:** `39ca3b0`.

### Intervención 20. Incidencia externa en los validadores W3C

- **Herramienta:** Nu HTML Checker (W3C), W3C CSS Validation Service y `html-validate`.
- **Objetivo:** repetir las validaciones HTML y CSS de la landing page antes de finalizar la entrega.
- **Contexto:** los días 23 y 24/12/2026 se intentó acceder nuevamente a los validadores oficiales del W3C. Ambos servicios continuaban suspendidos por una incidencia de seguridad en la infraestructura del organismo.
- **Decisión:** no se interpretó la indisponibilidad de los servicios como un error del proyecto. Se conservaron los resultados de las validaciones anteriores y se realizaron comprobaciones locales alternativas.
- **Evidencias:** se guardaron las capturas de los avisos oficiales de indisponibilidad:
  - `proceso/validacion/w3c-html-validator-no-disponible-2026-12-23.png`.
  - `proceso/validacion/validadorcsssuspendido24_12.png`.
- **Validación alternativa:** se ejecutó `html-validate` versión 7.18.1 sobre las cinco páginas HTML. El proceso finalizó con código de salida 0, sin errores. El resultado se documentó en `proceso/validacion/validacion-html-local-2026-12-23.txt`.
- **Resultado:** quedó documentada la imposibilidad de repetir las validaciones oficiales por causas externas, junto con la comprobación local satisfactoria del HTML.

### Intervención 21. Ampliación de referencias visuales para completar los requisitos del Camino B

- **Herramienta:** ChatGPT.
- **Fecha:** 29 de diciembre de 2026.
- **Objetivo:** comprobar el cumplimiento del requisito de referencias visuales procedentes de galerías de diseño.
- **Contexto:** durante la revisión final se detectó que las referencias iniciales (Skedda, Robin y OfficeRnD) eran webs sectoriales, pero no acreditaban la consulta de las galerías indicadas en la actividad.
- **Actuación:** se consultó Landingfolio y se seleccionaron tres propuestas: Specify, Paperless y Frase.
- **Evidencias:** se guardaron las capturas correspondientes en `proceso/referencias/` y se documentaron sus URL y criterios de interés en `proceso/decisiones-diseno.md`.
- **Decisión:** conservar las referencias sectoriales originales y añadir las tres referencias de Landingfolio como documentación complementaria.
- **Justificación:** completar la evidencia exigida por la actividad sin modificar el diseño ya desarrollado ni atribuir al proceso inicial decisiones tomadas durante la revisión final.

## 3. Reflexión personal



La inteligencia artificial se ha utilizado como herramienta de apoyo durante el desarrollo de la landing page, principalmente para analizar requisitos, proponer soluciones de diseño, mejorar la estructura HTML y CSS, revisar la accesibilidad y detectar posibles problemas.

Las propuestas recibidas no se han incorporado automáticamente. Se han contrastado con el enunciado de la actividad, con las características reales del proyecto y con los resultados obtenidos durante las pruebas. Las decisiones finales sobre qué cambios aceptar, modificar o descartar han correspondido al alumno.

El desarrollo ha requerido revisar y comprobar las páginas en distintos tamaños de pantalla, verificar la navegación, probar los elementos interactivos y realizar validaciones de HTML, CSS y rendimiento. También se han corregido problemas detectados durante el proceso, conservando copias de seguridad cuando ha sido necesario.

La IA ha permitido agilizar determinadas tareas y explorar alternativas, pero ha sido necesario comprender el código, comprobar su funcionamiento y mantener la coherencia del proyecto. Se ha prestado especial atención a no incorporar funcionalidades, datos o prestaciones ficticias que no estuvieran justificadas por el alcance de Atrio Sistemas.

Esta experiencia también me ha permitido comprender que utilizar inteligencia artificial no consiste simplemente en obtener código o aceptar soluciones propuestas. Es necesario saber explicar lo que se necesita, formular preguntas concretas, revisar las respuestas y comprobar que los cambios funcionan. Durante el proyecto he aprendido a prestar más atención a aspectos que inicialmente podían pasar desapercibidos, como la estabilidad visual, la accesibilidad, la semántica HTML y el rendimiento en dispositivos móviles.

Como valoración personal, considero que la IA ha sido una ayuda importante para avanzar y resolver dificultades, especialmente cuando no tenía claro cómo abordar un problema. Sin embargo, también he comprobado que puede proponer soluciones que no encajan con el proyecto o que necesitan correcciones. Por ello, me quedo con la idea de utilizarla como una herramienta de apoyo al aprendizaje y al desarrollo, manteniendo siempre el criterio propio, la revisión y la responsabilidad sobre el trabajo entregado.


## 4. Evidencias y trazabilidad

Los cambios se relacionan con los commits correspondientes del repositorio Git, permitiendo seguir la evolución del proyecto y consultar las modificaciones realizadas.

- **Commit [`6a31806`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/6a31806):** documentación inicial de la identidad, referencias y proceso.
- **Commit [`91cb2e8`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/91cb2e8):** desarrollo de la portada responsive y menú hamburguesa.
- **Commit [`842d0cb`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/842d0cb):** recuperación y actualización de la reflexión sobre el uso de IA.
- **Commit [`cd0f81c`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/cd0f81c):** desarrollo de las páginas de producto, proceso y contacto.
- **Commit [`b298ef7`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/b298ef7):** consolidación de estilos responsive y organización del CSS.
- **Commit [`36cb8f6`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/36cb8f6):** configuración del despliegue mediante GitHub Pages.
- **Commit [`2cb6d8e`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/2cb6d8e):** documentación de la intervención de publicación.
- **Commit [`5b67184`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/5b67184):** actualización de la trazabilidad de GitHub Pages.
- **Commit [`b304e5d`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/b304e5d):** mejora de accesibilidad y validación semántica de la página de cronología.
- **Commit [`2e93d3a`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/2e93d3a):** corrección semántica y validación HTML de la página de contacto.
- **Commit [`0301902`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/0301902):** modernización de la ocultación visual accesible y validación CSS mediante W3C.
- **Commit [`c2f4594`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/c2f4594):** documentación de las validaciones HTML y CSS.
- **Commit [`6de19a0`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/6de19a0):** incorporación del logotipo corporativo, favicon y adaptación visual de las cuatro páginas.
- **Commit [`f1fa033`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/f1fa033):** documentación de la identidad visual y auditoría de rendimiento mediante Lighthouse.
- **Commit [`ab48fa3`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/ab48fa3):** incorporación de dimensiones al logotipo para reservar su espacio y reducir el riesgo de desplazamientos del contenido.
- **Commit [`f6c0763`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/f6c0763):** incorporación del contenido corporativo y del Aviso Legal.
- **Commit [`d7116be`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/d7116be):** revisión de contenido y estilos de la landing page.
- **Commit [`74dbfae`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/74dbfae):** primera corrección del desplazamiento del menú móvil durante la carga.
- **Commit [`39ca3b0`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/39ca3b0):** separación de los trabajos de compilación y despliegue en GitHub Actions.
- **Commit [`4390c78`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/4390c78):** extensión de la corrección del CLS del menú móvil a las cinco páginas y primeras evidencias posteriores al cambio.
- **Commit [`c507cbe`](https://github.com/cascales27/proyecto-intermodular-reservas/commit/c507cbe):** incorporación de los informes y capturas de las auditorías Lighthouse de las cuatro páginas restantes.
- **Commit [76a4c8f](https://github.com/cascales27/proyecto-intermodular-reservas/commit/76a4c8f):** actualización de la reflexión y documentación de las evidencias de validación HTML local y de la indisponibilidad del validador W3C.
- **Commit [225fca1](https://github.com/cascales27/proyecto-intermodular-reservas/commit/225fca1):** actualización del README específico de la landing page y documentación del estado final del proyecto.
- **Commit [291b8fc](https://github.com/cascales27/proyecto-intermodular-reservas/commit/291b8fc):** ajuste de los estados visuales de validación del formulario de contacto.
- **Commit [ed6e606](https://github.com/cascales27/proyecto-intermodular-reservas/commit/ed6e606):** incorporación de tres referencias de Landingfolio (Specify, Paperless y Frase) y documentación de sus criterios de selección y evidencias.

La trazabilidad recoge las principales modificaciones del proyecto hasta el commit ed6e606. El documento se actualizó posteriormente mediante el commit c2d79c4, que no se incluye en la relación para evitar que la propia actualización de la trazabilidad genere una referencia recursiva. Los cambios se han documentado mediante intervenciones y referencias a commits, manteniendo la relación entre las decisiones tomadas, su implementación y las comprobaciones realizadas.