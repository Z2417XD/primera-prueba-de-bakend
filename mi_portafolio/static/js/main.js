// JavaScript personalizado para el portafolio - Versión Mejorada

document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar tooltips de Bootstrap
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar-moderna');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.2)';
                navbar.style.backdropFilter = 'blur(25px)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.1)';
                navbar.style.backdropFilter = 'blur(20px)';
            }
        });
    }

    // Smooth scroll para enlaces internos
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

    // Animación de contadores en las estadísticas
    function animateCounters() {
        const counters = document.querySelectorAll('.stats-number');
        const speed = 200;

        counters.forEach(counter => {
            const animate = () => {
                const value = +counter.getAttribute('data-target');
                const data = +counter.innerText;
                const time = value / speed;

                if (data < value) {
                    counter.innerText = Math.ceil(data + time);
                    setTimeout(animate, 1);
                } else {
                    counter.innerText = value;
                }
            };
            animate();
        });
    }

    // Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animar contadores cuando sean visibles
                if (entry.target.classList.contains('stats-section')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);

    // Observar elementos para animación
    document.querySelectorAll('.card, .stats-section, .contenedor-principal').forEach(el => {
        observer.observe(el);
    });

    // Validación mejorada del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearErrors);
        });

        function validateField(e) {
            const field = e.target;
            const value = field.value.trim();
            const fieldName = field.getAttribute('name');
            
            // Limpiar errores previos
            clearFieldError(field);
            
            // Validaciones específicas
            switch(fieldName) {
                case 'nombre':
                    if (value.length < 2) {
                        showFieldError(field, 'El nombre debe tener al menos 2 caracteres');
                    }
                    break;
                    
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        showFieldError(field, 'Ingresa un email válido');
                    }
                    break;
                    
                case 'asunto':
                    if (!value) {
                        showFieldError(field, 'Por favor selecciona un asunto');
                    }
                    break;
                    
                case 'mensaje':
                    if (value.length < 20) {
                        showFieldError(field, 'El mensaje debe tener al menos 20 caracteres');
                    } else if (value.length > 500) {
                        showFieldError(field, 'El mensaje no puede exceder 500 caracteres');
                    }
                    break;
            }
        }

        function showFieldError(field, message) {
            field.classList.add('is-invalid');
            
            let errorDiv = field.parentNode.querySelector('.invalid-feedback');
            if (!errorDiv) {
                errorDiv = document.createElement('div');
                errorDiv.className = 'invalid-feedback';
                errorDiv.style.color = '#ff6b6b';
                errorDiv.style.fontSize = '0.85rem';
                errorDiv.style.marginTop = '0.25rem';
                field.parentNode.appendChild(errorDiv);
            }
            errorDiv.textContent = message;
        }

        function clearFieldError(field) {
            field.classList.remove('is-invalid');
            const errorDiv = field.parentNode.querySelector('.invalid-feedback');
            if (errorDiv) {
                errorDiv.remove();
            }
        }

        function clearErrors(e) {
            const field = e.target;
            if (field.classList.contains('is-invalid')) {
                clearFieldError(field);
            }
        }

        // Envío del formulario
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar todos los campos antes de enviar
            let isValid = true;
            inputs.forEach(input => {
                const event = new Event('blur');
                input.dispatchEvent(event);
                if (input.classList.contains('is-invalid')) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                // Aquí iría la lógica de envío real
                const botonEnviar = this.querySelector('button[type="submit"]');
                const textoOriginal = botonEnviar.innerHTML;
                
                botonEnviar.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
                botonEnviar.disabled = true;
                
                // Simular envío
                setTimeout(() => {
                    botonEnviar.innerHTML = '<i class="fas fa-check me-2"></i>¡Mensaje Enviado!';
                    botonEnviar.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                    
                    setTimeout(() => {
                        botonEnviar.innerHTML = textoOriginal;
                        botonEnviar.disabled = false;
                        botonEnviar.style.background = '';
                        contactForm.reset();
                        
                        // Mostrar notificación de éxito
                        showNotification('¡Mensaje enviado con éxito! Te responderé pronto.', 'success');
                    }, 2000);
                }, 1500);
            }
        });
    }

    // Función para mostrar notificaciones
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            z-index: 10000;
            max-width: 300px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-weight: 500;
        `;
        
        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        } else {
            notification.style.background = 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto-eliminación después de 5 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }

    // Mostrar/ocultar botón "volver arriba"
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'btn btn-animado back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: none;
        z-index: 1000;
        box-shadow: var(--sombra-flotante);
    `;
    
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Lazy loading para imágenes
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    console.log('✅ Portafolio cargado correctamente');
});