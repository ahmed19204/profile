/* ═══════════════════════════════════════════════
   ADMIN DASHBOARD SCRIPT
   Firebase Auth + Firestore + Storage + Full CRUD
   ═══════════════════════════════════════════════ */

// ── Firebase Config ──
// Replace ALL values with your actual Firebase project configuration
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCCpJHGk0iPaaxTM6rS7bmc-Ec3aTJ75ao",
  authDomain: "profile-ef548.firebaseapp.com",
  projectId: "profile-ef548",
  storageBucket: "profile-ef548.firebasestorage.app",
  messagingSenderId: "739444838318",
  appId: "1:739444838318:web:b827470b4eb7a65903c23f",
  measurementId: "G-BV7F7N4PBL"
};

const IS_CONFIGURED = true; // Firebase credentials are configured

// ── Firebase Imports ──
import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getAuth, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import {
  getFirestore, collection, doc, getDocs, addDoc, setDoc,
  updateDoc, deleteDoc, onSnapshot, serverTimestamp, query, orderBy
} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
import {
  getStorage, ref, uploadBytesResumable, getDownloadURL, deleteObject
} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js';

// ── App State ──
let db = null;
let auth = null;
let storage = null;
let currentUser = null;
let isDemo = false;

// Local data store
let appData = {
  profile: {
    name: 'Ahmed Hussien Attia',
    title: 'Frontend Developer',
    description: 'Computer Science student interested in programming, web development and building modern digital platforms.',
    email: 'cardahmed853@gmail.com',
    phone: '+79960122980',
    github: 'https://github.com/ahmed19204',
    imageUrl: '/photo_5_2025-10-15_05-34-07.jpg',
    university: 'Lobachevsky State University (UNN)'
  },
  skills: [
    { id: 's1', name: 'HTML5', icon: 'fab fa-html5', color: '#e34f26' },
    { id: 's2', name: 'CSS3', icon: 'fab fa-css3-alt', color: '#264de4' },
    { id: 's3', name: 'JavaScript', icon: 'fab fa-js-square', color: '#f7df1e' },
    { id: 's4', name: 'Tailwind CSS', icon: 'fas fa-wind', color: '#38bdf8' },
    { id: 's5', name: 'Firebase', icon: 'fas fa-fire', color: '#ffca28' },
    { id: 's6', name: 'GitHub', icon: 'fab fa-github', color: '#ffffff' },
    { id: 's7', name: 'React', icon: 'fab fa-react', color: '#61dafb' },
    { id: 's8', name: 'Python', icon: 'fab fa-python', color: '#3776ab' },
    { id: 's9', name: 'SQL', icon: 'fas fa-database', color: '#f97316' },
    { id: 's10', name: 'Git', icon: 'fas fa-code-branch', color: '#f05032' }
  ],
  projects: [
    { id: 'p1', title: 'FitLife', description: 'A fitness tracking web application.', github: 'https://github.com/ahmed19204/fitlife', imageUrl: '' },
    { id: 'p2', title: 'Sandy', description: 'A creative web project with modern UI.', github: 'https://github.com/ahmed19204/sandy', imageUrl: '' },
    { id: 'p3', title: 'Eltorky', description: 'A full-featured web platform.', github: 'https://github.com/ahmed19204/eltorky', imageUrl: '' },
    { id: 'p4', title: 'VIP Center', description: 'Premium services center website.', github: 'https://github.com/ahmed19204/vip-center', imageUrl: '' },
    { id: 'p5', title: 'Final VIP', description: 'Advanced VIP platform.', github: 'https://github.com/ahmed19204/final-vip', imageUrl: '' }
  ],
  contacts: { email: 'cardahmed853@gmail.com', phone: '+79960122980', github: 'https://github.com/ahmed19204' },
  translations: {
    en: {},
    ar: {},
    ru: {}
  }
};

const TRANS_KEYS = {
  'Navigation': ['nav.home','nav.about','nav.education','nav.skills','nav.projects','nav.contact'],
  'Hero Section': ['hero.available','hero.greeting','hero.iam','hero.description','hero.viewWork','hero.contact'],
  'About Section': ['about.tag','about.heading','about.description','about.location','about.hire'],
  'Skills Section': ['skills.tag'],
  'Projects Section': ['projects.tag','projects.subtitle','projects.viewGithub'],
  'Contact Section': ['contact.tag','contact.letsTalk','contact.description','contact.form.send','contact.form.success'],
  'Footer': ['footer.title','footer.copy','footer.built','footer.using']
};

