/* ═══════════════════════════════════════════════
   PORTFOLIO MAIN SCRIPT
   Firebase Integration + Multilingual + Animations
   ═══════════════════════════════════════════════ */

// ── Firebase Config (Replace with your actual config) ──
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCCpJHGk0iPaaxTM6rS7bmc-Ec3aTJ75ao",
  authDomain: "profile-ef548.firebaseapp.com",
  projectId: "profile-ef548",
  storageBucket: "profile-ef548.firebasestorage.app",
  messagingSenderId: "739444838318",
  appId: "1:739444838318:web:b827470b4eb7a65903c23f",
  measurementId: "G-BV7F7N4PBL"
};

// ── Default Data (Fallback when Firebase not configured) ──
const DEFAULT_PROFILE = {
  name: "Ahmed Hussien Attia",
  title: "Frontend Developer",
  description: "Computer Science student interested in programming, web development and building modern digital platforms.",
  email: "cardahmed853@gmail.com",
  phone: "+79960122980",
  github: "https://github.com/ahmed19204",
  imageUrl: "/photo_5_2025-10-15_05-34-07.jpg"
};

const DEFAULT_SKILLS = [
  { name: "HTML5", icon: "fab fa-html5", color: "#e34f26" },
  { name: "CSS3", icon: "fab fa-css3-alt", color: "#264de4" },
  { name: "JavaScript", icon: "fab fa-js-square", color: "#f7df1e" },
  { name: "Tailwind CSS", icon: "fas fa-wind", color: "#38bdf8" },
  { name: "Firebase", icon: "fas fa-fire", color: "#ffca28" },
  { name: "GitHub", icon: "fab fa-github", color: "#ffffff" },
  { name: "React", icon: "fab fa-react", color: "#61dafb" },
  { name: "Python", icon: "fab fa-python", color: "#3776ab" },
  { name: "SQL", icon: "fas fa-database", color: "#f97316" },
  { name: "Git", icon: "fas fa-code-branch", color: "#f05032" }
];

const DEFAULT_PROJECTS = [
  {
    id: "p1",
    title: "FitLife",
    description: "A fitness and health tracking web application built with modern web technologies.",
    github: "https://github.com/ahmed19204/fitlife",
    imageUrl: ""
  },
  {
    id: "p2",
    title: "Sandy",
    description: "A creative web project showcasing modern UI design patterns and interactive features.",
    github: "https://github.com/ahmed19204/sandy",
    imageUrl: ""
  },
  {
    id: "p3",
    title: "Eltorky",
    description: "A full-featured web platform with rich user experience and dynamic content.",
    github: "https://github.com/ahmed19204/eltorky",
    imageUrl: ""
  },
  {
    id: "p4",
    title: "VIP Center",
    description: "A premium services center website with elegant design and smooth interactions.",
    github: "https://github.com/ahmed19204/vip-center",
    imageUrl: ""
  },
  {
    id: "p5",
    title: "Final VIP",
    description: "An advanced VIP platform with enhanced features and polished user interface.",
    github: "https://github.com/ahmed19204/final-vip",
    imageUrl: ""
  }
];

const DEFAULT_CONTACTS = {
  email: "cardahmed853@gmail.com",
  phone: "+79960122980",
  github: "https://github.com/ahmed19204"
};

