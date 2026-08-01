/* ==========================================================================
   KRISHNA MONI KONWAR - PORTFOLIO INTERACTIVE CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. KRISHNA MONI KONWAR'S PROJECT REPOSITORY
     -------------------------------------------------------------------------- */
  const projectsData = {
    "1": {
      title: "Cashbook AI – AI FinTech Invoice Intelligence",
      category: "AI FinTech & ML Platform",
      image: "assets/project_saas.png",
      excerpt: "Full-stack AI FinTech platform that automates invoice data extraction using OCR & NLP, predicts cash flow using ML models, and features an LLM assistant.",
      description: "Cashbook AI is a full-stack AI FinTech platform engineered to streamline financial operations for businesses. It automates invoice data extraction using OCR & NLP algorithms, predicts future cash flow using custom machine learning models, and provides financial insights via an interactive LLM-powered chat assistant. Developed using React, FastAPI, PostgreSQL, and Python ML libraries.",
      role: "Full Stack AI Engineer",
      client: "FinTech Innovation Project",
      timeline: "React, FastAPI, PostgreSQL, Python ML",
      tech: ["React", "FastAPI", "PostgreSQL", "OCR & NLP", "Python ML Libraries", "LLM Assistant"],
      liveUrl: "https://www.linkedin.com/in/krishna-moni-konwar-6a0925236/"
    },
    "2": {
      title: "Hand Gesture Controlled Drone System",
      category: "Computer Vision & AI",
      image: "assets/project_drone.png",
      excerpt: "Hand gesture–controlled drone system enabling real-time movement control with 90%+ accuracy and sub-second latency (<1s) for touch-free navigation.",
      description: "Developed an autonomous hand gesture–controlled drone system using real-time computer vision and machine learning. Implemented computer vision-based gesture recognition algorithms to detect, interpret, and translate hand inputs into instant drone flight control commands with 90%+ accuracy and sub-second (<1s) latency for touch-free navigation.",
      role: "AI & Computer Vision Developer",
      client: "Autonomous Systems Project",
      timeline: "Sub-second (<1s) Latency • 90%+ Accuracy",
      tech: ["Python", "OpenCV", "Computer Vision", "Gesture Recognition", "Real-Time Control"],
      liveUrl: "https://www.linkedin.com/in/krishna-moni-konwar-6a0925236/"
    },
    "3": {
      title: "Sneaker Full Stack E-commerce Platform",
      category: "Web Development",
      image: "assets/project_ecommerce.png",
      excerpt: "Responsive multi-page web store application built during an academic internship with Oasis Infobyte, focusing on modern UI design and interactive catalog.",
      description: "Completed an academic internship with Oasis Infobyte, gaining hands-on experience in Web Development. Built 3+ responsive web pages using HTML, CSS, and JavaScript, deepening practical understanding of modern web development standards, layout responsiveness, and UI/UX design.",
      role: "Web Development Intern",
      client: "Oasis Infobyte Internship",
      timeline: "HTML, CSS, JavaScript",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI/UX"],
      liveUrl: "https://www.linkedin.com/in/krishna-moni-konwar-6a0925236/"
    },
    "4": {
      title: "Mini Hydro Electric Plant",
      category: "Sustainable Engineering",
      image: "assets/project_hydro.png",
      excerpt: "Green energy project converting kinetic energy of flowing water into electrical energy via turbine-generator system (~75–80% efficiency).",
      description: "Engineered a small-scale eco-friendly hydro power generation project. Converted kinetic energy of flowing water into clean electrical energy using a turbine-generator system achieving 75–80% efficiency. Demonstrated 100% eco-friendly sustainable power generation suitable for low-cost rural applications.",
      role: "Engineering Lead",
      client: "Sustainable Tech Project",
      timeline: "~75–80% System Efficiency",
      tech: ["Turbine Generator", "Energy Conversion", "Eco-friendly Engineering"],
      liveUrl: "https://www.linkedin.com/in/krishna-moni-konwar-6a0925236/"
    }
  };

  /* --------------------------------------------------------------------------
     2. THEME SWITCHER (Light Cream vs Warm Midnight)
     -------------------------------------------------------------------------- */
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Check saved preference or default to light theme
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  setTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
      icon.className = 'fa-regular fa-sun';
      themeToggle.setAttribute('aria-label', 'Switch to light cream theme');
    } else {
      icon.className = 'fa-regular fa-moon';
      themeToggle.setAttribute('aria-label', 'Switch to warm midnight theme');
    }
  }

  /* --------------------------------------------------------------------------
     3. HEADER & NAVIGATION OBSERVER
     -------------------------------------------------------------------------- */
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  mobileToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('mobile-open');
    const icon = mobileToggle.querySelector('i');
    if (navLinksContainer.classList.contains('mobile-open')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('mobile-open');
      if (mobileToggle.querySelector('i')) {
        mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
      }
    });
  });

  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -50% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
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

  sections.forEach(section => sectionObserver.observe(section));

  /* --------------------------------------------------------------------------
     4. SKILLS CATEGORY FILTER
     -------------------------------------------------------------------------- */
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillPills = document.querySelectorAll('.skill-pill');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-category');

      skillPills.forEach(pill => {
        if (category === 'all' || pill.getAttribute('data-category') === category) {
          pill.style.display = 'inline-flex';
          pill.style.opacity = '1';
        } else {
          pill.style.display = 'none';
          pill.style.opacity = '0';
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     5. PROJECT GALLERY FILTER
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === cardCategory) {
          card.classList.remove('hide');
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.95)';
          setTimeout(() => {
            card.classList.add('hide');
          }, 300);
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     6. PROJECT DETAIL MODAL DIALOG CONTROLLER
     -------------------------------------------------------------------------- */
  const modalBackdrop = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalRole = document.getElementById('modal-role');
  const modalClient = document.getElementById('modal-client');
  const modalTimeline = document.getElementById('modal-timeline');
  const modalTech = document.getElementById('modal-tech');
  const modalLiveBtn = document.getElementById('modal-live-btn');

  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') && !e.target.closest('.view-modal-btn')) {
        return;
      }
      const projectId = card.getAttribute('data-project');
      openModal(projectId);
    });
  });

  function openModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalRole.textContent = project.role;
    modalClient.textContent = project.client;
    modalTimeline.textContent = project.timeline;
    modalLiveBtn.href = project.liveUrl;

    modalTech.innerHTML = project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

    modalBackdrop.classList.add('active');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.classList.remove('active');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
      closeModal();
    }
  });

  /* --------------------------------------------------------------------------
     7. CONTACT FORM VALIDATOR & TOAST NOTIFICATION
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Please fill out all fields.', 'error');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...`;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      contactForm.reset();
      showToast(`Thank you, ${name}! Your message has been sent to Krishna Moni Konwar.`, 'success');
    }, 1200);
  });

  function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';

    const icon = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation';
    toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 100);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4000);
  }

});