const DEFAULT_TRANSLATIONS = {
  en: {
    'nav.home':'Home','nav.about':'About','nav.education':'Education',
    'nav.skills':'Skills','nav.projects':'Projects','nav.contact':'Contact',
    'hero.available':'Available for opportunities','hero.greeting':"Hi, I'm",
    'hero.iam':'I am a ','hero.description':'Computer Science student interested in programming, web development and building modern digital platforms.',
    'hero.viewWork':'View My Work','hero.contact':'Get In Touch',
    'about.tag':'Get To Know Me','about.heading':'Computer Science Student & Frontend Developer',
    'about.description':'Computer Science student interested in programming, web development.',
    'about.location':'Nizhni Novgorod, Russia','about.hire':'Hire Me',
    'skills.tag':'What I Know','projects.tag':'My Work',
    'projects.subtitle':'Here are some of my recent projects.',
    'projects.viewGithub':'View on GitHub',
    'contact.tag':'Get In Touch','contact.letsTalk':"Let's talk",
    'contact.description':'Feel free to reach out for collaborations.',
    'contact.form.send':'Send Message','contact.form.success':'Message sent successfully!',
    'footer.title':'Frontend Developer · CS Student',
    'footer.copy':'© 2024 Ahmed Hussien Attia. All rights reserved.',
    'footer.built':'Built with','footer.using':'using HTML, CSS, JS & Firebase'
  },
  ar: {
    'nav.home':'الرئيسية','nav.about':'عني','nav.education':'التعليم',
    'nav.skills':'المهارات','nav.projects':'المشاريع','nav.contact':'التواصل',
    'hero.available':'متاح للفرص','hero.greeting':'مرحباً، أنا',
    'hero.iam':'أنا ','hero.description':'طالب علوم حاسوب مهتم بالبرمجة وتطوير الويب.',
    'hero.viewWork':'عرض أعمالي','hero.contact':'تواصل معي',
    'about.tag':'تعرف علي','about.heading':'طالب علوم حاسوب ومطور واجهات أمامية',
    'about.description':'طالب علوم حاسوب مهتم بالبرمجة وتطوير الويب.',
    'about.location':'نيجني نوفغورود، روسيا','about.hire':'وظفني',
    'skills.tag':'ما أعرفه','projects.tag':'أعمالي',
    'projects.subtitle':'هنا بعض من مشاريعي الحديثة.',
    'projects.viewGithub':'عرض على GitHub',
    'contact.tag':'تواصل معي','contact.letsTalk':'لنتحدث',
    'contact.description':'لا تتردد في التواصل للتعاون.',
    'contact.form.send':'إرسال الرسالة','contact.form.success':'تم إرسال الرسالة بنجاح!',
    'footer.title':'مطور واجهات أمامية · طالب علوم حاسوب',
    'footer.copy':'© 2024 أحمد حسين عطية. جميع الحقوق محفوظة.',
    'footer.built':'صُنع بـ','footer.using':'باستخدام HTML وCSS وJS وFirebase'
  },
  ru: {
    'nav.home':'Главная','nav.about':'Обо мне','nav.education':'Образование',
    'nav.skills':'Навыки','nav.projects':'Проекты','nav.contact':'Контакты',
    'hero.available':'Открыт для возможностей','hero.greeting':'Привет, я',
    'hero.iam':'Я ','hero.description':'Студент факультета информатики, интересующийся программированием.',
    'hero.viewWork':'Мои работы','hero.contact':'Связаться',
    'about.tag':'Познакомимся','about.heading':'Студент информатики и Frontend разработчик',
    'about.description':'Студент факультета информатики, интересующийся программированием.',
    'about.location':'Нижний Новгород, Россия','about.hire':'Нанять меня',
    'skills.tag':'Мои знания','projects.tag':'Мои работы',
    'projects.subtitle':'Вот несколько моих последних проектов.',
    'projects.viewGithub':'Смотреть на GitHub',
    'contact.tag':'Связаться','contact.letsTalk':'Давайте поговорим',
    'contact.description':'Не стесняйтесь обращаться для сотрудничества.',
    'contact.form.send':'Отправить сообщение','contact.form.success':'Сообщение успешно отправлено!',
    'footer.title':'Frontend разработчик · Студент информатики',
    'footer.copy':'© 2024 Ahmed Hussien Attia. Все права защищены.',
    'footer.built':'Создано с','footer.using':'используя HTML, CSS, JS и Firebase'
  }
};

/* ═══════════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════════ */
async function init() {
  // Check demo mode
  isDemo = !IS_CONFIGURED && sessionStorage.getItem('adminDemo') === 'true';

  if (!IS_CONFIGURED && !isDemo) {
    // Not configured and no demo session → redirect to login
    window.location.href = 'login.html';
    return;
  }

  if (IS_CONFIGURED) {
    try {
      const apps = getApps();
      const app = apps.length > 0 ? apps[0] : initializeApp(FIREBASE_CONFIG);
      auth = getAuth(app);
      db = getFirestore(app);
      storage = getStorage(app);

      // Auth state check
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          currentUser = user;
          setupUserUI(user);
          await loadAllData();
          initDashboard();
        } else {
          window.location.href = 'login.html';
        }
      });
    } catch (err) {
      console.error('Firebase init error:', err);
      fallbackInit();
    }
  } else {
    // Demo mode
    setupDemoUI();
    initDashboard();
  }
}

