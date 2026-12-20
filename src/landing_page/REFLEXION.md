\# Reflexión sobre el uso de inteligencia artificial



\*\*Proyecto:\*\* Atrio Sistemas – Landing Page UP06  

\*\*Camino:\*\* B – Desarrollo asistido por IA  

\*\*Fecha de inicio:\*\* 14 de diciembre de 2026



\## 1. Objetivo del uso de IA



Se han utilizado herramientas de inteligencia artificial como apoyo durante la planificación, análisis y desarrollo de la landing page de Atrio Sistemas.



El objetivo no es delegar íntegramente el trabajo, sino utilizarlas como herramientas de consulta, contraste de ideas, detección de errores y mejora de la solución.



El alumno participa en las decisiones, revisa las propuestas, comprende los cambios y valida el resultado antes de incorporarlo al proyecto.



\## 2. Registro de intervenciones



\### Intervención 1. Análisis inicial del proyecto



\- \*\*Herramienta:\*\* ChatGPT.

\- \*\*Objetivo:\*\* revisar la estructura del repositorio existente antes de comenzar la landing page.

\- \*\*Contexto:\*\* el proyecto ya contenía documentación y diagramas del sistema de reservas.

\- \*\*Decisión:\*\* se mantuvo el repositorio existente y se decidió trabajar exclusivamente dentro de `src/landing\_page/`.

\- \*\*Justificación:\*\* evitar duplicidades y proteger el trabajo realizado anteriormente.



\### Intervención 2. Búsqueda y elección del nombre corporativo



\- \*\*Herramienta:\*\* ChatGPT.

\- \*\*Objetivo:\*\* encontrar un nombre para la empresa tecnológica ficticia.

\- \*\*Contexto:\*\* se buscaba una identidad que representara una empresa especializada en soluciones digitales para espacios y reservas.

\- \*\*Propuesta inicial:\*\* Nexora.

\- \*\*Decisión:\*\* se mantuvo la búsqueda de alternativas antes de cerrar la identidad.

\- \*\*Justificación:\*\* se quiso contrastar si el nombre transmitía adecuadamente la especialización y personalidad de la empresa.



\### Intervención 3. Contraste de identidad con otra IA



\- \*\*Herramienta:\*\* Gemini Pro.

\- \*\*Objetivo:\*\* evaluar la propuesta inicial y aportar alternativas.

\- \*\*Contexto:\*\* se solicitó una revisión independiente del nombre Nexora.

\- \*\*Propuestas alternativas:\*\* Atrio Sistemas y Cota Digital.

\- \*\*Decisión:\*\* se eligió Atrio Sistemas.

\- \*\*Justificación:\*\* Nexora se consideró demasiado genérico y Atrio Sistemas encajaba mejor con la identidad profesional y especializada que queríamos transmitir.



\### Intervención 4. Definición de la dirección visual



\- \*\*Herramienta:\*\* ChatGPT.

\- \*\*Objetivo:\*\* establecer una línea visual para la web.

\- \*\*Contexto:\*\* se buscaba una imagen profesional, clara y propia de un producto SaaS.

\- \*\*Decisión:\*\* se propuso una paleta inicial azul profundo, verde técnico y fondos claros.

\- \*\*Justificación:\*\* transmite una imagen tecnológica y facilita establecer una jerarquía visual. Los contrastes deberán comprobarse antes de su aplicación definitiva.



\### Intervención 5. Selección de referencias profesionales



\- \*\*Herramienta:\*\* ChatGPT.

\- \*\*Objetivo:\*\* localizar referencias de páginas comerciales relacionadas con la gestión de espacios y reservas.

\- \*\*Contexto:\*\* era necesario estudiar diseños profesionales sin copiarlos.

\- \*\*Decisión:\*\* se seleccionaron Skedda, Robin y OfficeRnD.

\- \*\*Justificación:\*\* ofrecen ejemplos útiles de navegación, presentación de funcionalidades y organización comercial.



\### Intervención 6. Revisión de la planificación



\- \*\*Herramienta:\*\* Gemini Pro.

\- \*\*Objetivo:\*\* revisar la organización documental y los requisitos de Camino B.

\- \*\*Contexto:\*\* se necesitaba evitar modificaciones en la documentación histórica del repositorio.

\- \*\*Decisión:\*\* crear un README específico en `src/landing\_page/`, comenzando con la identificación `Camino: B`.

\- \*\*Justificación:\*\* mantener aislada la documentación de la landing page y respetar la estructura existente.



\### Intervención 7. Desarrollo de la portada y navegación responsive



\- \*\*Herramienta:\*\* ChatGPT.

\- \*\*Objetivo:\*\* desarrollar la estructura principal de la landing page y adaptar la navegación a dispositivos móviles.

\- \*\*Contexto:\*\* se necesitaba una portada corporativa con presentación del servicio, características principales y llamadas a la acción.

\- \*\*Propuesta:\*\* utilizar HTML semántico, CSS y JavaScript para implementar un menú hamburguesa.

\- \*\*Decisión:\*\* se incorporó una navegación horizontal para escritorio y un menú desplegable para pantallas pequeñas.

\- \*\*Justificación:\*\* mejorar la experiencia de navegación y evitar que los enlaces desaparezcan o se amontonen en dispositivos móviles.

\- \*\*Comprobación:\*\* se probaron las vistas de 360 y 1280 píxeles, verificando la apertura, cierre y comportamiento del menú al cambiar el tamaño de pantalla.

\- \*\*Commit relacionado:\*\* `91cb2e8`.



\### Intervención 8. Configuración y publicación mediante GitHub Pages



