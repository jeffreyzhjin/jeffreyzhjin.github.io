
'use strict';

// ==================================================
// 1. BASIC FUNCTIONS
// ==================================================

const P = window.PROFILE;

const $ = selector => document.querySelector(selector);

const esc = value => String(value ?? '').replace(
  /[&<>"']/g,
  c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c])
);


function safeURL(value) {

  if (typeof value !== 'string') return '';

  if (/[\s<>"'\\]/.test(value)) return '';

  if (/^https:\/\//i.test(value)) {

    try {

      const url = new URL(value);

      if (url.username || url.password) return '';

      return url.href;

    } catch {

      return '';

    }

  }

  if (
    /^[\w./-]+$/.test(value) &&
    !value.startsWith('/') &&
    !value.split('/').includes('..')
  ) {

    return value;

  }

  return '';

}


// ==================================================
// 2. BILINGUAL TEXT
// ==================================================

function inline(value) {

  if (!value) return '';

  if (typeof value !== 'object') {

    return esc(value);

  }

  return [

    value.en
      ? `<span lang="en">${esc(value.en)}</span>`
      : '',

    value.zh
      ? `<span lang="zh-CN">${esc(value.zh)}</span>`
      : ''

  ].filter(Boolean).join(' ');

}


function pair(value, className = '') {

  if (!value) return '';

  if (typeof value !== 'object') {

    return `<div class="${className}">${esc(value)}</div>`;

  }

  return `
    <div class="bilingual ${className}">

      ${value.en
        ? `<p lang="en">${esc(value.en)}</p>`
        : ''}

      ${value.zh
        ? `<p lang="zh-CN">${esc(value.zh)}</p>`
        : ''}

    </div>
  `;

}


// ==================================================
// 3. SECTION HEADINGS
// ==================================================

function section(en, zh, body) {

  if (!body) return '';

  return `
    <div class="subsection">

      <h2 class="subheading">

        <span lang="en">${esc(en)}</span>

        <span lang="zh-CN">${esc(zh)}</span>

      </h2>

      ${body}

    </div>
  `;

}


// ==================================================
// 4. EDUCATION & INTERNSHIP EXPERIENCE
// ==================================================

function history(item) {

  const logo = safeURL(item.logo);

  const alt = typeof item.title === 'object'
    ? item.title.en || item.title.zh
    : item.title;

  return `
    <article class="history-row">

      ${logo ? `
        <div class="history-logo">

          <img
            src="${esc(logo)}"
            alt="${esc(alt)} Logo"
          >

        </div>
      ` : ''}

      <div class="history-copy">

        <div class="history-heading">

          <h3 class="history-name">

            ${inline(item.title)}

          </h3>

          ${item.date ? `
            <div class="history-date">

              ${esc(item.date)}

            </div>
          ` : ''}

        </div>

        ${item.subtitle ? `
          <div class="history-subtitle">

            ${inline(item.subtitle)}

          </div>
        ` : ''}

        ${pair(item.description, 'history-description')}

      </div>

    </article>
  `;

}


// ==================================================
// 5. HONORS AND AWARDS
// ==================================================

function award(item) {

  return `
    <article class="award-line">

      <div class="award-heading">

        <div class="award-title">

          ${inline(item.title)}

        </div>

        ${item.date ? `
          <div class="history-date">

            ${esc(item.date)}

          </div>
        ` : ''}

      </div>

      ${pair(item.description, 'award-description')}

    </article>
  `;

}


// ==================================================
// 6. JOURNAL METRICS
// ==================================================

function journalMetrics(metrics) {

  if (!Array.isArray(metrics) || !metrics.length) {

    return '';

  }

  return `
    <div class="journal-metrics">

      ${metrics.filter(Boolean).map(metric => `

        <span class="journal-tag">

          ${esc(metric)}

        </span>

      `).join('')}

    </div>
  `;

}


// ==================================================
// 7. PUBLICATIONS
// ==================================================

function authorList(authors = []) {

  return authors.map((author, index) => {

    const name = esc(author.name);

    const separator =
      index === 0
        ? ''
        : index === authors.length - 1
          ? ', &amp; '
          : ', ';

    const displayedName = author.highlight
      ? `<strong>${name}</strong>`
      : name;

    return separator + displayedName;

  }).join('');

}


function publication(item, index) {

  const rawDOI = String(item.doi || '').trim();

  const doi = safeURL(
    /^10\./.test(rawDOI)
      ? `https://doi.org/${rawDOI}`
      : rawDOI
  );

  const journal = esc(item.journal || '');

  const volume = item.volume
    ? ', ' + esc(item.volume)
    : '';

  const issue = item.issue
    ? '(' + esc(item.issue) + ')'
    : '';

  const pages = item.pages
    ? ', ' + esc(item.pages)
    : '';

  return `
    <article class="citation-row">

      <span class="citation-number">

        ${index + 1}.

      </span>

      <div class="citation-text">

        ${authorList(item.authors)}
        (${esc(item.year)}).

        ${esc(item.title)}.

        <em>${journal}${volume}</em>${issue}${pages}.

        ${doi ? `
          <a
            href="${esc(doi)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${esc(doi)}
          </a>
        ` : ''}

        ${journalMetrics(item.metrics)}

      </div>

    </article>
  `;

}


// ==================================================
// 8. RESEARCH & COMPETITIONS
// ==================================================

function entry(item) {

  return `
    <article class="entry research-entry">

      <div class="research-heading">

        <h3 class="research-title">

          ${inline(item.title)}

        </h3>

        ${item.date ? `
          <div class="research-date">

            ${esc(item.date)}

          </div>
        ` : ''}

      </div>

      <div class="research-information">

        ${item.subtitle ? `
          <div class="research-meta">

            ${inline(item.subtitle)}

          </div>
        ` : ''}

        ${item.venue ? `
          <div class="research-venue">

            ${inline(item.venue)}

          </div>
        ` : ''}

        ${journalMetrics(item.metrics)}

        ${item.status ? `
          <div class="research-status">

            ${inline(item.status)}

          </div>
        ` : ''}

      </div>

      ${pair(item.description, 'research-description')}

    </article>
  `;

}


// ==================================================
// 8.5 RESEARCH CARDS
// ==================================================

function researchCard(en, zh, items) {

  const rows = (items || []).map(entry).join('');

  if (!rows) return '';

  return `
    <section class="research-card">

      <h2 class="subheading">

        <span lang="en">${esc(en)}</span>

        <span lang="zh-CN">${esc(zh)}</span>

      </h2>

      <div class="research-card-body">

        ${rows}

      </div>

    </section>
  `;

}


// ==================================================
// 8.6 GITHUB PROJECTS
// ==================================================

function projectCard(item, index) {

  const number = String(index + 1).padStart(2, '0');

  const title = item.title || {};

  const cover = safeURL(item.cover);

  const demo = safeURL(item.demo);

  const repo = safeURL(item.repo);

  const stack = Array.isArray(item.stack)
    ? item.stack
    : [];

  const resources = (item.resources || [])
    .map(resource => {

      const url = safeURL(resource.url);

      if (!url) return '';

      return `
        <a
          class="project-action project-action-secondary"
          href="${esc(url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${esc(resource.label)} ↗
        </a>
      `;

    })
    .join('');

  const tags = stack.map(tag => `

    <span class="project-tag">

      ${esc(tag)}

    </span>

  `).join('');

  return `
    <article class="project-card">

      <div class="project-cover">

        ${cover ? `
          <img
            src="${esc(cover)}"
            alt="${esc(title.en || title.zh || 'Project screenshot')}"
            loading="lazy"
            decoding="async"
          >
        ` : ''}

        <span class="project-number">

          ${number}

        </span>

      </div>

      <div class="project-body">

        <div class="project-kicker">

          PORTFOLIO PROJECT ${number}

        </div>

        <h3 class="project-title">

          ${title.en ? `
            <span lang="en">${esc(title.en)}</span>
          ` : ''}

          ${title.zh ? `
            <span lang="zh-CN">${esc(title.zh)}</span>
          ` : ''}

        </h3>

        ${pair(item.description, 'project-description')}

        <div class="project-stack">

          ${tags}

        </div>

        <div class="project-actions">

          ${demo ? `
            <a
              class="project-action project-action-primary"
              href="${esc(demo)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo ↗
            </a>
          ` : ''}

          ${repo ? `
            <a
              class="project-action project-action-secondary"
              href="${esc(repo)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Repository ↗
            </a>
          ` : ''}

          ${resources}

        </div>

      </div>

    </article>
  `;

}


// ==================================================
// 9. SOCIAL ICONS
// ==================================================

const icons = {

  email: `
    <svg viewBox="0 0 24 24" aria-hidden="true">

      <rect
        x="2"
        y="4"
        width="20"
        height="16"
        rx="2"
        fill="currentColor"
      />

      <path
        d="m3 6 9 7 9-7"
        fill="none"
        stroke="var(--surface)"
        stroke-width="1.5"
        stroke-linejoin="round"
      />

    </svg>
  `,

  github: `
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >

      <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/>

    </svg>
  `,

  orcid: `
    <svg viewBox="0 0 24 24" aria-hidden="true">

      <circle
        cx="12"
        cy="12"
        r="11"
        fill="currentColor"
      />

      <text
        x="12"
        y="16"
        fill="var(--surface)"
        text-anchor="middle"
        font-size="11"
        font-family="Arial"
        font-weight="bold"
      >iD</text>

    </svg>
  `

};


function contacts() {

  const email =
    /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/
      .test(P.email || '')
        ? `mailto:${P.email}`
        : '';

  const links = [

    ['email', email, 'Email'],

    ['github', safeURL(P.github), 'GitHub'],

    ['orcid', safeURL(P.orcid), 'ORCID']

  ];

  return links

    .filter(item => item[1])

    .map(([key, url, label]) => `

      <a
        href="${esc(url)}"
        title="${label}"
        aria-label="${label}"
        ${key !== 'email'
          ? 'target="_blank" rel="noopener noreferrer"'
          : ''}
      >

        ${icons[key]}

      </a>

    `)

    .join('');

}


// ==================================================
// 10. RENDER PAGE
// ==================================================

function render() {

  // 个人信息

  $('#name').innerHTML = inline(P.name);

  $('#brand-name').textContent =
    [P.name?.en, P.name?.zh]
      .filter(Boolean)
      .join(' ');

  $('#photo').src =
    safeURL(P.photo) || 'portrait.jpg';

  const tagline = $('#tagline');

  if (tagline) {

    tagline.innerHTML = '';

    tagline.hidden = true;

  }

  $('#contact').innerHTML = contacts();

  $('#footer-contact').innerHTML = contacts();


  // ABOUT ME

  $('#about-content').innerHTML =

    section(
      'EDUCATION',
      '教育经历',
      (P.education || []).map(history).join('')
    )

    +

    section(
      'INTERNSHIP EXPERIENCE',
      '实习经历',
      (P.experience || []).map(history).join('')
    )

    +

    section(
      'HONORS AND AWARDS',
      '荣誉奖项',
      (P.awards || []).map(award).join('')
    );


  // PUBLICATIONS

  $('#publications-content').innerHTML =

    (P.publications || [])
      .map(publication)
      .join('');


  // RESEARCH

  const competitionItems =
    (P.competitions || []).slice(0, 4);

  const researchProjectItems =
    (P.competitions || []).slice(4);

  $('#research-content').innerHTML =

    researchCard(
      'MANUSCRIPTS UNDER REVIEW',
      '在投论文',
      P.manuscripts || []
    )

    +

    researchCard(
      'COMPETITIONS',
      '科创竞赛',
      competitionItems
    )

    +

    researchCard(
      'RESEARCH PROJECTS',
      '科研项目',
      researchProjectItems
    );


  // GITHUB PROJECTS

  $('#projects-content').innerHTML =

    (P.projects || [])
      .map(projectCard)
      .join('');

}


// ==================================================
// 11. NAVIGATION
// ==================================================

function navigate() {

  const pages = [
    'about',
    'publications',
    'research',
    'projects'
  ];

  const raw = location.hash.slice(1);

  const active = pages.includes(raw)
    ? raw
    : 'about';

  document.querySelectorAll('.page').forEach(element => {

    element.hidden = element.id !== active;

  });

  document.querySelectorAll('#navigation a').forEach(a => {

    if (a.hash === '#' + active) {

      a.setAttribute('aria-current', 'page');

    } else {

      a.removeAttribute('aria-current');

    }

  });

  document.title = [

    P.name?.en,

    P.name?.zh

  ].filter(Boolean).join(' ') + ' · Personal Website';

  window.scrollTo(0, 0);

}


// ==================================================
// 12. THEME
// ==================================================

let theme = 'system';

try {

  theme =
    localStorage.getItem('profile-theme') || 'system';

} catch {}


if (!['system', 'light', 'dark'].includes(theme)) {

  theme = 'system';

}


function applyTheme() {

  if (theme === 'system') {

    document.documentElement
      .removeAttribute('data-theme');

  } else {

    document.documentElement.dataset.theme = theme;

  }

  $('#theme').textContent = {

    system: '◐',

    light: '☼',

    dark: '☾'

  }[theme];

  $('#theme').title = {

    system: 'System theme / 跟随系统',

    light: 'Light theme / 浅色模式',

    dark: 'Dark theme / 深色模式'

  }[theme];

  $('#theme').setAttribute(
    'aria-label',
    $('#theme').title
  );

}


$('#theme').addEventListener('click', () => {

  const modes = [
    'system',
    'light',
    'dark'
  ];

  theme =
    modes[(modes.indexOf(theme) + 1) % modes.length];

  try {

    localStorage.setItem('profile-theme', theme);

  } catch {}

  applyTheme();

});


window.addEventListener('hashchange', navigate);


// ==================================================
// 13. START
// ==================================================

render();

applyTheme();

navigate();