function setupUserUI(user) {
  const emailDisplay = document.getElementById('header-user-email');
  const userNameDisplay = document.getElementById('user-name-display');
  const userAvatar = document.getElementById('user-avatar');

  if (emailDisplay) emailDisplay.textContent = user.email || 'Admin';
  if (userNameDisplay) userNameDisplay.textContent = user.email?.split('@')[0] || 'Admin';
  if (userAvatar) userAvatar.textContent = (user.email || 'A')[0].toUpperCase();
}

function setupDemoUI() {
  const email = sessionStorage.getItem('adminEmail') || 'admin@demo.com';
  const emailDisplay = document.getElementById('header-user-email');
  const userNameDisplay = document.getElementById('user-name-display');
  const userAvatar = document.getElementById('user-avatar');
  const firebaseStatus = document.getElementById('dash-firebase-status');

  if (emailDisplay) emailDisplay.textContent = email;
  if (userNameDisplay) userNameDisplay.textContent = email.split('@')[0];
  if (userAvatar) userAvatar.textContent = email[0].toUpperCase();
  if (firebaseStatus) {
    firebaseStatus.textContent = 'Demo Mode';
    firebaseStatus.className = 'text-orange-400';
  }
}

function fallbackInit() {
  isDemo = true;
  setupDemoUI();
  initDashboard();
}

/* ═══════════════════════════════════════════════
   FIREBASE DATA OPERATIONS
   ═══════════════════════════════════════════════ */
async function loadAllData() {
  if (!db) return;

  try {
    // Load profile
    const profileSnap = await getDocs(collection(db, 'profile'));
    if (!profileSnap.empty) {
      profileSnap.forEach(d => { appData.profile = { ...appData.profile, id: d.id, ...d.data() }; });
    } else {
      // Seed profile
      await setDoc(doc(db, 'profile', 'main'), appData.profile);
    }

    // Load skills
    const skillsSnap = await getDocs(query(collection(db, 'skills'), orderBy('createdAt', 'asc')));
    if (!skillsSnap.empty) {
      appData.skills = [];
      skillsSnap.forEach(d => appData.skills.push({ id: d.id, ...d.data() }));
    } else {
      // Seed skills
      for (const skill of appData.skills) {
        const { id, ...skillData } = skill;
        await addDoc(collection(db, 'skills'), { ...skillData, createdAt: serverTimestamp() });
      }
    }

    // Load projects
    const projectsSnap = await getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'asc')));
    if (!projectsSnap.empty) {
      appData.projects = [];
      projectsSnap.forEach(d => appData.projects.push({ id: d.id, ...d.data() }));
    } else {
      // Seed projects
      for (const proj of appData.projects) {
        const { id, ...projData } = proj;
        await addDoc(collection(db, 'projects'), { ...projData, createdAt: serverTimestamp() });
      }
    }

    // Load contacts
    const contactsSnap = await getDocs(collection(db, 'contacts'));
    if (!contactsSnap.empty) {
      contactsSnap.forEach(d => { appData.contacts = { ...appData.contacts, ...d.data() }; });
    } else {
      await setDoc(doc(db, 'contacts', 'main'), appData.contacts);
    }

    // Load translations
    for (const lang of ['en', 'ar', 'ru']) {
      const transSnap = await getDocs(collection(db, `translations`));
      if (!transSnap.empty) {
        transSnap.forEach(d => {
          if (d.id === lang) appData.translations[lang] = { ...DEFAULT_TRANSLATIONS[lang], ...d.data() };
        });
      }
    }

    // Update firebase status
    const statusEl = document.getElementById('dash-firebase-status');
    if (statusEl) { statusEl.textContent = 'Connected ✓'; statusEl.className = 'text-green-400'; }

  } catch (err) {
    console.error('Error loading data:', err);
    showToast('Error loading data from Firebase', 'error');
  }
}

// ── Firestore Helpers ──
async function saveToFirestore(collectionName, docId, data) {
  if (!db) return false;
  try {
    if (docId) {
      await setDoc(doc(db, collectionName, docId), { ...data, updatedAt: serverTimestamp() }, { merge: true });
    } else {
      await addDoc(collection(db, collectionName), { ...data, createdAt: serverTimestamp() });
    }
    return true;
  } catch (err) {
    console.error('Firestore save error:', err);
    showToast(`Save failed: ${err.message}`, 'error');
    return false;
  }
}

