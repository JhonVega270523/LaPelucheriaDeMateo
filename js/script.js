// Base de datos de peluches por categoría
const peluchesData = {
    osos: [
        { nombre: "Oso Teddy Clásico", precio: "$25.000", descripcion: "Oso de peluche tradicional marrón, suave y abrazable", emoji: "🧸" },
        { nombre: "Oso Polar Gigante", precio: "$45.000", descripcion: "Oso polar blanco de gran tamaño, perfecto para abrazar", emoji: "🐻‍❄️" },
        { nombre: "Oso Panda Bebé", precio: "$30.000", descripcion: "Tierno oso panda en versión bebé, blanco y negro", emoji: "🐼" },
        { nombre: "Oso Rosa Pastel", precio: "$28.000", descripcion: "Delicado oso en tono rosa pastel, ideal para niñas", emoji: "💗🧸" },
        { nombre: "Oso Dorado Brillante", precio: "$35.000", descripcion: "Oso especial con acabado dorado y brillante", emoji: "✨🧸" },
        { nombre: "Oso de Navidad", precio: "$32.000", descripcion: "Oso temático navideño con gorro y bufanda", emoji: "🎄🧸" }
    ],
    conejos: [
        { nombre: "Conejito Blanco Suave", precio: "$20.000", descripcion: "Conejito blanco con orejas largas y suaves", emoji: "🐰" },
        { nombre: "Conejo Lop Gris", precio: "$22.000", descripcion: "Conejo con orejas caídas en tono gris adorable", emoji: "🐇" },
        { nombre: "Conejita Rosa Princesa", precio: "$25.000", descripcion: "Conejita en rosa con corona y vestido", emoji: "👑🐰" },
        { nombre: "Conejo Arcoíris", precio: "$28.000", descripcion: "Conejo multicolor con colores del arcoíris", emoji: "🌈🐰" },
        { nombre: "Conejito Pascua", precio: "$24.000", descripcion: "Conejo especial de Pascua con huevos decorativos", emoji: "🥚🐰" },
        { nombre: "Conejo Gigante", precio: "$40.000", descripcion: "Conejo de gran tamaño perfecto para abrazar", emoji: "🐰💝" }
    ],
    perros: [
        { nombre: "Golden Retriever Bebé", precio: "$22.000", descripcion: "Cachorro Golden Retriever dorado y juguetón", emoji: "🐕" },
        { nombre: "Bulldog Francés", precio: "$26.000", descripcion: "Tierno Bulldog Francés gris con orejas grandes", emoji: "🐶" },
        { nombre: "Husky Siberiano", precio: "$30.000", descripcion: "Husky blanco y gris con ojos azules", emoji: "🐺" },
        { nombre: "Chihuahua Mini", precio: "$18.000", descripcion: "Pequeño Chihuahua café, perfecto para llevar", emoji: "🐕‍🦺" },
        { nombre: "Labrador Chocolate", precio: "$25.000", descripcion: "Labrador en tono chocolate, muy suave", emoji: "🍫🐕" },
        { nombre: "Pastor Alemán", precio: "$32.000", descripcion: "Pastor Alemán marrón y negro, fiel compañero", emoji: "🐕‍🦺" }
    ],
    gatos: [
        { nombre: "Gatito Siamés", precio: "$18.000", descripcion: "Gatito Siamés beige con puntos oscuros", emoji: "🐱" },
        { nombre: "Gato Persa Blanco", precio: "$24.000", descripcion: "Gato Persa de pelo largo y blanco sedoso", emoji: "😺" },
        { nombre: "Gatito Naranja", precio: "$20.000", descripcion: "Adorable gatito naranja con rayas", emoji: "🧡🐱" },
        { nombre: "Gata Negra Misteriosa", precio: "$22.000", descripcion: "Elegante gata negra con ojos verdes", emoji: "🖤😸" },
        { nombre: "Gatito Calico", precio: "$26.000", descripcion: "Gatito tricolor con manchas únicas", emoji: "🎨🐱" },
        { nombre: "Gato Maine Coon", precio: "$35.000", descripcion: "Gato gigante Maine Coon, el más grande", emoji: "🦁🐱" }
    ],
    unicornios: [
        { nombre: "Unicornio Arcoíris", precio: "$30.000", descripcion: "Unicornio blanco con melena arcoíris brillante", emoji: "🦄" },
        { nombre: "Unicornio Rosa Pastel", precio: "$32.000", descripcion: "Unicornio en tonos rosa pastel suave", emoji: "💗🦄" },
        { nombre: "Unicornio Dorado", precio: "$38.000", descripcion: "Unicornio especial con cuerno dorado brillante", emoji: "✨🦄" },
        { nombre: "Unicornio Bebé", precio: "$25.000", descripcion: "Pequeño unicornio bebé muy tierno", emoji: "🍼🦄" },
        { nombre: "Unicornio Galáctico", precio: "$40.000", descripcion: "Unicornio con estampado de galaxia y estrellas", emoji: "🌌🦄" },
        { nombre: "Unicornio Gigante", precio: "$55.000", descripcion: "Unicornio de gran tamaño para abrazar", emoji: "🦄💝" }
    ],
    pandas: [
        { nombre: "Panda Gigante Clásico", precio: "$28.000", descripcion: "Panda tradicional blanco y negro grande", emoji: "🐼" },
        { nombre: "Panda Bebé Dormilón", precio: "$24.000", descripcion: "Tierno panda bebé en posición dormida", emoji: "😴🐼" },
        { nombre: "Panda Rojo", precio: "$30.000", descripcion: "Panda rojo único y adorable", emoji: "❤️🐼" },
        { nombre: "Panda con Bambú", precio: "$32.000", descripcion: "Panda que incluye rama de bambú de juguete", emoji: "🎋🐼" },
        { nombre: "Panda Sentado", precio: "$26.000", descripcion: "Panda en posición sentada muy estable", emoji: "🪑🐼" },
        { nombre: "Panda Familiar", precio: "$45.000", descripcion: "Set de familia panda: papá, mamá y bebé", emoji: "👨‍👩‍👧🐼" }
    ]
};

