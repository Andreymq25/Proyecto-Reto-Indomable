let menuBtn = document.querySelector('#Menu-btn');
let botonesNav = document.querySelector('#Botones-nav');

menuBtn.onclick = (e) => {
    e.preventDefault();
    botonesNav.classList.toggle('active');
};


const bloques = [document.getElementById("carrusel-1"),
document.getElementById("carrusel-2"),
document.getElementById("carrusel-3")
];

let indice = 0;

function actualizarCarrusel() {
bloques.forEach((bloque) => {
    bloque.classList.remove("activo");
});

bloques[indice].classList.add("activo");
}

document.querySelectorAll(".derecha").forEach((flecha) => {
flecha.addEventListener("click", () => {
    indice = (indice + 1) % bloques.length;
    actualizarCarrusel();
});
});

document.querySelectorAll(".izquierda").forEach((flecha) => {
flecha.addEventListener("click", () => {
    indice = (indice - 1 + bloques.length) % bloques.length;
    actualizarCarrusel();
});
});


const botonesDias = document.querySelectorAll("#dia-1-3 .dia-btn");
const panelesDias = document.querySelectorAll("#contenido-dias .panel-dia");
const panelesImagenes = document.querySelectorAll("#contenido-dias .panel-imagen");

botonesDias.forEach((boton) => {
boton.addEventListener("click", () => {
    const numeroDia = boton.getAttribute("data-dia");

    botonesDias.forEach((b) => b.classList.remove("activo"));
    panelesDias.forEach((p) => p.classList.remove("activo"));
    panelesImagenes.forEach((img) => img.classList.remove("activo"));

    boton.classList.add("activo");
    document.getElementById("dia-" + numeroDia).classList.add("activo");
    document.getElementById("imagen-" + numeroDia).classList.add("activo");
});
});