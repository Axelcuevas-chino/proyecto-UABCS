
// MENÚ PARA CELULARES

const botonMenu = document.getElementById("menu-toggle");
const menu = document.querySelector("nav");

if (botonMenu && menu) {

    botonMenu.addEventListener("click", () => {

        const abierto = menu.classList.toggle("menu-abierto");

        botonMenu.setAttribute("aria-expanded", abierto);

        botonMenu.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

        botonMenu.textContent = abierto ? "✕" : "☰";
    });

}

// BOTÓN PARA REGRESAR ARRIBA

const botonArriba = document.getElementById("btn-arriba");

if (botonArriba) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            botonArriba.classList.add("visible");
        } else {
            botonArriba.classList.remove("visible");
        }

    });

    botonArriba.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
