/* ==========================================================================
   Lógica principal: navegación, render de contenido dinámico, lightbox, etc.
   ========================================================================== */

const PROJECTS_INITIAL_COUNT = 6;

const GENERIC_ICONS = {
  puzzle:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 4h-2a1 1 0 0 0-1 1v1.05a2.5 2.5 0 0 1-3.9 2.07A1 1 0 0 0 5.6 9v2H4a2 2 0 0 0 0 4h1.6a1 1 0 0 0 1.5.88 2.5 2.5 0 0 1 3.9 2.07V19a1 1 0 0 0 1 1h2a2 2 0 1 0 0-4h-.05a2.5 2.5 0 0 1 0-4h.05a2 2 0 1 0 0-4H16a1 1 0 0 0-1-1z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  cpu:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  sparkles:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  database:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" stroke-width="1.5"/><path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" stroke="currentColor" stroke-width="1.5"/><path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" stroke="currentColor" stroke-width="1.5"/></svg>',
  camera:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="14" r="3.5" stroke="currentColor" stroke-width="1.5"/></svg>',
  folder:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  link:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3h7v7M21 3l-9 9M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.08.78 2.17 0 1.57-.01 2.83-.01 3.22 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/></svg>',
};

const BRAND_ICONS = {
  chatgpt:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="11" fill="#10A37F"/><path d="M12 6v12M6.5 9l11 6M6.5 15l11-6" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/></svg>',
  excel:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="22" height="22" rx="5" fill="#1E7145"/><path d="M7.2 7l4.8 5-4.8 5M16.8 7l-4.8 5 4.8 5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  word:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="22" height="22" rx="5" fill="#2B579A"/><text x="12" y="16.5" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">W</text></svg>',
};

function renderPalette(colors) {
  if (!colors || !colors.length) return '';
  return colors.map((c) => `<span style="background:${c}" title="${c}"></span>`).join('');
}

function renderProjectLinks(project, variant) {
  const isButton = variant === 'button';
  const linkClass = isButton ? 'btn btn--primary' : '';
  const repoClass = isButton ? 'btn btn--outline' : '';
  return `
    ${project.link ? `<a href="${project.link}" class="${linkClass}" target="_blank" rel="noopener noreferrer">${GENERIC_ICONS.link}<span>${t('projects.viewProject')}</span></a>` : ''}
    ${project.repo ? `<a href="${project.repo}" class="${repoClass}" target="_blank" rel="noopener noreferrer">${GENERIC_ICONS.github}<span>${t('projects.viewCode')}</span></a>` : ''}
  `;
}

function buildSkillIcon(skill) {
  if (skill.brand) {
    const wrap = document.createElement('span');
    wrap.className = 'skill-icon skill-icon--brand';
    wrap.innerHTML = BRAND_ICONS[skill.brand] || '';
    return wrap;
  }
  if (skill.icon) {
    const wrap = document.createElement('span');
    wrap.className = 'skill-icon';
    const img = document.createElement('img');
    img.src = `https://cdn.simpleicons.org/${skill.icon}`;
    img.alt = '';
    img.loading = 'lazy';
    img.width = 28;
    img.height = 28;
    img.addEventListener('error', () => {
      wrap.innerHTML = GENERIC_ICONS.sparkles;
    });
    wrap.appendChild(img);
    return wrap;
  }
  const wrap = document.createElement('span');
  wrap.className = 'skill-icon skill-icon--generic';
  wrap.innerHTML = GENERIC_ICONS[skill.fallback] || GENERIC_ICONS.sparkles;
  return wrap;
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;
  container.innerHTML = '';

  SKILLS.forEach((group) => {
    const groupEl = document.createElement('div');
    groupEl.className = 'skill-group reveal';

    const heading = document.createElement('h3');
    heading.className = 'skill-group__title';
    heading.textContent = tField(group.category);
    groupEl.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'skill-cards';

    group.items.forEach((skill) => {
      const card = document.createElement('div');
      card.className = 'skill-card';
      card.appendChild(buildSkillIcon(skill));

      const label = document.createElement('div');
      label.className = 'skill-card__label';

      const name = document.createElement('span');
      name.className = 'skill-card__name';
      name.textContent = tField(skill.name);
      label.appendChild(name);

      if (skill.level) {
        const level = document.createElement('span');
        level.className = 'skill-card__level';
        level.textContent = tField(skill.level);
        label.appendChild(level);
      }

      card.appendChild(label);
      grid.appendChild(card);
    });

    groupEl.appendChild(grid);
    container.appendChild(groupEl);
  });

  observeReveals();
}