// ── Translations ──
const TRANSLATIONS = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.admin": "Admin",
    "hero.available": "Available for opportunities",
    "hero.greeting": "Hi, I'm",
    "hero.iam": "I am a ",
    "hero.description": "Computer Science student interested in programming, web development and building modern digital platforms.",
    "hero.viewWork": "View My Work",
    "hero.contact": "Get In Touch",
    "hero.scroll": "Scroll Down",
    "about.tag": "Get To Know Me",
    "about.title": "About",
    "about.heading": "Computer Science Student & Frontend Developer",
    "about.description": "Computer Science student interested in programming, web development and building modern digital platforms.",
    "about.projects": "Projects",
    "about.field": "Field",
    "about.nameLabel": "Name",
    "about.emailLabel": "Email",
    "about.phoneLabel": "Phone",
    "about.locationLabel": "Location",
    "about.location": "Nizhni Novgorod, Russia",
    "about.hire": "Hire Me",
    "edu.tag": "My Background",
    "edu.title": "Education &",
    "edu.degree": "Bachelor of Computer Science",
    "edu.university": "Lobachevsky State University of Nizhni Novgorod",
    "edu.status": "In Progress",
    "edu.desc": "Studying Computer Science with focus on software development, algorithms, and web technologies.",
    "edu.tag1": "Algorithms",
    "edu.tag2": "Web Dev",
    "edu.tag3": "Programming",
    "edu.frontend": "Frontend Development",
    "edu.selfStudy": "Self Study & Online Courses",
    "edu.continuous": "Continuous",
    "edu.frontendDesc": "Learning HTML, CSS, JavaScript, Tailwind CSS, and Firebase through hands-on projects.",
    "skills.tag": "What I Know",
    "skills.title": "My",
    "projects.tag": "My Work",
    "projects.title": "Featured",
    "projects.subtitle": "Here are some of my recent projects. Each one was built to solve a real problem.",
    "projects.viewGithub": "View on GitHub",
    "contact.tag": "Get In Touch",
    "contact.title": "Contact",
    "contact.letsTalk": "Let's talk",
    "contact.description": "Feel free to reach out for collaborations or just a friendly hello.",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.form.name": "Name",
    "contact.form.namePlaceholder": "Your name",
    "contact.form.email": "Email",
    "contact.form.subject": "Subject",
    "contact.form.subjectPlaceholder": "Subject",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Your message...",
    "contact.form.send": "Send Message",
    "contact.form.success": "Message sent successfully!",
    "footer.title": "Frontend Developer · CS Student",
    "footer.copy": "© 2024 Ahmed Hussien Attia. All rights reserved.",
    "footer.built": "Built with",
    "footer.using": "using HTML, CSS, JS & Firebase"
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "عني",
    "nav.education": "التعليم",
    "nav.skills": "المهارات",
    "nav.projects": "المشاريع",
    "nav.contact": "التواصل",
    "nav.admin": "الإدارة",
    "hero.available": "متاح للفرص",
    "hero.greeting": "مرحباً، أنا",
    "hero.iam": "أنا ",
    "hero.description": "طالب علوم حاسوب مهتم بالبرمجة وتطوير الويب وبناء المنصات الرقمية الحديثة.",
    "hero.viewWork": "عرض أعمالي",
    "hero.contact": "تواصل معي",
    "hero.scroll": "اسحب للأسفل",
    "about.tag": "تعرف علي",
    "about.title": "عن",
    "about.heading": "طالب علوم حاسوب ومطور واجهات أمامية",
    "about.description": "طالب علوم حاسوب مهتم بالبرمجة وتطوير الويب وبناء المنصات الرقمية الحديثة.",
    "about.projects": "مشاريع",
    "about.field": "التخصص",
    "about.nameLabel": "الاسم",
    "about.emailLabel": "البريد الإلكتروني",
    "about.phoneLabel": "الهاتف",
    "about.locationLabel": "الموقع",
    "about.location": "نيجني نوفغورود، روسيا",
    "about.hire": "وظفني",
    "edu.tag": "خلفيتي",
    "edu.title": "التعليم و",
    "edu.degree": "بكالوريوس علوم الحاسوب",
    "edu.university": "جامعة لوباتشيفسكي الحكومية في نيجني نوفغورود",
    "edu.status": "جارٍ",
    "edu.desc": "دراسة علوم الحاسوب مع التركيز على تطوير البرمجيات والخوارزميات وتقنيات الويب.",
    "edu.tag1": "الخوارزميات",
    "edu.tag2": "تطوير الويب",
    "edu.tag3": "البرمجة",
    "edu.frontend": "تطوير الواجهات",
    "edu.selfStudy": "التعلم الذاتي والدورات",
    "edu.continuous": "مستمر",
    "edu.frontendDesc": "تعلم HTML وCSS وJavaScript وTailwind CSS وFirebase من خلال مشاريع عملية.",
    "skills.tag": "ما أعرفه",
    "skills.title": "مهاراتي",
    "projects.tag": "أعمالي",
    "projects.title": "مشاريع",
    "projects.subtitle": "هنا بعض من مشاريعي الحديثة. كل منها بُني لحل مشكلة حقيقية.",
    "projects.viewGithub": "عرض على GitHub",
    "contact.tag": "تواصل معي",
    "contact.title": "التواصل",
    "contact.letsTalk": "لنتحدث",
    "contact.description": "لا تتردد في التواصل للتعاون أو مجرد المرحبة.",
    "contact.email": "البريد الإلكتروني",
    "contact.phone": "الهاتف",
    "contact.form.name": "الاسم",
    "contact.form.namePlaceholder": "اسمك",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.subject": "الموضوع",
    "contact.form.subjectPlaceholder": "الموضوع",
    "contact.form.message": "الرسالة",
    "contact.form.messagePlaceholder": "رسالتك...",
    "contact.form.send": "إرسال الرسالة",
    "contact.form.success": "تم إرسال الرسالة بنجاح!",
    "footer.title": "مطور واجهات أمامية · طالب علوم حاسوب",
    "footer.copy": "© 2024 أحمد حسين عطية. جميع الحقوق محفوظة.",
    "footer.built": "صُنع بـ",
    "footer.using": "باستخدام HTML وCSS وJS وFirebase"
  },
  ru: {
    "nav.home": "Главная",
    "nav.about": "Обо мне",
    "nav.education": "Образование",
    "nav.skills": "Навыки",
    "nav.projects": "Проекты",
    "nav.contact": "Контакты",
    "nav.admin": "Админ",
    "hero.available": "Открыт для возможностей",
    "hero.greeting": "Привет, я",
    "hero.iam": "Я ",
    "hero.description": "Студент факультета информатики, интересующийся программированием, веб-разработкой и созданием современных цифровых платформ.",
    "hero.viewWork": "Мои работы",
    "hero.contact": "Связаться",
    "hero.scroll": "Прокрутить вниз",
    "about.tag": "Познакомимся",
    "about.title": "Обо",
    "about.heading": "Студент информатики и Frontend разработчик",
    "about.description": "Студент факультета информатики, интересующийся программированием, веб-разработкой и созданием современных цифровых платформ.",
    "about.projects": "Проекты",
    "about.field": "Область",
    "about.nameLabel": "Имя",
    "about.emailLabel": "Email",
    "about.phoneLabel": "Телефон",
    "about.locationLabel": "Местоположение",
    "about.location": "Нижний Новгород, Россия",
    "about.hire": "Нанять меня",
    "edu.tag": "Моя история",
    "edu.title": "Образование и",
    "edu.degree": "Бакалавр информатики",
    "edu.university": "Нижегородский государственный университет им. Лобачевского",
    "edu.status": "В процессе",
    "edu.desc": "Изучаю информатику с акцентом на разработку ПО, алгоритмы и веб-технологии.",
    "edu.tag1": "Алгоритмы",
    "edu.tag2": "Веб-разработка",
    "edu.tag3": "Программирование",
    "edu.frontend": "Frontend разработка",
    "edu.selfStudy": "Самообучение и онлайн-курсы",
    "edu.continuous": "Непрерывно",
    "edu.frontendDesc": "Изучаю HTML, CSS, JavaScript, Tailwind CSS и Firebase через практические проекты.",
    "skills.tag": "Мои знания",
    "skills.title": "Мои",
    "projects.tag": "Мои работы",
    "projects.title": "Избранные",
    "projects.subtitle": "Вот несколько моих последних проектов. Каждый был создан для решения реальной задачи.",
    "projects.viewGithub": "Смотреть на GitHub",
    "contact.tag": "Связаться",
    "contact.title": "Контакты",
    "contact.letsTalk": "Давайте поговорим",
    "contact.description": "Не стесняйтесь обращаться для сотрудничества или просто поздороваться.",
    "contact.email": "Email",
    "contact.phone": "Телефон",
    "contact.form.name": "Имя",
    "contact.form.namePlaceholder": "Ваше имя",
    "contact.form.email": "Email",
    "contact.form.subject": "Тема",
    "contact.form.subjectPlaceholder": "Тема",
    "contact.form.message": "Сообщение",
    "contact.form.messagePlaceholder": "Ваше сообщение...",
    "contact.form.send": "Отправить сообщение",
    "contact.form.success": "Сообщение успешно отправлено!",
    "footer.title": "Frontend разработчик · Студент информатики",
    "footer.copy": "© 2024 Ahmed Hussien Attia. Все права защищены.",
    "footer.built": "Создано с",
    "footer.using": "используя HTML, CSS, JS и Firebase"
  }
};