async function deleteFromFirestore(collectionName, docId) {
  if (!db) return false;
  try {
    await deleteDoc(doc(db, collectionName, docId));
    return true;
  } catch (err) {
    console.error('Firestore delete error:', err);
    showToast(`Delete failed: ${err.message}`, 'error');
    return false;
  }
}

async function addToFirestore(collectionName, data) {
  if (!db) return null;
  try {
    const docRef = await addDoc(collection(db, collectionName), { ...data, createdAt: serverTimestamp() });
    return docRef.id;
  } catch (err) {
    console.error('Firestore add error:', err);
    showToast(`Add failed: ${err.message}`, 'error');
    return null;
  }
}

// ── Storage Upload ──
async function uploadImage(file, path) {
  if (!storage) {
    // Demo: return object URL
    return URL.createObjectURL(file);
  }
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        const bar = document.getElementById('upload-progress-bar');
        const text = document.getElementById('upload-progress-text');
        if (bar) bar.style.width = `${progress}%`;
        if (text) text.textContent = `Uploading... ${Math.round(progress)}%`;
      },
      (err) => reject(err),
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(url);
      }
    );
  });
}

/* ═══════════════════════════════════════════════
   DASHBOARD INITIALIZATION
   ═══════════════════════════════════════════════ */
function initDashboard() {
  // Hide page loader
  setTimeout(() => {
    const loader = document.getElementById('page-loading');
    if (loader) loader.classList.add('hidden');
    setTimeout(() => { if (loader) loader.remove(); }, 500);
  }, 800);

  // Setup navigation
  document.querySelectorAll('.nav-item[data-panel]').forEach(item => {
    item.addEventListener('click', () => switchPanel(item.dataset.panel));
  });

  // Sidebar toggle
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const mainArea = document.getElementById('main-area');
  const overlay = document.getElementById('sidebar-overlay');
  let sidebarOpen = true;
  const isMobile = () => window.innerWidth < 768;

  sidebarToggle?.addEventListener('click', () => {
    if (isMobile()) {
      sidebar.classList.toggle('mobile-open');
      overlay.classList.toggle('show');
    } else {
      sidebarOpen = !sidebarOpen;
      sidebar.classList.toggle('collapsed', !sidebarOpen);
      mainArea.classList.toggle('expanded', !sidebarOpen);
    }
  });

  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('show');
  });

  // Logout
  document.getElementById('logout-btn')?.addEventListener('click', handleLogout);

  // Init all panels
  initProfilePanel();
  initAboutPanel();
  initSkillsPanel();
  initProjectsPanel();
  initContactPanel();
  initTranslationsPanel();

  // Update dashboard stats
  updateDashboardStats();

  // Profile image upload
  initProfileImageUpload();
  initProjectImageUpload();

  // Update profile summary
  const dashName = document.getElementById('dash-name');
  const dashTitle = document.getElementById('dash-title');
  if (dashName) dashName.textContent = appData.profile.name;
  if (dashTitle) dashTitle.textContent = appData.profile.title;
}

function switchPanel(panelName) {
  const title = { dashboard: 'Dashboard', profile: 'Profile', about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact', translations: 'Translations' };

  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));

  const panel = document.getElementById(`panel-${panelName}`);
  if (panel) panel.classList.add('active');

  document.querySelectorAll(`.nav-item[data-panel="${panelName}"]`).forEach(i => i.classList.add('active'));

  const pageTitle = document.getElementById('page-title');
  if (pageTitle) pageTitle.textContent = title[panelName] || panelName;

  // Close mobile sidebar
  document.getElementById('sidebar')?.classList.remove('mobile-open');
  document.getElementById('sidebar-overlay')?.classList.remove('show');
}

function updateDashboardStats() {
  const skillStat = document.getElementById('stat-skills');
  const projStat = document.getElementById('stat-projects');
  if (skillStat) skillStat.textContent = appData.skills.length;
  if (projStat) projStat.textContent = appData.projects.length;
}

/* ═══════════════════════════════════════════════
   PROFILE PANEL
   ═══════════════════════════════════════════════ */
function initProfilePanel() {
  const p = appData.profile;
  setVal('profile-name', p.name);
  setVal('profile-title', p.title);
  setVal('profile-email', p.email);
  setVal('profile-phone', p.phone);
  setVal('profile-github', p.github);
  setVal('profile-university', p.university || '');
  setVal('profile-description', p.description);

  const preview = document.getElementById('profile-img-preview');
  if (preview && p.imageUrl) {
    preview.src = p.imageUrl;
    preview.classList.add('show');
  }

  document.getElementById('save-profile-btn')?.addEventListener('click', saveProfile);
}