function renderExperience() {
  const container = document.getElementById('experience-list');
  if (!container) return;
  container.innerHTML = '';

  EXPERIENCE.forEach((job) => {
    const item = document.createElement('div');
    item.className = 'timeline-item reveal';

    item.innerHTML = `
      <div class="timeline-item__dot"></div>
      <div class="timeline-item__content">
        <h4>${tField(job.role)}</h4>
        <p class="timeline-item__sub">${job.company} · ${tField(job.place)}</p>
        <span class="timeline-item__date">${tField(job.date)}</span>
        <ul class="timeline-item__points">
          ${job.points.map((p) => `<li>${tField(p)}</li>`).join('')}
        </ul>
      </div>
    `;
    container.appendChild(item);
  });

  observeReveals();
}

function renderEducation() {
  const container = document.getElementById('education-list');
  if (!container) return;
  container.innerHTML = '';

  EDUCATION.forEach((edu) => {
    const item = document.createElement('div');
    item.className = 'timeline-item reveal';

    const tagsHtml = edu.tags
      ? `<div class="timeline-item__tags">${edu.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>`
      : '';
    const linkHtml = edu.link
      ? `<a class="timeline-item__link" href="${edu.link}" target="_blank" rel="noopener noreferrer">${t('education.viewCertificate')} →</a>`
      : '';

    item.innerHTML = `
      <div class="timeline-item__dot"></div>
      <div class="timeline-item__content">
        <h4>${tField(edu.title)}</h4>
        <p class="timeline-item__sub">${tField(edu.school)}</p>
        <span class="timeline-item__date">${tField(edu.date)}</span>
        ${tagsHtml}
        ${linkHtml}
      </div>
    `;
    container.appendChild(item);
  });

  observeReveals();
}

function renderAiBadge() {
  return `<span class="ai-badge">${GENERIC_ICONS.sparkles}<span>${t('projects.aiAssisted')}</span></span>`;
}

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card reveal';
  const title = tField(project.title);

  const imageHtml = project.image
    ? `<div class="project-card__image"><img src="${project.image}" alt="${title}" loading="lazy"></div>`
    : '';
  const aiBadgeHtml = project.aiAssisted ? renderAiBadge() : '';
  const tagsHtml = project.tags
    ? `<div class="project-card__tags">${project.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>`
    : '';
  const paletteHtml = project.colors
    ? `<div class="project-card__palette">${renderPalette(project.colors)}</div>`
    : '';
  const linksHtml = `<div class="project-card__links">${renderProjectLinks(project)}</div>`;

  card.innerHTML = `
    ${imageHtml}
    <div class="project-card__body">
      <h3>${title}</h3>
      ${aiBadgeHtml}
      <p>${tField(project.description)}</p>
      ${tagsHtml}
      ${paletteHtml}
      ${linksHtml}
    </div>
  `;
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    openProjectModal(project);
  });
  return card;
}

function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;
  container.innerHTML = '';

  if (!PROJECTS.length) {
    container.innerHTML = `
      <div class="empty-state reveal">
        ${GENERIC_ICONS.folder}
        <h3 data-i18n="projects.empty.title">${t('projects.empty.title')}</h3>
        <p data-i18n="projects.empty.text">${t('projects.empty.text')}</p>
      </div>
    `;
    observeReveals();
    return;
  }

  PROJECTS.forEach((project, index) => {
    const card = createProjectCard(project);
    if (index >= PROJECTS_INITIAL_COUNT) card.classList.add('is-hidden');
    container.appendChild(card);
  });

  const loadMoreBtn = document.getElementById('projects-load-more');
  if (loadMoreBtn) {
    loadMoreBtn.parentElement.style.display = PROJECTS.length > PROJECTS_INITIAL_COUNT ? '' : 'none';
  }

  observeReveals();
}

function initProjectsLoadMore() {
  const btn = document.getElementById('projects-load-more');
  if (!btn) return;
  btn.addEventListener('click', () => {
    document.querySelectorAll('#projects-grid .project-card.is-hidden').forEach((card) => {
      card.classList.remove('is-hidden');
    });
    observeReveals();
    btn.parentElement.style.display = 'none';
  });
}