// ── State ──
let currentLang = localStorage.getItem('lang') || 'en';
let firebaseDB = null;
let siteData = {
  profile: { ...DEFAULT_PROFILE },
  skills: [...DEFAULT_SKILLS],
  projects: [...DEFAULT_PROJECTS],
  contacts: { ...DEFAULT_CONTACTS },
  translations: { ...TRANSLATIONS }
};

/* ═══════════════════════════════════════════════
   FIREBASE INITIALIZATION — silent background load
   Page content shows immediately from defaults,
   Firebase updates quietly when ready.
   ═══════════════════════════════════════════════ */
function initFirebase() {
  // Don't await — fire and forget so page renders immediately
  _loadFirebaseInBackground();
}

async function _loadFirebaseInBackground() {
  try {
    const { initializeApp, getApps } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js');
    const { getFirestore, collection, getDocs, onSnapshot } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js');

    const apps = getApps();
    const app = apps.length > 0 ? apps[0] : initializeApp(FIREBASE_CONFIG);
    firebaseDB = getFirestore(app);

    // Use realtime listeners — they fire immediately with cached data
    // then again when network data arrives. No await needed.
    setupRealtimeListeners(firebaseDB, { collection, onSnapshot });
  } catch (err) {
    console.log('Firebase background load skipped:', err.message);
    // Default data already rendered — nothing to do
  }
}