async function saveProfile() {
  const btn = document.getElementById('save-profile-btn');
  const spinner = document.getElementById('save-profile-spinner');
  setButtonLoading(btn, spinner, true);

  const data = {
    name: getVal('profile-name'),
    title: getVal('profile-title'),
    email: getVal('profile-email'),
    phone: getVal('profile-phone'),
    github: getVal('profile-github'),
    university: getVal('profile-university'),
    description: getVal('profile-description')
  };

  // Handle image upload if a new file was selected
  const fileInput = document.getElementById('profile-img-input');
  if (fileInput?.files[0]) {
    try {
      document.getElementById('upload-progress')?.classList.remove('hidden');
      const imageUrl = await uploadImage(fileInput.files[0], `profile/main_${Date.now()}.jpg`);
      data.imageUrl = imageUrl;
      document.getElementById('upload-progress')?.classList.add('hidden');
    } catch (err) {
      showToast('Image upload failed', 'error');
      setButtonLoading(btn, spinner, false);
      return;
    }
  }

  // Update local state
  appData.profile = { ...appData.profile, ...data };

  // Save to Firestore
  if (db) {
    const profileId = appData.profile.id || 'main';
    await saveToFirestore('profile', profileId, data);
  }

  setButtonLoading(btn, spinner, false);
  showToast('Profile saved successfully!', 'success');

  // Update dashboard summary
  const dashName = document.getElementById('dash-name');
  const dashTitle = document.getElementById('dash-title');
  if (dashName) dashName.textContent = data.name;
  if (dashTitle) dashTitle.textContent = data.title;
}

function initProfileImageUpload() {
  const input = document.getElementById('profile-img-input');
  const preview = document.getElementById('profile-img-preview');

  input?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image must be under 5MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      preview.src = ev.target.result;
      preview.classList.add('show');
    };
    reader.readAsDataURL(file);
  });

  // Drag and drop
  const zone = document.getElementById('profile-upload-zone');
  zone?.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('dragover'); });
  zone?.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone?.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file && input) {
      const dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
      input.dispatchEvent(new Event('change'));
    }
  });
}

/* ═══════════════════════════════════════════════
   ABOUT PANEL
   ═══════════════════════════════════════════════ */
function initAboutPanel() {
  const p = appData.profile;
  setVal('about-text-en', appData.translations.en['about.description'] || p.description || '');
  setVal('about-text-ar', appData.translations.ar['about.description'] || '');
  setVal('about-text-ru', appData.translations.ru['about.description'] || '');

  document.getElementById('save-about-btn')?.addEventListener('click', saveAbout);
}

async function saveAbout() {
  const btn = document.getElementById('save-about-btn');
  setButtonLoading(btn, null, true, 'Saving...');

  const descEn = getVal('about-text-en');
  const descAr = getVal('about-text-ar');
  const descRu = getVal('about-text-ru');

  // Update local
  appData.translations.en['about.description'] = descEn;
  appData.translations.ar['about.description'] = descAr;
  appData.translations.ru['about.description'] = descRu;
  appData.profile.description = descEn;

  if (db) {
    await saveToFirestore('profile', appData.profile.id || 'main', { description: descEn });
    await saveToFirestore('translations', 'en', { 'about.description': descEn });
    await saveToFirestore('translations', 'ar', { 'about.description': descAr });
    await saveToFirestore('translations', 'ru', { 'about.description': descRu });
  }

  setButtonLoading(btn, null, false, 'Save');
  showToast('About section saved!', 'success');
}

/* ═══════════════════════════════════════════════
   SKILLS PANEL
   ═══════════════════════════════════════════════ */
function initSkillsPanel() {
  renderSkillsList();
  document.getElementById('add-skill-btn')?.addEventListener('click', () => openSkillModal());
  document.getElementById('save-skill-btn')?.addEventListener('click', saveSkill);
}

