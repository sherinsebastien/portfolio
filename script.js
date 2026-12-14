/**
 * ============================================================================
 * PORTFOLIO INTERACTIVITY, CRUD & DYNAMIC RENDERING
 * ============================================================================
 */

const STORAGE_KEYS = {
  skills: "sherin_v2_skills",
  projects: "sherin_v2_projects",
  achievements: "sherin_v2_achievements",
  certificates: "sherin_v2_certificates"
};

function getStoredItems(key, defaultItems) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultItems;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : defaultItems;
  } catch {
    return defaultItems;
  }
}

function saveItems(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (err) {
    console.warn("Could not save to localStorage:", err);
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

/* ==========================================================================
   Render Functions
   ========================================================================== */
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  const skills = getStoredItems(STORAGE_KEYS.skills, PORTFOLIO_DATA.skills);
  grid.innerHTML = skills
    .map(
      (skill) => `
      <article class="skill-card reveal visible">
        <div class="skill-header">
          <div class="skill-icon"><i class="${escapeHtml(skill.icon || "fa-solid fa-code")}"></i></div>
          <div>
            <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
            <span class="skill-category">${escapeHtml(skill.category)}</span>
          </div>
        </div>
        <p class="skill-desc">${escapeHtml(skill.description)}</p>
      </article>
    `
    )
    .join("");
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const projects = getStoredItems(STORAGE_KEYS.projects, PORTFOLIO_DATA.projects);
  grid.innerHTML = projects
    .map(
      (proj) => `
      <article class="project-card reveal visible">
        <img src="${proj.image || "assets/project-placeholder.svg"}" alt="${escapeHtml(proj.title)}" class="project-img" />
        <div class="project-body">
          <span class="project-category">${escapeHtml(proj.category || "Project")}</span>
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-desc">${escapeHtml(proj.description)}</p>
          <div class="tech-tags">
            ${(proj.technologies || []).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-footer">
            <a href="${escapeHtml(proj.githubUrl || "https://github.com/sherinsebastien")}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
              <i class="fa-brands fa-github"></i> GitHub
            </a>
            <div class="project-actions">
              <button type="button" class="btn btn-outline btn-sm edit-project-btn" data-id="${escapeHtml(proj.id)}" title="Edit project">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" class="btn btn-danger-outline btn-sm delete-project-btn" data-id="${escapeHtml(proj.id)}" title="Remove project">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".edit-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => openEditProjectModal(btn.getAttribute("data-id")));
  });

  document.querySelectorAll(".delete-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => deleteProject(btn.getAttribute("data-id")));
  });
}

function renderAchievements() {
  const grid = document.getElementById("achievements-grid");
  if (!grid) return;

  const achievements = getStoredItems(STORAGE_KEYS.achievements, PORTFOLIO_DATA.achievements);
  grid.innerHTML = achievements
    .map(
      (ach) => `
      <article class="achievement-card reveal visible">
        <div class="achievement-meta">
          <span class="achievement-badge">${escapeHtml(ach.category)}</span>
          <span class="achievement-date">${escapeHtml(ach.date)}</span>
        </div>
        <h3>${escapeHtml(ach.title)}</h3>
        <p>${escapeHtml(ach.description)}</p>
      </article>
    `
    )
    .join("");
}

function renderCertificates() {
  const grid = document.getElementById("certificates-grid");
  if (!grid) return;

  const certificates = getStoredItems(STORAGE_KEYS.certificates, PORTFOLIO_DATA.certificates);
  grid.innerHTML = certificates
    .map(
      (cert, index) => `
      <article class="certificate-card reveal visible">
        <div class="cert-thumb">
          ${
            cert.fileType === "pdf"
              ? `<div class="cert-pdf-placeholder"><i class="fa-solid fa-file-pdf"></i><span>PDF Certificate</span></div>`
              : `<img src="${cert.fileUrl || "assets/cert-placeholder.svg"}" alt="${escapeHtml(cert.title)}" />`
          }
        </div>
        <div class="cert-body">
          <h3>${escapeHtml(cert.title)}</h3>
          <p class="cert-org"><i class="fa-solid fa-award"></i> ${escapeHtml(cert.organization)}</p>
          <p class="cert-date"><i class="fa-regular fa-calendar"></i> Date: ${escapeHtml(cert.date)}</p>
          <button class="btn btn-primary btn-sm view-cert-btn" data-cert-index="${index}">
            <i class="fa-solid fa-eye"></i> View Certificate
          </button>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".view-cert-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-cert-index"));
      openCertificateViewer(certificates[idx]);
    });
  });
}