// loadAllData removed — using realtime listeners instead for instant page load

function setupRealtimeListeners(db, { collection, onSnapshot }) {
  try {
    // Each listener fires immediately with cached/local data,
    // then again when fresh network data arrives — totally silent.
    onSnapshot(collection(db, 'profile'), (snap) => {
      if (!snap.empty) {
        snap.forEach(doc => { siteData.profile = { ...siteData.profile, ...doc.data() }; });
        renderProfile();
      }
    });

    onSnapshot(collection(db, 'skills'), (snap) => {
      if (!snap.empty) {
        siteData.skills = [];
        snap.forEach(doc => siteData.skills.push({ id: doc.id, ...doc.data() }));
        renderSkills();
      }
    });

    onSnapshot(collection(db, 'projects'), (snap) => {
      if (!snap.empty) {
        siteData.projects = [];
        snap.forEach(doc => siteData.projects.push({ id: doc.id, ...doc.data() }));
        renderProjects();
      }
    });

    onSnapshot(collection(db, 'contacts'), (snap) => {
      if (!snap.empty) {
        snap.forEach(doc => { siteData.contacts = { ...siteData.contacts, ...doc.data() }; });
        renderContacts();
      }
    });

    onSnapshot(collection(db, 'translations'), (snap) => {
      if (!snap.empty) {
        snap.forEach(doc => {
          if (TRANSLATIONS[doc.id]) {
            siteData.translations[doc.id] = { ...TRANSLATIONS[doc.id], ...doc.data() };
          }
        });
        applyTranslations();
      }
    });
  } catch (err) {
    console.log('Realtime listeners not available:', err.message);
  }
}

/* ═══════════════════════════════════════════════
   RENDER FUNCTIONS
   ═══════════════════════════════════════════════ */
function renderAll() {
  renderProfile();
  renderSkills();
  renderProjects();
  renderContacts();
  applyTranslations();
  // No loader to hide — page was already visible
}

