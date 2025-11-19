// Funcionalidad para el modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('ctaModal');
    const heroCta = document.getElementById('hero-cta');
    const closeBtn = document.querySelector('.close');
    const contactForm = document.getElementById('contactForm');
    const modalForm = document.getElementById('modalForm');
    
    // Abrir modal desde el botón CTA del hero
    heroCta.addEventListener('click', function() {
        modal.style.display = 'block';
    });
    
    // Cerrar modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Cerrar modal al hacer clic fuera de él
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Manejar envío del formulario de contacto
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Aquí normalmente enviarías los datos a un servidor
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        console.log('Formulario de contacto enviado:', { name, email, message });
        
        // Mostrar mensaje de éxito
        alert('¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.');
        contactForm.reset();
    });
    
    // Manejar envío del formulario del modal
    modalForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Aquí normalmente enviarías los datos a un servidor
        const name = document.getElementById('modalName').value;
        const email = document.getElementById('modalEmail').value;
        const company = document.getElementById('modalCompany').value;
        
        console.log('Formulario modal enviado:', { name, email, company });
        
        // Mostrar mensaje de éxito
        alert('¡Gracias por tu solicitud! Te contactaré pronto para coordinar el diagnóstico gratuito.');
        modalForm.reset();
        modal.style.display = 'none';
    });
    
    // Smooth scroll para enlaces internos (si se agregaran)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animación de aparición de elementos al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const elementsToAnimate = document.querySelectorAll('.service-card, .metric-item, .problem, .solution');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    // Clase para animación
    const style = document.createElement('style');
    style.textContent = `
        .fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});