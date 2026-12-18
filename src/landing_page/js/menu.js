// Seleccionamos el botón y el menú de navegación
const botonMenu = document.querySelector(".menu-toggle");
const menuNavegacion = document.querySelector(".navegacion");

// Abrir y cerrar el menú al pulsar el botón
botonMenu.addEventListener("click", function () {
    const menuAbierto = botonMenu.getAttribute("aria-expanded") === "true";

    botonMenu.setAttribute("aria-expanded", !menuAbierto);

    botonMenu.setAttribute(
        "aria-label",
        menuAbierto ? "Abrir menú de navegación" : "Cerrar menú de navegación"
    );

    menuNavegacion.classList.toggle("activo");
});

// Cerrar el menú al seleccionar un enlace
const enlacesMenu = menuNavegacion.querySelectorAll("a");

enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        menuNavegacion.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú de navegación");
    });
});

// Restablecer el menú al cambiar a pantalla grande
window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
        menuNavegacion.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú de navegación");
    }
});