function renderGalleryGrid(containerId, images, altBase) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = images
    .map(
      (src, i) => `
        <button type="button" class="gallery-thumb" data-index="${i}">
          <img src="${src}" alt="${altBase} ${i + 1}" loading="lazy">
        </button>
      `
    )
    .join('');
  container.querySelectorAll('.gallery-thumb').forEach((btn) => {
    btn.addEventListener('click', () => openImageViewer(images, Number(btn.dataset.index), altBase));
  });
}

/* ---------- Popup de proyecto ---------- */
function openProjectModal(project) {
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const cover = document.getElementById('project-modal-cover');
  const title = document.getElementById('project-modal-title');
  const aiBadgeEl = document.getElementById('project-modal-ai-badge');
  const tagsEl = document.getElementById('project-modal-tags');
  const overviewWrap = document.getElementById('project-modal-overview-wrap');
  const whatIsItEl = document.getElementById('project-modal-whatisit');
  const problemEl = document.getElementById('project-modal-problem');
  const descEl = document.getElementById('project-modal-description');
  const featuresWrap = document.getElementById('project-modal-features-wrap');
  const featuresEl = document.getElementById('project-modal-features');
  const techStackWrap = document.getElementById('project-modal-techstack-wrap');
  const techStackEl = document.getElementById('project-modal-techstack');
  const paletteEl = document.getElementById('project-modal-palette');
  const galleryDesktopWrap = document.getElementById('project-modal-gallery-desktop-wrap');
  const galleryDesktopTitle = document.getElementById('project-modal-gallery-desktop-title');
  const galleryMobileWrap = document.getElementById('project-modal-gallery-mobile-wrap');
  const linksEl = document.getElementById('project-modal-links');

  const titleText = tField(project.title);
  cover.src = project.image || '';
  cover.alt = titleText;
  title.textContent = titleText;
  aiBadgeEl.innerHTML = project.aiAssisted ? renderAiBadge() : '';

  if (project.whatIsIt && project.problem) {
    overviewWrap.style.display = '';
    whatIsItEl.textContent = tField(project.whatIsIt);
    problemEl.textContent = tField(project.problem);
    descEl.style.display = 'none';
    descEl.textContent = '';
  } else {
    overviewWrap.style.display = 'none';
    descEl.style.display = '';
    descEl.textContent = tField(project.longDescription) || tField(project.description) || '';
  }

  tagsEl.innerHTML = project.tags ? project.tags.map((tag) => `<span>${tag}</span>`).join('') : '';

  if (project.features && project.features.length) {
    featuresWrap.style.display = '';
    featuresEl.innerHTML = project.features.map((f) => `<li>${tField(f)}</li>`).join('');
  } else {
    featuresWrap.style.display = 'none';
    featuresEl.innerHTML = '';
  }

  if (project.techStack && project.techStack.length) {
    techStackWrap.style.display = '';
    techStackEl.innerHTML = project.techStack
      .map(
        (group) => `
          <div class="project-modal__tech-group">
            <span class="project-modal__tech-label">${tField(group.label)}</span>
            <div class="project-modal__tech-items">${group.items.map((item) => `<span>${item}</span>`).join('')}</div>
          </div>
        `
      )
      .join('');
  } else {
    techStackWrap.style.display = 'none';
    techStackEl.innerHTML = '';
  }

  if (project.colors && project.colors.length) {
    paletteEl.style.display = '';
    paletteEl.innerHTML = renderPalette(project.colors);
  } else {
    paletteEl.style.display = 'none';
    paletteEl.innerHTML = '';
  }

  const desktopImages = project.gallery || [];
  const mobileImages = project.galleryMobile || [];

  if (desktopImages.length) {
    galleryDesktopWrap.style.display = '';
    galleryDesktopTitle.textContent = mobileImages.length ? t('projects.galleryDesktop') : t('projects.gallery');
    renderGalleryGrid('project-modal-gallery-desktop', desktopImages, titleText);
  } else {
    galleryDesktopWrap.style.display = 'none';
  }

  if (mobileImages.length) {
    galleryMobileWrap.style.display = '';
    renderGalleryGrid('project-modal-gallery-mobile', mobileImages, titleText);
  } else {
    galleryMobileWrap.style.display = 'none';
  }

  linksEl.innerHTML = renderProjectLinks(project, 'button');

  modal.classList.add('is-open');
  document.body.classList.add('no-scroll');
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  modal.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeProjectModal();
  });
}