function renderProfile() {
  const p = siteData.profile;
  if (!p) return;

  // Name
  const nameEl = document.getElementById('hero-name');
  if (nameEl) nameEl.textContent = p.name || DEFAULT_PROFILE.name;

  const infoName = document.getElementById('info-name');
  if (infoName) infoName.textContent = (p.name || DEFAULT_PROFILE.name).split(' ').slice(0, 2).join(' ');

  // Title
  const titleEl = document.getElementById('hero-title');
  if (titleEl) titleEl.textContent = p.title || DEFAULT_PROFILE.title;

  // Description
  const descEl = document.getElementById('hero-description');
  if (descEl) descEl.textContent = p.description || DEFAULT_PROFILE.description;

  const aboutText = document.getElementById('about-text');
  if (aboutText) aboutText.textContent = p.description || DEFAULT_PROFILE.description;

  // Email
  const emailEl = document.getElementById('info-email');
  if (emailEl) emailEl.textContent = p.email || DEFAULT_PROFILE.email;

  // Phone
  const phoneEl = document.getElementById('info-phone');
  if (phoneEl) phoneEl.textContent = p.phone || DEFAULT_PROFILE.phone;

  // Profile Image
  if (p.imageUrl) {
    const imgs = document.querySelectorAll('#profile-img, #about-img');
    imgs.forEach(img => img.src = p.imageUrl);
  }
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  const skills = siteData.skills.length > 0 ? siteData.skills : DEFAULT_SKILLS;
  grid.innerHTML = '';
  grid.classList.add('stagger-children');

  skills.forEach(skill => {
    const card = document.createElement('div');
    card.className = 'skill-card reveal-on-scroll';
    card.innerHTML = `
      <div class="skill-icon">
        <i class="${skill.icon || 'fas fa-code'}" style="color: ${skill.color || '#a78bfa'}"></i>
      </div>
      <div class="skill-name">${skill.name}</div>
    `;
    grid.appendChild(card);
  });

  // Re-observe new elements
  observeElements();
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const projects = siteData.projects.length > 0 ? siteData.projects : DEFAULT_PROJECTS;
  grid.innerHTML = '';

  projects.forEach((project, idx) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal-on-scroll';
    card.style.animationDelay = `${idx * 0.1}s`;

    const imgHtml = project.imageUrl
      ? `<div class="project-card-img">
           <img src="${project.imageUrl}" alt="${project.title}" loading="lazy"/>
           <div class="project-card-overlay">
             <a href="${project.github}" target="_blank" class="btn-primary text-sm py-2 px-4">
               <i class="fab fa-github me-1"></i> GitHub
             </a>
           </div>
         </div>`
      : `<div class="project-card-img-placeholder">
           <i class="fab fa-github text-4xl text-white/20"></i>
         </div>`;

    card.innerHTML = `
      ${imgHtml}
      <div class="project-card-body">
        <div class="project-card-title">${project.title}</div>
        <div class="project-card-desc">${project.description || 'A web development project built with modern technologies.'}</div>
        <a href="${project.github}" target="_blank" class="project-card-link">
          <i class="fab fa-github"></i>
          <span data-i18n="projects.viewGithub">View on GitHub</span>
          <i class="fas fa-arrow-right ms-auto text-xs opacity-50"></i>
        </a>
      </div>
    `;
    grid.appendChild(card);
  });

  observeElements();
  applyTranslations();
}

function renderContacts() {
  const c = siteData.contacts || DEFAULT_CONTACTS;

  const emailEl = document.getElementById('contact-email');
  if (emailEl) emailEl.textContent = c.email || DEFAULT_CONTACTS.email;

  const phoneEl = document.getElementById('contact-phone');
  if (phoneEl) phoneEl.textContent = c.phone || DEFAULT_CONTACTS.phone;

  const githubEl = document.getElementById('contact-github');
  if (githubEl) {
    const url = c.github || DEFAULT_CONTACTS.github;
    githubEl.textContent = url.replace('https://', '').replace('http://', '');
  }

  // Update href
  const emailLink = document.querySelector('a[href^="mailto"]');
  if (emailLink && c.email) emailLink.href = `mailto:${c.email}`;

  const phoneLink = document.querySelector('a[href^="tel"]');
  if (phoneLink && c.phone) phoneLink.href = `tel:${c.phone}`;

  const githubLink = document.querySelector('#contact-info a[href*="github"]');
  if (githubLink && c.github) githubLink.href = c.github;
}

