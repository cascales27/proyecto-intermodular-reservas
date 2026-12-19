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



\## 3. Reflexión personal



La inteligencia artificial se está utilizando como apoyo, pero las decisiones finales corresponden al alumno. Se contrastan las propuestas, se revisa su adecuación al enunciado y se evita incorporar cambios que no se comprendan o que puedan perjudicar el proyecto.



Durante el desarrollo se han revisado y probado las soluciones propuestas, especialmente en la adaptación responsive y el funcionamiento del menú de navegación.



Este registro se ampliará durante las siguientes fases, incluyendo las intervenciones relacionadas con la revisión de accesibilidad, la validación técnica, las pruebas de funcionamiento y la preparación de las evidencias finales del proyecto.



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

Se incorporarán nuevas evidencias y referencias a los commits a medida que avance el proyecto.