function renderSkillsList() {
  const list = document.getElementById('skills-list');
  if (!list) return;

  list.innerHTML = '';
  appData.skills.forEach(skill => {
    const item = document.createElement('div');
    item.className = 'skill-item';
    item.id = `skill-item-${skill.id}`;
    item.innerHTML = `
      <div class="skill-icon-preview">
        <i class="${skill.icon || 'fas fa-code'}" style="color:${skill.color || '#a78bfa'};font-size:1rem;"></i>
      </div>
      <div style="flex:1;">
        <div style="font-size:0.875rem;font-weight:600;color:white;">${skill.name}</div>
        <div style="font-size:0.75rem;color:rgba(255,255,255,0.3);font-family:monospace;">${skill.icon || ''}</div>
      </div>
      <div style="display:flex;align-items:center;gap:0.5rem;">
        <div style="width:20px;height:20px;border-radius:4px;background:${skill.color || '#7c3aed'};border:1px solid rgba(255,255,255,0.1);"></div>
        <button class="btn btn-edit btn-sm" onclick="openSkillModal('${skill.id}')">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn btn-delete btn-sm" onclick="confirmDelete('skill','${skill.id}','${skill.name}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;
    list.appendChild(item);
  });

  updateDashboardStats();
}

function openSkillModal(editId = null) {
  const modal = document.getElementById('skill-modal');
  const title = document.getElementById('skill-modal-title');
  const nameInput = document.getElementById('skill-name-input');
  const iconInput = document.getElementById('skill-icon-input');
  const colorInput = document.getElementById('skill-color-input');
  const editIdInput = document.getElementById('skill-edit-id');

  if (editId) {
    const skill = appData.skills.find(s => s.id === editId);
    if (skill) {
      title.textContent = 'Edit Skill';
      nameInput.value = skill.name || '';
      iconInput.value = skill.icon || '';
      colorInput.value = skill.color || '#7c3aed';
      editIdInput.value = editId;
    }
  } else {
    title.textContent = 'Add Skill';
    nameInput.value = '';
    iconInput.value = '';
    colorInput.value = '#7c3aed';
    editIdInput.value = '';
  }

  modal.classList.add('show');
  nameInput.focus();
}

async function saveSkill() {
  const name = getVal('skill-name-input');
  const icon = getVal('skill-icon-input');
  const color = getVal('skill-color-input');
  const editId = getVal('skill-edit-id');

  if (!name.trim()) {
    showToast('Skill name is required', 'error');
    return;
  }

  const btn = document.getElementById('save-skill-btn');
  setButtonLoading(btn, null, true, 'Saving...');

  if (editId) {
    // Update
    const idx = appData.skills.findIndex(s => s.id === editId);
    if (idx > -1) {
      appData.skills[idx] = { ...appData.skills[idx], name, icon, color };
      if (db) await saveToFirestore('skills', editId, { name, icon, color });
    }
    showToast('Skill updated!', 'success');
  } else {
    // Add
    const newId = `s${Date.now()}`;
    const newSkill = { id: newId, name, icon, color };
    appData.skills.push(newSkill);

    if (db) {
      const docId = await addToFirestore('skills', { name, icon, color });
      if (docId) newSkill.id = docId;
    }
    showToast('Skill added!', 'success');
  }

  setButtonLoading(btn, null, false, 'Save Skill');
  renderSkillsList();
  closeModal('skill-modal');
}

/* ═══════════════════════════════════════════════
   PROJECTS PANEL
   ═══════════════════════════════════════════════ */
function initProjectsPanel() {
  renderProjectsTable();
  document.getElementById('add-project-btn')?.addEventListener('click', () => openProjectModal());
  document.getElementById('save-project-btn')?.addEventListener('click', saveProject);
}

function renderProjectsTable() {
  const tbody = document.getElementById('projects-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  appData.projects.forEach(proj => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div style="display:flex;align-items:center;gap:0.75rem;">
          ${proj.imageUrl
            ? `<img src="${proj.imageUrl}" style="width:40px;height:30px;object-fit:cover;border-radius:6px;border:1px solid rgba(255,255,255,0.1);" alt="${proj.title}"/>`
            : `<div style="width:40px;height:30px;background:rgba(124,58,237,0.15);border-radius:6px;display:flex;align-items:center;justify-content:center;"><i class="fab fa-github" style="color:rgba(255,255,255,0.3);font-size:0.85rem;"></i></div>`
          }
          <span style="font-weight:600;color:white;">${proj.title}</span>
        </div>
      </td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:rgba(255,255,255,0.5);font-size:0.8rem;">${proj.description || '—'}</td>
      <td>
        <a href="${proj.github}" target="_blank" style="color:#a78bfa;font-size:0.8rem;text-decoration:none;">
          <i class="fab fa-github me-1"></i>
          ${proj.github?.replace('https://github.com/', '@') || '—'}
        </a>
      </td>
      <td style="text-align:right;">
        <div style="display:flex;gap:0.4rem;justify-content:flex-end;">
          <button class="btn btn-edit btn-sm" onclick="openProjectModal('${proj.id}')">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn btn-delete btn-sm" onclick="confirmDelete('project','${proj.id}','${proj.title}')">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  updateDashboardStats();
}

function openProjectModal(editId = null) {
  const modal = document.getElementById('project-modal');
  const titleEl = document.getElementById('project-modal-title');
  const editIdInput = document.getElementById('proj-edit-id');
  const imgPreview = document.getElementById('proj-img-preview');

  if (editId) {
    const proj = appData.projects.find(p => p.id === editId);
    if (proj) {
      titleEl.textContent = 'Edit Project';
      setVal('proj-title-input', proj.title || '');
      setVal('proj-desc-input', proj.description || '');
      setVal('proj-github-input', proj.github || '');
      setVal('proj-img-url-input', proj.imageUrl || '');
      editIdInput.value = editId;

      if (proj.imageUrl && imgPreview) {
        imgPreview.src = proj.imageUrl;
        imgPreview.classList.add('show');
      }
    }
  } else {
    titleEl.textContent = 'Add Project';
    setVal('proj-title-input', '');
    setVal('proj-desc-input', '');
    setVal('proj-github-input', '');
    setVal('proj-img-url-input', '');
    editIdInput.value = '';
    if (imgPreview) imgPreview.classList.remove('show');
  }

  modal.classList.add('show');
  document.getElementById('proj-title-input')?.focus();
}

function initProjectImageUpload() {
  const input = document.getElementById('proj-img-input');
  const preview = document.getElementById('proj-img-preview');
  const urlInput = document.getElementById('proj-img-url-input');

  input?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (preview) { preview.src = ev.target.result; preview.classList.add('show'); }
      if (urlInput) urlInput.value = '';
    };
    reader.readAsDataURL(file);
  });

  urlInput?.addEventListener('input', () => {
    const url = urlInput.value.trim();
    if (url && preview) {
      preview.src = url;
      preview.classList.add('show');
    }
  });
}

async function saveProject() {
  const title = getVal('proj-title-input');
  const description = getVal('proj-desc-input');
  const github = getVal('proj-github-input');
  let imageUrl = getVal('proj-img-url-input');
  const editId = getVal('proj-edit-id');

  if (!title.trim()) {
    showToast('Project title is required', 'error');
    return;
  }

  const btn = document.getElementById('save-project-btn');
  setButtonLoading(btn, null, true, 'Saving...');

  // Handle image file upload
  const fileInput = document.getElementById('proj-img-input');
  if (fileInput?.files[0] && storage) {
    try {
      imageUrl = await uploadImage(fileInput.files[0], `projects/${Date.now()}_${fileInput.files[0].name}`);
    } catch (err) {
      showToast('Image upload failed', 'error');
    }
  } else if (fileInput?.files[0]) {
    imageUrl = URL.createObjectURL(fileInput.files[0]);
  }

  const projectData = { title, description, github, imageUrl };

  if (editId) {
    const idx = appData.projects.findIndex(p => p.id === editId);
    if (idx > -1) {
      appData.projects[idx] = { ...appData.projects[idx], ...projectData };
      if (db) await saveToFirestore('projects', editId, projectData);
    }
    showToast('Project updated!', 'success');
  } else {
    const newId = `p${Date.now()}`;
    const newProj = { id: newId, ...projectData };
    appData.projects.push(newProj);

    if (db) {
      const docId = await addToFirestore('projects', projectData);
      if (docId) newProj.id = docId;
    }
    showToast('Project added!', 'success');
  }

  setButtonLoading(btn, null, false, 'Save Project');
  renderProjectsTable();
  closeModal('project-modal');
}

/* ═══════════════════════════════════════════════
   CONTACT PANEL
   ═══════════════════════════════════════════════ */
function initContactPanel() {
  const c = appData.contacts;
  setVal('contact-email-field', c.email || '');
  setVal('contact-phone-field', c.phone || '');
  setVal('contact-github-field', c.github || '');

  document.getElementById('save-contact-btn')?.addEventListener('click', saveContact);
}

async function saveContact() {
  const btn = document.getElementById('save-contact-btn');
  setButtonLoading(btn, null, true, 'Saving...');

  const data = {
    email: getVal('contact-email-field'),
    phone: getVal('contact-phone-field'),
    github: getVal('contact-github-field')
  };

  appData.contacts = data;

  if (db) await saveToFirestore('contacts', 'main', data);

  setButtonLoading(btn, null, false, 'Save');
  showToast('Contact info saved!', 'success');
}

/* ═══════════════════════════════════════════════
   TRANSLATIONS PANEL
   ═══════════════════════════════════════════════ */
let currentTransLang = 'en';

function initTranslationsPanel() {
  renderTransEditor(currentTransLang);

  document.querySelectorAll('.lang-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lang-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentTransLang = tab.dataset.langTab;
      renderTransEditor(currentTransLang);
    });
  });

  document.getElementById('save-trans-btn')?.addEventListener('click', saveTranslations);
}

function renderTransEditor(lang) {
  const container = document.getElementById('trans-editor');
  if (!container) return;

  const translations = appData.translations[lang] || DEFAULT_TRANSLATIONS[lang] || {};
  container.innerHTML = '';

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  Object.entries(TRANS_KEYS).forEach(([section, keys]) => {
    const sec = document.createElement('div');
    sec.className = 'trans-section';
    sec.innerHTML = `
      <div class="trans-section-title">
        <i class="fas fa-tag" style="color:#a78bfa;font-size:0.75rem;"></i>
        ${section}
      </div>
    `;

    keys.forEach(key => {
      const row = document.createElement('div');
      row.className = 'trans-row';
      row.innerHTML = `
        <div class="trans-key">${key}</div>
        <input type="text" class="field-input" data-trans-key="${key}" data-trans-lang="${lang}"
          value="${translations[key] || DEFAULT_TRANSLATIONS[lang]?.[key] || ''}"
          style="font-size:0.8rem;padding:0.5rem 0.75rem;" dir="${dir}"/>
      `;
      sec.appendChild(row);
    });

    container.appendChild(sec);
  });
}

async function saveTranslations() {
  const btn = document.getElementById('save-trans-btn');
  setButtonLoading(btn, null, true, 'Saving...');

  // Collect all visible inputs
  document.querySelectorAll('[data-trans-key]').forEach(input => {
    const key = input.dataset.transKey;
    const lang = input.dataset.transLang;
    if (!appData.translations[lang]) appData.translations[lang] = {};
    appData.translations[lang][key] = input.value;
  });

  // Save to Firestore
  if (db) {
    for (const lang of ['en', 'ar', 'ru']) {
      if (appData.translations[lang]) {
        await saveToFirestore('translations', lang, appData.translations[lang]);
      }
    }
  }

  setButtonLoading(btn, null, false, 'Save All');
  showToast('Translations saved!', 'success');
}

/* ═══════════════════════════════════════════════
   DELETE CONFIRMATION
   ═══════════════════════════════════════════════ */
function confirmDelete(type, id, name) {
  const modal = document.getElementById('confirm-modal');
  const text = document.getElementById('confirm-text');
  const yesBtn = document.getElementById('confirm-yes-btn');

  if (text) text.textContent = `Are you sure you want to delete "${name}"? This action cannot be undone.`;

  // Remove old listener
  const newYesBtn = yesBtn.cloneNode(true);
  yesBtn.parentNode.replaceChild(newYesBtn, yesBtn);

  newYesBtn.addEventListener('click', async () => {
    closeModal('confirm-modal');
    await executeDelete(type, id, name);
  });

  modal.classList.add('show');
}

async function executeDelete(type, id, name) {
  if (type === 'skill') {
    appData.skills = appData.skills.filter(s => s.id !== id);
    if (db) await deleteFromFirestore('skills', id);
    renderSkillsList();
    showToast(`Skill "${name}" deleted`, 'info');
  } else if (type === 'project') {
    appData.projects = appData.projects.filter(p => p.id !== id);
    if (db) await deleteFromFirestore('projects', id);
    renderProjectsTable();
    showToast(`Project "${name}" deleted`, 'info');
  }
}

/* ═══════════════════════════════════════════════
   LOGOUT
   ═══════════════════════════════════════════════ */
async function handleLogout() {
  if (auth) {
    try {
      await signOut(auth);
    } catch (err) {
      console.log('Logout error:', err);
    }
  }
  sessionStorage.removeItem('adminDemo');
  sessionStorage.removeItem('adminEmail');
  window.location.href = 'login.html';
}

/* ═══════════════════════════════════════════════
   UI HELPERS
   ═══════════════════════════════════════════════ */
function getVal(id) {
  return document.getElementById(id)?.value || '';
}

function setVal(id, value) {
  const el = document.getElementById(id);
  if (el) el.value = value || '';
}

function setButtonLoading(btn, spinner, loading, text = null) {
  if (!btn) return;
  btn.disabled = loading;
  if (spinner) spinner.classList.toggle('hidden', !loading);
  if (text) {
    const textEl = btn.querySelector('span:not(.spinner)');
    if (textEl) textEl.textContent = loading ? 'Saving...' : text;
  }
  if (loading) {
    btn.style.opacity = '0.7';
  } else {
    btn.style.opacity = '1';
  }
}

function openModal(id) {
  document.getElementById(id)?.classList.add('show');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('show');
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('show');
  });
});

// ESC key closes modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
  }
});

/* ═══════════════════════════════════════════════
   TOAST NOTIFICATION
   ═══════════════════════════════════════════════ */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: 'check-circle', error: 'times-circle', info: 'info-circle' };
  const colors = { success: '#22c55e', error: '#ef4444', info: '#a78bfa' };

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `
    <i class="fas fa-${icons[type] || icons.info}" style="color:${colors[type] || colors.info};flex-shrink:0;"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// Make functions available globally for onclick handlers
window.openSkillModal = openSkillModal;
window.openProjectModal = openProjectModal;
window.confirmDelete = confirmDelete;
window.closeModal = closeModal;
window.switchPanel = switchPanel;

// ── Start ──
init();
