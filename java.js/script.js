let menuBtn = document.querySelector('#Menu-btn');
let botonesNav = document.querySelector('#Botones-nav');

menuBtn.onclick = (e) => {
    e.preventDefault();
    botonesNav.classList.toggle('active');
};