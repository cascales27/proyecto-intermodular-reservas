// Seleccionamos el botón y el menú de navegación
const botonMenu = document.querySelector(".menu-toggle");
const menuNavegacion = document.querySelector(".navegacion");

// Comprobamos que existen los dos elementos antes de activar el menú
if (botonMenu && menuNavegacion) {

    // Indicamos que JavaScript está disponible
    document.documentElement.classList.add("js-activa");

    // Cerramos el menú y restablecemos sus atributos accesibles
    function cerrarMenu() {
        menuNavegacion.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú de navegación");
    }

    // Abrir y cerrar el menú al pulsar el botón
    botonMenu.addEventListener("click", function () {
        const menuAbierto = botonMenu.getAttribute("aria-expanded") === "true";

        if (menuAbierto) {
            cerrarMenu();
        } else {
            menuNavegacion.classList.add("activo");
            botonMenu.setAttribute("aria-expanded", "true");
            botonMenu.setAttribute("aria-label", "Cerrar menú de navegación");
        }
    });

    // Cerrar el menú al seleccionar un enlace
    const enlacesMenu = menuNavegacion.querySelectorAll("a");

    enlacesMenu.forEach(function (enlace) {
        enlace.addEventListener("click", cerrarMenu);
    });

    // Cerrar el menú con la tecla Escape
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" &&
            botonMenu.getAttribute("aria-expanded") === "true") {
            cerrarMenu();
            botonMenu.focus();
        }
    });

    // Restablecer el menú al cambiar a pantalla grande
    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            cerrarMenu();
        }
    });
}