\- \*\*Herramienta:\*\* ChatGPT.

\- \*\*Objetivo:\*\* publicar la landing page en Internet para comprobar su funcionamiento fuera del entorno local.

\- \*\*Contexto:\*\* el proyecto se encontraba dentro de `src/landing\_page/` y el repositorio ya estaba alojado en GitHub.

\- \*\*Propuesta:\*\* utilizar GitHub Pages con un flujo de trabajo de GitHub Actions.

\- \*\*Decisión:\*\* seleccionar la publicación mediante GitHub Actions y adaptar el archivo `.github/workflows/static.yml` para utilizar exclusivamente la carpeta `src/landing\_page/`.

\- \*\*Justificación:\*\* mantener la estructura original del repositorio y evitar publicar documentación y otros archivos ajenos a la landing page.

\- \*\*Comprobación:\*\* el flujo de GitHub Actions finalizó correctamente. Se verificó la carga de la web publicada, la navegación entre las cuatro páginas y el envío del formulario al backend de pruebas.

\- \*\*Resultado:\*\* publicación accesible mediante HTTPS en `https://cascales27.github.io/proyecto-intermodular-reservas/`.

\- **Commits relacionados:** `36cb8f6` (configuración de GitHub Pages) y `2cb6d8e` (documentación de la intervención).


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

- **Herramienta:** Google Lighthouse 13.5.0 integrado en las herramientas de desarrollo del navegador.
- **Objetivo:** evaluar el rendimiento, la accesibilidad, las buenas prácticas y el posicionamiento SEO de las cuatro páginas publicadas.
- **Contexto:** una vez completadas las correcciones HTML y CSS y publicada la identidad visual, se realizó una auditoría sobre la versión accesible mediante GitHub Pages.
- **Procedimiento:** se ejecutaron auditorías en modo navegación y dispositivo móvil, con emulación Moto G Power y limitación de red Slow 4G. Se analizaron las categorías Performance, Accessibility, Best Practices y SEO.
- **Resultado:** las cuatro páginas obtuvieron una puntuación de 100 sobre 100 en las cuatro categorías.
- **Métricas observadas:** First Contentful Paint y Largest Contentful Paint entre 0,9 y 1 segundo; Total Blocking Time entre 0 y 10 ms; y Cumulative Layout Shift de 0.
- **Comprobación:** se realizaron las auditorías de `index.html`, `proyecto-reservas.html`, `cronologia.html` y `contacto.html`. Se guardaron las cuatro capturas de resultados en `proceso/validacion/`.
- **Observaciones:** Lighthouse también mostró algunas oportunidades de mejora en los diagnósticos, como declarar dimensiones explícitas en determinadas imágenes y revisar tareas largas del hilo principal. Estas observaciones no impidieron obtener las puntuaciones indicadas.

### Intervención 14. Optimización de la estabilidad visual mediante dimensiones de imagen

- **Problema detectado:** Lighthouse identificó imágenes sin dimensiones explícitas. En la portada se registró un CLS de 0,018, asociado al espacio no reservado para el logotipo.
- **Decisión:** declarar las dimensiones intrínsecas del logotipo SVG (`width="204"` y `height="64"`) en las cuatro páginas HTML.
- **Implementación:** se actualizaron `index.html`, `proyecto-reservas.html`, `cronologia.html` y `contacto.html`.
- **Resultado esperado:** reservar el espacio del logotipo antes de su carga y reducir posibles desplazamientos del contenido (CLS).
- **Verificación:** las cuatro etiquetas se comprobaron mediante PowerShell y `git diff --check` no detectó errores.



\## 3. Reflexión personal



La inteligencia artificial se está utilizando como apoyo, pero las decisiones finales corresponden al alumno. Se contrastan las propuestas, se revisa su adecuación al enunciado y se evita incorporar cambios que no se comprendan o que puedan perjudicar el proyecto.



Durante el desarrollo se han revisado y probado las soluciones propuestas, especialmente en la adaptación responsive y el funcionamiento del menú de navegación.



Este registro recoge las principales intervenciones realizadas durante el desarrollo y la validación de la landing page. Las decisiones se han contrastado con el resultado obtenido y se han documentado mediante evidencias y commits para mantener la trazabilidad del trabajo.


\## 4. Evidencias y trazabilidad



Los cambios se relacionan con los commits correspondientes del repositorio GitHub, permitiendo seguir la evolución del proyecto.

- **Commit `6a31806`:** documentación inicial de la identidad, referencias y proceso.
- **Commit `91cb2e8`:** desarrollo de la portada responsive y menú hamburguesa.
- **Commit `842d0cb`:** recuperación y actualización de la reflexión sobre el uso de IA.
- **Commit `cd0f81c`:** desarrollo de las páginas de producto, proceso y contacto.
- **Commit `b298ef7`:** consolidación de estilos responsive y organización del CSS.
- **Commit `36cb8f6`:** configuración del despliegue mediante GitHub Pages.
- **Commit `2cb6d8e`:** documentación de la intervención de publicación.
- **Commit `5b67184`:** actualización de la trazabilidad de GitHub Pages.
- **Commit `b304e5d`:** mejora de accesibilidad y validación semántica de la página de cronología.
- **Commit `2e93d3a`:** corrección semántica y validación HTML de la página de contacto.
- **Commit `0301902`:** modernización de la ocultación visual accesible y validación CSS mediante W3C.
- **Commit `6de19a0`:** incorporación del logotipo corporativo, favicon y adaptación visual de las cuatro páginas.

Se incorporarán nuevas evidencias y referencias a los commits a medida que avance el proyecto.