// Navegación móvil
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navegación suave para enlaces internos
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

// Header con efecto de scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Animación de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.producto-card, .caracteristica, .contacto-item, .red-social-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Formulario de contacto
const contactForm = document.querySelector('.contacto-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores del formulario
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const message = this.querySelector('textarea').value;
        
        // Validación básica
        if (!name || !email || !message) {
            showNotification('Por favor, completa todos los campos obligatorios.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Por favor, ingresa un email válido.', 'error');
            return;
        }
        
        // Simular envío (aquí se conectaría con un backend real)
        showNotification('¡Mensaje enviado con éxito! Te contactaremos pronto.', 'success');
        this.reset();
    });
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Agregar estilos
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Agregar al DOM
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Cerrar notificación
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Contador de productos (efecto visual)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Efecto parallax suave para el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-peluche');
    if (heroImage) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// Lazy loading para imágenes (si se agregaran en el futuro)
if ('IntersectionObserver' in window) {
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
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Efecto de hover mejorado para las tarjetas de productos
document.querySelectorAll('.producto-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Botón de "Volver arriba"
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '↑';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: #ff6b9d;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 15px rgba(255, 107, 157, 0.3);
`;

document.body.appendChild(backToTopButton);

// Mostrar/ocultar botón de volver arriba
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
    }
});

// Funcionalidad del botón volver arriba
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Efecto de carga inicial
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});



// Funcionalidad del Modal de Productos
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalProductsGrid = document.getElementById('modalProductsGrid');
    const closeBtn = document.querySelector('.close');
    const productCards = document.querySelectorAll('.producto-card.clickeable');

    // Función para abrir el modal
    function openModal(categoria, nombre) {
        const productos = peluchesData[categoria];
        if (!productos) return;

        // Actualizar título del modal
        modalTitle.textContent = nombre;

        // Limpiar contenido anterior
        modalProductsGrid.innerHTML = '';

        // Generar tarjetas de productos
        productos.forEach(producto => {
            const productCard = document.createElement('div');
            productCard.className = 'modal-product-card';
            productCard.innerHTML = `
                <div class="modal-product-imagen">${producto.emoji}</div>
                <h4>${producto.nombre}</h4>
                <p>${producto.descripcion}</p>
                <div class="modal-product-precio">${producto.precio}</div>
                <button class="modal-product-btn" onclick="contactarProducto('${producto.nombre}')">
                    Contactar por este producto
                </button>
            `;
            modalProductsGrid.appendChild(productCard);
        });

        // Mostrar modal con animación
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Evitar scroll del body
        
        // Animar aparición de las tarjetas
        setTimeout(() => {
            const cards = modalProductsGrid.querySelectorAll('.modal-product-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    card.style.transition = 'all 0.4s ease';
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                }, index * 100);
            });
        }, 100);
    }

    // Función para cerrar el modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restaurar scroll del body
    }

    // Event listeners para las tarjetas de productos
    productCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const categoria = card.getAttribute('data-categoria');
            const nombre = card.getAttribute('data-nombre');
            openModal(categoria, nombre);
        });
    });

    // Event listener para cerrar el modal
    closeBtn.addEventListener('click', closeModal);

    // Cerrar modal al hacer clic fuera del contenido
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Cerrar modal con la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
});

// Función para contactar por un producto específico
function contactarProducto(nombreProducto) {
    // Desplazarse a la sección de contacto
    const contactoSection = document.getElementById('contacto');
    const modal = document.getElementById('productModal');
    
    // Cerrar modal
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Scroll suave a contacto
    contactoSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    
    // Prellenar el formulario con el producto
    setTimeout(() => {
        const messageTextarea = document.querySelector('.contacto-form textarea');
        if (messageTextarea) {
            messageTextarea.value = `Hola, estoy interesado/a en el producto: ${nombreProducto}. 

¿Podrían proporcionarme más información sobre:
- Disponibilidad
- Precio final
- Tiempo de entrega
- Formas de pago

¡Gracias!`;
            messageTextarea.focus();
        }
    }, 1000);
    
    // Mostrar notificación
    showNotification(`Te dirigimos al formulario de contacto para consultar sobre: ${nombreProducto}`, 'info');
}