function renderActivities() {
  const grid = document.getElementById("activities-grid");
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.activities
    .map(
      (act) => `
      <article class="activity-card reveal visible">
        <div class="activity-icon"><i class="${escapeHtml(act.icon)}"></i></div>
        <h3>${escapeHtml(act.title)}</h3>
        <p>${escapeHtml(act.description)}</p>
      </article>
    `
    )
    .join("");
}

/* ==========================================================================
   Project Edit / Delete
   ========================================================================== */
function openEditProjectModal(id) {
  const projects = getStoredItems(STORAGE_KEYS.projects, PORTFOLIO_DATA.projects);
  const proj = projects.find((p) => p.id === id);
  if (!proj) return;

  document.getElementById("project-modal-title").textContent = "Edit Project";
  document.getElementById("proj-edit-id").value = proj.id;
  document.getElementById("proj-title").value = proj.title;
  document.getElementById("proj-category").value = proj.category || "Academic Project";
  document.getElementById("proj-desc").value = proj.description;
  document.getElementById("proj-tech").value = (proj.technologies || []).join(", ");
  document.getElementById("proj-github").value = proj.githubUrl || "";
  openModal("project-modal");
}

function deleteProject(id) {
  const projects = getStoredItems(STORAGE_KEYS.projects, PORTFOLIO_DATA.projects);
  const updated = projects.filter((p) => p.id !== id);
  saveItems(STORAGE_KEYS.projects, updated);
  renderProjects();
}