/* ═══════════════════════════════════════════════
   MULTILINGUAL SYSTEM
   ═══════════════════════════════════════════════ */
function applyTranslations() {
  const t = siteData.translations[currentLang] || TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  // Apply translations to elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  // Apply placeholder translations
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });

  // Set HTML direction
  const isRTL = currentLang === 'ar';
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = currentLang;

  // Update active lang button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

function switchLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyTranslations();
  // Re-render dynamic content with new language
  renderSkills();
  renderProjects();
}

/* ═══════════════════════════════════════════════
   SCROLL ANIMATIONS & NAVBAR
   ═══════════════════════════════════════════════ */
function handleScroll() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-on-scroll:not(.revealed)').forEach(el => {
    observer.observe(el);
  });
}

/* ═══════════════════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════════════════ */
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  let isOpen = false;

  toggle?.addEventListener('click', () => {
    isOpen = !isOpen;
    menu.classList.toggle('mobile-menu-open', isOpen);
    menu.classList.toggle('mobile-menu-closed', !isOpen);
    toggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  menu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      menu.classList.remove('mobile-menu-open');
      menu.classList.add('mobile-menu-closed');
      toggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

/* ═══════════════════════════════════════════════
   CONTACT FORM
   ═══════════════════════════════════════════════ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalHtml = btn.innerHTML;

    // Loading state
    btn.innerHTML = '<span class="spinner inline-block"></span>';
    btn.disabled = true;

    // Simulate sending (or save to Firestore)
    await new Promise(r => setTimeout(r, 1500));

    btn.innerHTML = originalHtml;
    btn.disabled = false;
    form.reset();

    // Show success
    if (successMsg) {
      successMsg.classList.remove('hidden');
      setTimeout(() => successMsg.classList.add('hidden'), 4000);
    }
    showToast('Message sent successfully!', 'success');
  });
}

/* ═══════════════════════════════════════════════
   SMOOTH SCROLL
   ═══════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ═══════════════════════════════════════════════
   TOAST NOTIFICATION
   ═══════════════════════════════════════════════ */
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'times-circle'} toast-icon ${type}"></i>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ═══════════════════════════════════════════════
   PAGE LOADER
   ═══════════════════════════════════════════════ */
function showLoader() {
  // No full-screen loader — show content immediately with default data
  // Firebase will update content silently in the background
}

function hideLoader() {
  // Nothing to hide — page is already visible
}

/* ═══════════════════════════════════════════════
   TYPED TEXT EFFECT
   ═══════════════════════════════════════════════ */
function initTypedEffect() {
  const el = document.getElementById('hero-title');
  if (!el) return;

  const titles = [
    siteData.profile.title || 'Frontend Developer',
    'Web Developer',
    'CS Student',
    'UI Designer'
  ];

  let titleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const current = titles[titleIdx];
    if (isDeleting) {
      el.textContent = current.slice(0, charIdx--);
    } else {
      el.textContent = current.slice(0, charIdx++);
    }

    if (!isDeleting && charIdx > current.length) {
      isDeleting = true;
      setTimeout(type, 1500);
      return;
    }
    if (isDeleting && charIdx < 0) {
      isDeleting = false;
      titleIdx = (titleIdx + 1) % titles.length;
      charIdx = 0;
    }

    setTimeout(type, isDeleting ? 60 : 120);
  }

  setTimeout(type, 1000);
}

/* ═══════════════════════════════════════════════
   INITIALIZATION
   ═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  // ── Step 1: Render default data immediately (no waiting) ──
  renderAll();
  initTypedEffect();
  observeElements();

  // ── Step 2: Language switcher ──
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
  });

  // ── Step 3: Event listeners ──
  window.addEventListener('scroll', handleScroll, { passive: true });
  initMobileMenu();
  initContactForm();
  initSmoothScroll();

  // ── Step 4: Load Firebase silently in background & update if data differs ──
  initFirebase();

  // ── Step 5: Apply saved language ──
  applyTranslations();
});
