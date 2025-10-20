// --- PUNTO DE ENTRADA PRINCIPAL ---
// Se asegura de que todo el HTML esté cargado antes de ejecutar el script.
document.addEventListener('DOMContentLoaded', initApp);

/**
 * Función principal que inicializa todas las funcionalidades de la aplicación.
 */
function initApp() {
    initMobileMenu();
    initScrollReveal();
    initBackToTopButton();
    initTypingEffect();
    initThemeToggle();
}

/**
 * Inicializa la funcionalidad del menú hamburguesa para dispositivos móviles.
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('toggle');

        links.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
    });
}

/**
 * Inicializa la animación de aparición de elementos al hacer scroll.
 */
function initScrollReveal() {
    const elementsToReveal = document.querySelectorAll('.reveal');
    if (elementsToReveal.length === 0) return;

    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Dejar de observar una vez que es visible
            }
        });
    }, observerOptions);

    elementsToReveal.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Inicializa el botón "Volver Arriba".
 */
function initBackToTopButton() {
    const backToTopButton = document.querySelector('#back-to-top');
    if (!backToTopButton) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
}

/**
 * Inicializa el efecto de máquina de escribir para el subtítulo.
 */
function initTypingEffect() {
    const textElement = document.getElementById('typing-effect');
    if (!textElement) return;

    const words = ["Desarrollador de Software", "Implementador de Sistemas", "Analista Funcional"];
    let wordIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        let typeSpeed = isDeleting ? 75 : 150;

        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, letterIndex - 1);
            letterIndex--;
        } else {
            textElement.textContent = currentWord.substring(0, letterIndex + 1);
            letterIndex++;
        }

        if (!isDeleting && letterIndex === currentWord.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && letterIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/**
 * Inicializa el toggle para cambiar entre tema claro y oscuro.
 */
function initThemeToggle() {
    const themeToggle = document.querySelector('#checkbox');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');

    if (!themeToggle) return;

    // Aplicar tema guardado al cargar la página
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeToggle.checked = true;
    } else {
        // Asegurarse que el modo por defecto (oscuro) no tenga la clase
        body.classList.remove('light-mode');
        themeToggle.checked = false;
    }


    themeToggle.addEventListener('change', () => {
        body.classList.toggle('light-mode');
        // Guardar la preferencia del usuario
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    });
}