/* ==========================================================================
   Modals & File Helpers
   ========================================================================== */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeAllModals() {
  document.querySelectorAll(".modal.open").forEach((m) => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
}

function openCertificateViewer(cert) {
  if (!cert) return;
  document.getElementById("viewer-title").textContent = `${cert.title} — ${cert.organization}`;
  const bodyEl = document.getElementById("viewer-body");

  if (cert.fileType === "pdf") {
    bodyEl.innerHTML = `<iframe src="${cert.fileUrl}" title="${escapeHtml(cert.title)}"></iframe>`;
  } else {
    bodyEl.innerHTML = `<img src="${cert.fileUrl || "assets/cert-placeholder.svg"}" alt="${escapeHtml(cert.title)}" />`;
  }
  openModal("cert-viewer-modal");
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ==========================================================================
   Download CV Generator
   ========================================================================== */
function downloadCV() {
  const cvText = `SHERIN SEBASTIEN
Aspiring Software Developer | B.Tech CSE Student (Semester 1)
Amal Jyothi Engineering College, Kerala, India
Email: sherinsebastien@gmail.com
LinkedIn: https://www.linkedin.com/in/sherinsebastien
GitHub: https://github.com/sherinsebastien

EDUCATION
- B.Tech in Computer Science and Engineering — Amal Jyothi Engineering College (Present, Semester 1)
- Higher Secondary Education — GHSS Ulikkal
- SSLC — St John Baptist E.M.H.S.S

TECHNICAL & SOFT SKILLS
- C Programming, Python, HTML, CSS
- Problem Solving, Teamwork, Communication

PROJECTS
- Smart Waste Management System (IoT Concept, Python, HTML, CSS)
- Personal Developer Portfolio (HTML5, CSS3, JavaScript)

ACHIEVEMENTS & ACTIVITIES
- Smart India Hackathon (SIH) Participant
- Technical Workshops, Coding Challenges & Team Projects
`;

  const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Sherin_Sebastien_CV.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ==========================================================================
   Navigation & Scroll Reveal
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);

    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Form Handlers
   ========================================================================== */
function initForms() {
  document.querySelectorAll(".add-item-btn[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-modal")));
  });

  document.getElementById("open-add-project-btn")?.addEventListener("click", () => {
    document.getElementById("project-modal-title").textContent = "Add New Project";
    document.getElementById("proj-edit-id").value = "";
    document.getElementById("add-project-form").reset();
    openModal("project-modal");
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  document.getElementById("download-cv-btn")?.addEventListener("click", downloadCV);

  // Add Skill Form
  document.getElementById("add-skill-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("skill-name-input").value.trim();
    const category = document.getElementById("skill-cat-input").value.trim();
    const description = document.getElementById("skill-desc-input").value.trim();

    const skills = getStoredItems(STORAGE_KEYS.skills, PORTFOLIO_DATA.skills);
    skills.push({ name, category, icon: "fa-solid fa-code", description });
    saveItems(STORAGE_KEYS.skills, skills);
    renderSkills();
    e.target.reset();
    closeAllModals();
  });

  // Add / Edit Project Form
  document.getElementById("add-project-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("proj-edit-id").value;
    const title = document.getElementById("proj-title").value.trim();
    const category = document.getElementById("proj-category").value;
    const description = document.getElementById("proj-desc").value.trim();
    const techRaw = document.getElementById("proj-tech").value.trim();
    const githubUrl = document.getElementById("proj-github").value.trim();
    const fileInput = document.getElementById("proj-image");

    const projects = getStoredItems(STORAGE_KEYS.projects, PORTFOLIO_DATA.projects);
    const existing = editId ? projects.find((p) => p.id === editId) : null;

    let image = existing?.image || "assets/project-placeholder.svg";
    if (fileInput.files && fileInput.files[0]) {
      image = await readFileAsDataURL(fileInput.files[0]);
    }

    const projectData = {
      id: editId || `proj-${Date.now()}`,
      title,
      category,
      description,
      technologies: techRaw.split(",").map((s) => s.trim()).filter(Boolean),
      githubUrl: githubUrl || "https://github.com/sherinsebastien",
      image
    };

    if (editId) {
      const idx = projects.findIndex((p) => p.id === editId);
      if (idx !== -1) projects[idx] = projectData;
    } else {
      projects.unshift(projectData);
    }

    saveItems(STORAGE_KEYS.projects, projects);
    renderProjects();
    e.target.reset();
    closeAllModals();
  });

  // Add Achievement Form
  document.getElementById("add-achievement-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("ach-title").value.trim();
    const category = document.getElementById("ach-category").value;
    const date = document.getElementById("ach-date").value.trim();
    const description = document.getElementById("ach-desc").value.trim();

    const achievements = getStoredItems(STORAGE_KEYS.achievements, PORTFOLIO_DATA.achievements);
    achievements.unshift({ id: `ach-${Date.now()}`, title, category, date, description });
    saveItems(STORAGE_KEYS.achievements, achievements);
    renderAchievements();
    e.target.reset();
    closeAllModals();
  });

  // Add Certificate Form
  document.getElementById("add-certificate-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("cert-title").value.trim();
    const organization = document.getElementById("cert-org").value.trim();
    const date = document.getElementById("cert-date").value.trim();
    const fileInput = document.getElementById("cert-file");

    let fileUrl = "assets/cert-placeholder.svg";
    let fileType = "image";

    if (fileInput.files && fileInput.files[0]) {
      const file = fileInput.files[0];
      fileType = file.type === "application/pdf" ? "pdf" : "image";
      fileUrl = await readFileAsDataURL(file);
    }

    const certificates = getStoredItems(STORAGE_KEYS.certificates, PORTFOLIO_DATA.certificates);
    certificates.unshift({ id: `cert-${Date.now()}`, title, organization, date, fileUrl, fileType });
    saveItems(STORAGE_KEYS.certificates, certificates);
    renderCertificates();
    e.target.reset();
    closeAllModals();
  });

  // Contact Form
  document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    document.getElementById("contact-status").textContent = `Thank you, ${name}! Your message has been recorded.`;
    e.target.reset();
  });
}

/* ==========================================================================
   Initialize App
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderSkills();
  renderProjects();
  renderAchievements();
  renderCertificates();
  renderActivities();
  initNavigation();
  initForms();
  initScrollReveal();
});
