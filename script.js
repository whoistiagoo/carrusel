// Variables globales
let currentIndex = 0;
let autoPlayInterval;
let isAutoPlaying = true;
const totalSlides = 6;

// Elementos del DOM
const slides = document.getElementById('slides');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const indicadores = document.getElementById('indicadores');
const btnAutoPlay = document.getElementById('btnAutoPlay');
const contador = document.getElementById('contador');

// Crear indicadores (puntos)
function crearIndicadores() {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.dataset.index = i;
        dot.addEventListener('click', () => irASlide(i));
        indicadores.appendChild(dot);
    }
}

// Actualizar indicadores
function actualizarIndicadores() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === currentIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Actualizar contador
function actualizarContador() {
    contador.textContent = `${currentIndex + 1} / ${totalSlides}`;
}

// Mover al slide específico
function irASlide(index) {
    if (index < 0) {
        currentIndex = totalSlides - 1;
    } else if (index >= totalSlides) {
        currentIndex = 0;
    } else {
        currentIndex = index;
    }
    
    const desplazamiento = -currentIndex * 100;
    slides.style.transform = `translateX(${desplazamiento}%)`;
    
    actualizarIndicadores();
    actualizarContador();
}

// Siguiente slide
function siguienteSlide() {
    irASlide(currentIndex + 1);
}

// Anterior slide
function anteriorSlide() {
    irASlide(currentIndex - 1);
}

// Iniciar autoplay
function iniciarAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
    autoPlayInterval = setInterval(siguienteSlide, 3000); // Cambia cada 3 segundos
    isAutoPlaying = true;
    btnAutoPlay.textContent = '⏸ Pausar';
}

// Detener autoplay
function detenerAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
    isAutoPlaying = false;
    btnAutoPlay.textContent = '▶ Iniciar';
}

// Toggle autoplay
function toggleAutoPlay() {
    if (isAutoPlaying) {
        detenerAutoPlay();
    } else {
        iniciarAutoPlay();
    }
}

// Event Listeners
btnPrev.addEventListener('click', () => {
    detenerAutoPlay();
    anteriorSlide();
    if (isAutoPlaying) iniciarAutoPlay();
});

btnNext.addEventListener('click', () => {
    detenerAutoPlay();
    siguienteSlide();
    if (isAutoPlaying) iniciarAutoPlay();
});

btnAutoPlay.addEventListener('click', toggleAutoPlay);

// Teclado: flechas izquierda/derecha
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        detenerAutoPlay();
        anteriorSlide();
        if (isAutoPlaying) iniciarAutoPlay();
    } else if (e.key === 'ArrowRight') {
        detenerAutoPlay();
        siguienteSlide();
        if (isAutoPlaying) iniciarAutoPlay();
    }
});

// Pausar autoplay al pasar mouse sobre el carrusel
const carrusel = document.querySelector('.carrusel');
carrusel.addEventListener('mouseenter', () => {
    if (isAutoPlaying) {
        detenerAutoPlay();
    }
});

carrusel.addEventListener('mouseleave', () => {
    if (!isAutoPlaying && autoPlayInterval === null) {
        iniciarAutoPlay();
    }
});

// Inicializar carrusel
function init() {
    crearIndicadores();
    irASlide(0);
    iniciarAutoPlay();
}

// Iniciar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);