// ============================================
// PORTAFOLIO LEONARDO VARGAS - JAVASCRIPT
// ============================================

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    initIcons();
    initDarkMode();
    initScrollAnimations();
    initModal();
    initProgressBars();
});

// --- ICONOS LUCIDE ---
function initIcons() {
    lucide.createIcons();
    // Reinicializar iconos periódicamente para asegurar renderizado
    setInterval(() => lucide.createIcons(), 2000);
}

// --- MODO OSCURO ---
function initDarkMode() {
    const body = document.body;
    const darkIcon = document.querySelector('.dark-icon');
    const lightIcon = document.querySelector('.light-icon');
    
    // Cargar preferencia guardada
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        darkIcon?.classList.add('hidden');
        lightIcon?.classList.remove('hidden');
    }
}

function toggleDarkMode() {
    const body = document.body;
    const darkIcon = document.querySelector('.dark-icon');
    const lightIcon = document.querySelector('.light-icon');
    
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        darkIcon?.classList.add('hidden');
        lightIcon?.classList.remove('hidden');
        localStorage.setItem('theme', 'dark');
    } else {
        darkIcon?.classList.remove('hidden');
        lightIcon?.classList.add('hidden');
        localStorage.setItem('theme', 'light');
    }
    
    // Reinicializar iconos después del cambio
    setTimeout(() => lucide.createIcons(), 100);
}

// --- ANIMACIONES AL HACER SCROLL ---
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    // Observar todos los elementos con clase scroll-reveal
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// --- BARRAS DE PROGRESO ---
function initProgressBars() {
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.progress-fill');
                bars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                    }, 300);
                });
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        progressObserver.observe(el);
    });
}

// --- MODAL DE CONTACTO ---
function initModal() {
    const modal = document.getElementById('contactModal');
    const modalContent = document.getElementById('modalContent');
    
    // Cerrar modal al hacer clic fuera
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            toggleModal();
        }
    });
    
    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal?.classList.contains('active')) {
            toggleModal();
        }
    });
}

function toggleModal() {
    const modal = document.getElementById('contactModal');
    const modalContent = document.getElementById('modalContent');
    
    if (modal?.classList.contains('active')) {
        modal.classList.remove('active');
        modalContent?.classList.replace('scale-100', 'scale-95');
    } else {
        modal?.classList.add('active');
        modalContent?.classList.replace('scale-95', 'scale-100');
    }
    
    // Reinicializar iconos en el modal
    setTimeout(() => lucide.createIcons(), 100);
}

// --- SMOOTH SCROLL ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    });
});

// --- PARALLAX Y FADE OUT DEL HERO ---
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    const windowHeight = window.innerHeight;
    
    if (header) {
        // Parallax effect
        if (scrolled < windowHeight) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Fade out effect - empieza a desvanecer cuando scrolleas 30% de la altura de la ventana
        const fadeStart = windowHeight * 0.3;
        const fadeEnd = windowHeight * 0.8;
        
        if (scrolled <= fadeStart) {
            header.style.opacity = '1';
            header.style.pointerEvents = 'auto';
        } else if (scrolled >= fadeEnd) {
            header.style.opacity = '0';
            header.style.pointerEvents = 'none';
        } else {
            const fadeProgress = (scrolled - fadeStart) / (fadeEnd - fadeStart);
            header.style.opacity = (1 - fadeProgress).toString();
            // Mantener los botones clickeables mientras haya algo de opacidad
            header.style.pointerEvents = 'auto';
        }
    }
});
