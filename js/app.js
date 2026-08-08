/**
 * Main Application Logic for Gaurav's Portfolio
 * Features: Dynamic Data Injection, Typing Effect, Theme Toggle, 
 * Mobile Navigation, Background Canvas Particles, Scroll Animations & Form Validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initBackgroundCanvas();
  initTypingEffect();
  renderSkills();
  renderProjects();
  renderCertificates();
  renderEducation();
  renderAchievements();
  initNavbarScroll();
  initMobileMenu();
  initScrollAnimations();
  initContactForm();
});

/* ==========================================================================
   1. THEME CONTROLLER (Dark Default / Light Optional)
   ========================================================================== */
function initTheme() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (!themeBtn) return;

  // Retrieve saved theme or default to dark
  const savedTheme = localStorage.getItem('gaurav_portfolio_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(themeBtn, savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('gaurav_portfolio_theme', newTheme);
    updateThemeIcon(themeBtn, newTheme);
  });
}

function updateThemeIcon(btn, theme) {
  if (theme === 'light') {
    btn.innerHTML = '<i class="fas fa-moon"></i>';
    btn.setAttribute('aria-label', 'Switch to Dark Mode');
    btn.setAttribute('title', 'Switch to Dark Mode');
  } else {
    btn.innerHTML = '<i class="fas fa-sun"></i>';
    btn.setAttribute('aria-label', 'Switch to Light Mode');
    btn.setAttribute('title', 'Switch to Light Mode');
  }
}

/* ==========================================================================
   2. TYPING ANIMATION IN HERO SECTION
   ========================================================================== */
