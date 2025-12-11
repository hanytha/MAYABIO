if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        once: true,
        offset: 50
    });
}

const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
        menu.classList.toggle('activo');
        menuToggle.innerHTML = menu.classList.contains('activo') 
            ? '<i class="bi bi-x-lg"></i>' 
            : '<i class="bi bi-list"></i>';
    });


    document.querySelectorAll('.enlace, .dropdown-item').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('activo');
            menuToggle.innerHTML = '<i class="bi bi-list"></i>';
        });
    });
}




const header = document.getElementById('header');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}



document.querySelectorAll('.boton-alcance').forEach(boton => {
    boton.addEventListener('click', function() {
        const tarjeta = this.closest('.tarjeta-alcance');
        const titulo = tarjeta.querySelector('.titulo-alcance');
        const detalle = tarjeta.querySelector('.detalle-alcance');
        const textoBoton = this.querySelector('.texto-boton');
        const icono = this.querySelector('i');
        
        if (detalle.classList.contains('activo')) {
            //Ocultar contenido
            detalle.classList.remove('activo');
            this.classList.remove('activo');
            textoBoton.textContent = 'Ver Detalles';
            icono.classList.remove('bi-chevron-up');
            icono.classList.add('bi-info-circle');
            tarjeta.classList.remove('expandida');
        } else {
            // Mostrar  contenido
            detalle.classList.add('activo');
            this.classList.add('activo');
            textoBoton.textContent = 'Menos Detalles';
            icono.classList.remove('bi-info-circle');
            icono.classList.add('bi-chevron-up');
            tarjeta.classList.add('expandida');
        }
    });
});



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});



const formularioContacto = document.querySelector('.formulario-contacto');
if (formularioContacto) {
    formularioContacto.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const botonEnviar = this.querySelector('.enviar');
        const textoOriginal = botonEnviar.innerHTML;
        

        botonEnviar.innerHTML = '<i class="bi bi-hourglass"></i> Enviando...';
        botonEnviar.disabled = true;
        
        
        setTimeout(() => {
        
            botonEnviar.innerHTML = '<i class="bi bi-check-circle"></i> ¡Mensaje Enviado!';
            botonEnviar.style.background = 'linear-gradient(135deg, #28a745, #218838)';
            
        
            setTimeout(() => {
                formularioContacto.reset();
                botonEnviar.innerHTML = textoOriginal;
                botonEnviar.disabled = false;
                botonEnviar.style.background = '';
                                        
            }, 2000);
        }, 1500);
    });
}



if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('cargada');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}



function ajustarElementosSegunPantalla() {
    const ancho = window.innerWidth;
    
    if (ancho <= 768) {


        document.querySelectorAll('.hero-acciones').forEach(acciones => {
            acciones.style.flexDirection = 'column';
        });
    }
}



window.addEventListener('load', ajustarElementosSegunPantalla);
window.addEventListener('resize', ajustarElementosSegunPantalla);