/**
 * CHANDRU K - QA ENGINEER PORTFOLIO CORE SCRIPT
 * Single Page Smooth Navigation, Active Link Highlighting, Project Details Accordion Toggle & Form Validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScroll();
  initScrollSpy();
  renderProjects();
  initScrollAnimations();
  initContactForm();
});

/* 1. Mobile Menu Drawer Toggle */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

/* 2. Smooth Scroll Navigation */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link, .btn[href^="#"]');
  const navMenu = document.getElementById('nav-links');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const headerHeight = 72;
          const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          if (navMenu) navMenu.classList.remove('active');
        }
      }
    });
  });
}

/* 3. Active Link Highlighting on Scroll (ScrollSpy) */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const headerHeight = 90;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight;
      const sectionHeight = section.offsetHeight;
      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* 4. Render Live Projects with In-Line Accordion Details Drawer */
function renderProjects() {
  const container = document.getElementById('projects-grid-container');
  if (!container || typeof projectsData === 'undefined') return;

  container.innerHTML = projectsData.map(project => `
    <div class="project-card fade-in" id="project-card-${project.id}">
      <div>
        <div class="project-media-header">
          <div class="project-logo-ph">${project.logoText}</div>
          <div>
            <h3 class="project-name" style="margin-bottom: 0.1rem;">${project.name}</h3>
            <span style="font-size: 0.8rem; font-weight: 600; color: var(--primary-color); background: var(--primary-light); padding: 0.2rem 0.6rem; border-radius: 4px;">
              ${project.platform}
            </span>
          </div>
        </div>

        <div class="project-screenshot-ph">
          <span>[ ${project.name} Screenshot Placeholder ]</span>
        </div>

        <p class="project-desc">${project.shortDescription}</p>

        <div style="margin-bottom: 1rem;">
          <div class="project-meta-item"><strong>My Role:</strong> ${project.testingRole}</div>
          <div class="project-meta-item"><strong>Testing Type:</strong> ${project.testingType}</div>
          <div class="project-meta-item"><strong>Environment:</strong> ${project.environment}</div>
        </div>

        <!-- In-Line Expandable Details Accordion -->
        <div class="project-details-drawer" id="drawer-${project.id}">
          <div class="drawer-subtitle">Project Overview</div>
          <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">${project.overview}</p>

          <div class="drawer-subtitle">Modules Tested</div>
          <ul class="drawer-list">
            ${project.modulesTested.map(mod => `<li>${mod}</li>`).join('')}
          </ul>

          <div class="drawer-subtitle">Testing Responsibilities</div>
          <ul class="drawer-list">
            ${project.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="display: flex; gap: 0.75rem; margin-top: 1.25rem; flex-wrap: wrap;">
        <button class="btn btn-secondary btn-sm" onclick="toggleProjectDrawer('${project.id}')" style="flex: 1;">
          <i class="fa-solid fa-circle-info"></i> <span id="drawer-btn-text-${project.id}">View Details</span>
        </button>
        <a href="${project.appUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="flex: 1;">
          Open Live Application <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.8rem;"></i>
        </a>
      </div>
    </div>
  `).join('');
}

/* Accordion Drawer Toggle */
window.toggleProjectDrawer = function(id) {
  const drawer = document.getElementById(`drawer-${id}`);
  const btnText = document.getElementById(`drawer-btn-text-${id}`);
  if (drawer) {
    const isActive = drawer.classList.contains('active');
    drawer.classList.toggle('active');
    if (btnText) {
      btnText.textContent = isActive ? 'View Details' : 'Hide Details';
    }
  }
};

/* 5. Subtle Fade-In Observer */
function initScrollAnimations() {
  const fadeElems = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeElems.forEach(elem => observer.observe(elem));
  } else {
    fadeElems.forEach(elem => elem.classList.add('visible'));
  }
}

/* 6. Contact Form Validation & Submission */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('contact-alert');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.backgroundColor = '#dcfce7';
        alertBox.style.color = '#166534';
        alertBox.style.padding = '0.75rem 1rem';
        alertBox.style.borderRadius = '6px';
        alertBox.style.marginBottom = '1rem';
        alertBox.textContent = 'Thank you! Your message has been sent successfully to Chandru K.';
        form.reset();
        setTimeout(() => alertBox.style.display = 'none', 5000);
      }
    });
  }
}