function initTypingEffect() {
  const typingTextEl = document.getElementById('typing-text');
  if (!typingTextEl) return;

  const roles = PORTFOLIO_DATA.personalInfo.typingRoles;
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingTextEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingTextEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   3. BACKGROUND NEURAL NETWORK PARTICLES CANVAS
   ========================================================================== */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? 'rgba(2, 132, 199, 0.4)' : 'rgba(0, 242, 254, 0.5)';
      ctx.fill();
    }
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor((width * height) / 18000), 75);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connect() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const lineColor = isLight ? '2, 132, 199' : '0, 242, 254';

    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          let opacity = 1 - (dist / 130);
          ctx.strokeStyle = `rgba(${lineColor}, ${opacity * 0.25})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connect();
    requestAnimationFrame(animate);
  }

  resize();
  animate();
}

/* ==========================================================================
   4. RENDER SKILLS SECTION
   ========================================================================== */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skills.map(cat => `
    <div class="skills-category">
      <h3 class="category-title">
        <i class="${cat.category.includes('Programming') ? 'fas fa-code' : 'fas fa-chart-line'}"></i>
        ${cat.category}
      </h3>
      <div class="skills-grid">
        ${cat.items.map(skill => `
          <div class="glass-card skill-card">
            <div class="skill-header">
              <div class="skill-icon-wrap" style="color: ${skill.color}">
                <i class="${skill.icon}"></i>
              </div>
              <span class="skill-level-badge ${skill.level.toLowerCase().replace(/\s+/g, '-')}">
                ${skill.level}
              </span>
            </div>
            <div>
              <h4 class="skill-name">${skill.name}</h4>
              <p class="skill-desc">${skill.description}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   5. RENDER PROJECTS SECTION
   ========================================================================== */
function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.projects.map(proj => {
    const hasGithub = Boolean(proj.githubUrl);
    const hasLive = Boolean(proj.liveUrl);

    return `
      <div class="glass-card project-card">
        <div class="project-image-wrap">
          <img src="${proj.image}" alt="${proj.title} illustration" loading="lazy" />
          <span class="project-status-badge">
            <i class="fas fa-tools"></i> ${proj.status}
          </span>
        </div>
        <div class="project-content">
          <h3 class="project-title">${proj.title}</h3>
          <h4 class="project-subtitle">${proj.subtitle}</h4>
          <p class="project-desc">${proj.description}</p>
          <div class="tech-tags">
            ${proj.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <div class="project-actions">
            ${hasGithub ? `
              <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                <i class="fab fa-github"></i> GitHub
              </a>
            ` : `
              <button class="btn btn-secondary btn-disabled" disabled aria-disabled="true" title="Link coming soon">
                <i class="fab fa-github"></i> GitHub
              </button>
            `}

            ${hasLive ? `
              <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                <i class="fas fa-external-link-alt"></i> Live Demo
              </a>
            ` : `
              <button class="btn btn-primary btn-disabled" disabled aria-disabled="true" title="Link coming soon">
                <i class="fas fa-external-link-alt"></i> Live Demo
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   6. RENDER CERTIFICATES SECTION
   ========================================================================== */
function renderCertificates() {
  const container = document.getElementById('certs-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.certificates.map(cert => {
    const hasLink = Boolean(cert.verifyUrl);

    return `
      <div class="glass-card cert-card">
        <div>
          <div class="cert-header">
            <div class="cert-badge-icon" style="color: ${cert.color}">
              <i class="${cert.badgeIcon}"></i>
            </div>
            <div>
              <h3 class="cert-title">${cert.title}</h3>
              <span class="cert-issuer"><i class="fas fa-award"></i> Issuer: ${cert.issuer}</span>
            </div>
          </div>
          <div class="cert-topics-title">Key Covered Topics</div>
          <div class="cert-topics-list">
            ${cert.topics.map(t => `<span class="cert-topic-tag"><i class="fas fa-check-circle"></i> ${t}</span>`).join('')}
          </div>
        </div>
        <div>
          ${hasLink ? `
            <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="width: 100%;">
              <i class="fas fa-certificate"></i> Verify Credential
            </a>
          ` : `
            <button class="btn btn-secondary btn-disabled" disabled aria-disabled="true" style="width: 100%;" title="Verification link to be added">
              <i class="fas fa-clock"></i> Verification link to be added
            </button>
          `}
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   7. RENDER EDUCATION SECTION
   ========================================================================== */
function renderEducation() {
  const container = document.getElementById('education-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.education.map(edu => `
    <div class="timeline-item">
      <div class="timeline-marker"></div>
      <div class="glass-card timeline-card">
        <div class="timeline-header">
          <h3 class="timeline-institution">${edu.institution}</h3>
          <span class="timeline-date-badge">
            <i class="fas fa-graduation-cap"></i> Expected Graduation: ${edu.expectedGraduation}
          </span>
        </div>
        <h4 class="timeline-degree">${edu.degree}</h4>
        <div class="timeline-spec">
          <i class="fas fa-microchip"></i> Specialization: <strong>${edu.specialization}</strong> | ${edu.currentYear}
        </div>
        <div class="timeline-spec" style="margin-bottom: 12px;">
          <i class="fas fa-map-marker-alt"></i> Location: ${edu.location}
        </div>
        <ul class="timeline-highlights">
          ${edu.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   8. RENDER ACHIEVEMENTS SECTION
   ========================================================================== */
function renderAchievements() {
  const container = document.getElementById('achievements-container');
  if (!container) return;

  const ach = PORTFOLIO_DATA.achievements;
  container.innerHTML = `
    <div class="glass-card achievements-card">
      <div class="achievements-icon">
        <i class="fas fa-trophy"></i>
      </div>
      <p class="achievements-message">${ach.message}</p>
      <div class="achievements-bullets">
        ${ach.highlights.map(item => `
          <div class="achievement-pill">
            <i class="fas fa-star"></i> ${item}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/* ==========================================================================
   9. NAVBAR SCROLL & ACTIVE LINK OBSERVER
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // IntersectionObserver for Section Highlighting
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   10. MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburgerBtn || !mobileNav) return;

  function toggleMenu() {
    const isOpen = mobileNav.classList.contains('open');
    if (isOpen) {
      mobileNav.classList.remove('open');
      hamburgerBtn.innerHTML = '<i class="fas fa-bars"></i>';
      document.body.style.overflow = '';
    } else {
      mobileNav.classList.add('open');
      hamburgerBtn.innerHTML = '<i class="fas fa-times"></i>';
      document.body.style.overflow = 'hidden';
    }
  }

  hamburgerBtn.addEventListener('click', toggleMenu);
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburgerBtn.innerHTML = '<i class="fas fa-bars"></i>';
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================================================
   11. SCROLL FADE-IN ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in-section');
  if (!fadeElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   12. CONTACT FORM VALIDATION & INTERACTIVE HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('form-toast');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(input, errorElId, msg) {
    input.classList.add('invalid');
    const errEl = document.getElementById(errorElId);
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('visible');
    }
  }

  function clearError(input, errorElId) {
    input.classList.remove('invalid');
    const errEl = document.getElementById(errorElId);
    if (errEl) {
      errEl.classList.remove('visible');
    }
  }

  // Real-time clearing on input
  [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
    if (!input) return;
    input.addEventListener('input', () => {
      clearError(input, `${input.id}-error`);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      showError(nameInput, 'name-error', 'Please enter your name (at least 2 characters).');
      isValid = false;
    } else {
      clearError(nameInput, 'name-error');
    }

    // Validate Email
    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      showError(emailInput, 'email-error', 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError(emailInput, 'email-error');
    }

    // Validate Subject
    if (!subjectInput.value.trim() || subjectInput.value.trim().length < 3) {
      showError(subjectInput, 'subject-error', 'Please enter a subject (at least 3 characters).');
      isValid = false;
    } else {
      clearError(subjectInput, 'subject-error');
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      showError(messageInput, 'message-error', 'Please enter a message (at least 10 characters).');
      isValid = false;
    } else {
      clearError(messageInput, 'message-error');
    }

    if (isValid) {
      // Simulate form submission handling
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        form.reset();

        if (toast) {
          toast.className = 'form-toast success';
          toast.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully. I will get back to you soon.';
          toast.style.display = 'flex';

          setTimeout(() => {
            toast.style.display = 'none';
          }, 6000);
        }
      }, 1200);
    }
  });
}
