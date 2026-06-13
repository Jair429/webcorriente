/* ==========================================================================
   INTERACTIVE JS FUNCTIONS - CORRIENTE DE CAMBIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initSmoothScroll();
  initSectionObservers();
  initProposalTabs();
  initCandidateTabs();
  initParticipateForm();
  initScrollReveal();
});

/**
 * 1. Cambia el estilo de la cabecera al hacer scroll
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Ejecución inicial por si la página carga con scroll
}

/**
 * 2. Control del Menú Móvil (Hamburguesa)
 */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburger || !navMenu) return;

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    // Bloquear scroll del cuerpo si el menú está activo
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggleMenu);

  // Cerrar menú al hacer clic en un enlace
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/**
 * 3. Navegación fluida (Smooth Scroll) compensando la cabecera fija
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  const headerHeight = document.querySelector('header').offsetHeight;

  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();
      
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - (headerHeight - 10);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });
}

/**
 * 4. Resaltar sección activa en el menú de navegación al hacer scroll
 */
function initSectionObservers() {
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Enfocado en la zona central de la pantalla
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (!id) return;
        
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));
}

/**
 * 5. Pestañas interactivas de Propuestas (Tabs)
 */
function initProposalTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const proposalPanels = document.querySelectorAll('.proposal-panel');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // Desactivar botones anteriores
      tabButtons.forEach(btn => btn.classList.remove('active'));
      // Activar botón actual
      button.classList.add('active');

      // Ocultar paneles anteriores
      proposalPanels.forEach(panel => {
        panel.classList.remove('active');
      });

      // Mostrar y animar el panel seleccionado
      const activePanel = document.getElementById(targetTab);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });
}

/**
 * 6. Sub-pestañas de la sección "La Candidata"
 */
function initCandidateTabs() {
  const candidateButtons = document.querySelectorAll('.c-tab-btn');
  const candidatePanels = document.querySelectorAll('.c-tab-panel');

  candidateButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetPanel = button.getAttribute('data-ctab');

      // Desactivar botones y paneles
      candidateButtons.forEach(btn => btn.classList.remove('active'));
      candidatePanels.forEach(panel => panel.classList.remove('active'));

      // Activar el seleccionado
      button.classList.add('active');
      const activePanel = document.getElementById(targetPanel);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });
}

/**
 * 7. Validación de Formulario en Participa y simulación de éxito
 */
function initParticipateForm() {
  const form = document.getElementById('participate-form');
  const successOverlay = document.getElementById('success-overlay');
  const closeSuccessBtn = document.getElementById('close-success-btn');
  const successMessage = document.getElementById('success-message-text');

  if (!form || !successOverlay) return;

  // Manejo del envío del formulario
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Capturar qué botón se presionó
    const submitter = e.submitter;
    const actionText = submitter && submitter.id === 'btn-voluntario' 
      ? 'voluntario(a) activo(a)' 
      : 'simpatizante registrado(a)';

    // Validar campos
    const name = document.getElementById('form-name').value.trim();
    const district = document.getElementById('form-district').value;
    const phone = document.getElementById('form-phone').value.trim();
    const email = document.getElementById('form-email').value.trim();

    if (!name || !district || !phone || !email) {
      alert('Por favor, completa todos los campos del formulario.');
      return;
    }

    // Configurar mensaje de éxito personalizado
    if (successMessage) {
      successMessage.innerHTML = `¡Hola <strong>${name}</strong>!<br>Te has registrado correctamente como <strong>${actionText}</strong> de Tacna (Distrito: ${district}). Pronto nos pondremos en contacto contigo para coordinar las siguientes acciones de campaña.`;
    }

    // Mostrar el overlay de éxito
    successOverlay.classList.add('show');
    form.reset();
  });

  // Cerrar el overlay de éxito y volver al formulario
  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
      successOverlay.classList.remove('show');
    });
  }
}

/**
 * 8. Efecto Scroll Reveal (Aparición dinámica al bajar la página)
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Dejar de observar el elemento una vez revelado
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Se activa un poco antes de que entre totalmente
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}