/* ---------- Visor de imágenes (a partir de las cuadrículas del popup) ---------- */
const imageViewerState = { images: [], index: 0, altBase: '' };

function updateImageViewer() {
  const img = document.getElementById('image-viewer-img');
  const counter = document.getElementById('image-viewer-counter');
  const src = imageViewerState.images[imageViewerState.index];
  img.src = src;
  img.alt = `${imageViewerState.altBase} ${imageViewerState.index + 1}`;
  counter.textContent = `${imageViewerState.index + 1} / ${imageViewerState.images.length}`;
}

function openImageViewer(images, startIndex, altBase) {
  if (!images || !images.length) return;
  imageViewerState.images = images;
  imageViewerState.index = startIndex || 0;
  imageViewerState.altBase = altBase || '';
  updateImageViewer();
  document.getElementById('image-viewer').classList.add('is-open');
  document.body.classList.add('no-scroll');
}

function closeImageViewer() {
  document.getElementById('image-viewer').classList.remove('is-open');
  document.body.classList.remove('no-scroll');
}

function stepImageViewer(direction) {
  const total = imageViewerState.images.length;
  imageViewerState.index = (imageViewerState.index + direction + total) % total;
  updateImageViewer();
}

function initImageViewer() {
  const viewer = document.getElementById('image-viewer');
  if (!viewer) return;

  viewer.querySelectorAll('[data-viewer-close]').forEach((el) => el.addEventListener('click', closeImageViewer));
  viewer.querySelector('[data-viewer-prev]').addEventListener('click', () => stepImageViewer(-1));
  viewer.querySelector('[data-viewer-next]').addEventListener('click', () => stepImageViewer(1));

  viewer.addEventListener('click', (e) => {
    if (e.target === viewer) closeImageViewer();
  });

  document.addEventListener('keydown', (e) => {
    if (!viewer.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeImageViewer();
    if (e.key === 'ArrowLeft') stepImageViewer(-1);
    if (e.key === 'ArrowRight') stepImageViewer(1);
  });

  let touchStartX = null;
  viewer.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) stepImageViewer(deltaX > 0 ? -1 : 1);
    touchStartX = null;
  });
}

function renderPersonalProjects() {
  const container = document.getElementById('personal-projects-grid');
  if (!container) return;
  container.innerHTML = '';

  if (!PERSONAL_PROJECTS.length) {
    container.innerHTML = `
      <div class="empty-state reveal">
        ${GENERIC_ICONS.sparkles}
        <h3 data-i18n="personal.empty.title">${t('personal.empty.title')}</h3>
        <p data-i18n="personal.empty.text">${t('personal.empty.text')}</p>
      </div>
    `;
    observeReveals();
    return;
  }

  PERSONAL_PROJECTS.forEach((project) => {
    container.appendChild(createProjectCard(project));
  });

  observeReveals();
}

/* ---------- Reveal on scroll ---------- */
let revealObserver;
function observeReveals() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll('.reveal:not(.is-visible)');

  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  elements.forEach((el) => revealObserver.observe(el));
}

/* ---------- Navegación / menú móvil ---------- */
function initNav() {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navLinks = document.querySelectorAll('#nav-menu a');

  const closeNav = () => {
    navMenu.classList.remove('is-open');
    navBackdrop?.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navBackdrop?.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  });

  navBackdrop?.addEventListener('click', closeNav);
  navLinks.forEach((link) => link.addEventListener('click', closeNav));

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  });

  const sections = document.querySelectorAll('main section[id]');
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        const link = document.querySelector(`#nav-menu a[href="#${id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          document.querySelectorAll('#nav-menu a').forEach((a) => a.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => spyObserver.observe(s));
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 400);
  });
}

function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

function renderAll() {
  renderSkills();
  renderExperience();
  renderEducation();
  renderProjects();
  renderPersonalProjects();
}

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  initNav();
  initProjectModal();
  initImageViewer();
  initProjectsLoadMore();
  initBackToTop();
  initYear();
});

document.addEventListener('langchange', renderAll);
