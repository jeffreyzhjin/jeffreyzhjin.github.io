'use strict';
const P = window.PROFILE;
const copy = {
  en: {
    brand: 'Personal website', caption: 'A personal archive,\nalways in the making.', welcome: 'A LITTLE ABOUT ME', hello: 'Hello, welcome\nto my corner.', explore: 'Explore my projects', footer: 'A growing collection of experiences & ideas.', top: 'Back to top',
    about: 'About', education: 'Education', experience: 'Internship experience', publications: 'Publications', competitions: 'Competitions & projects', awards: 'Honors & awards', projects: 'GitHub projects', updates: 'Updates',
    learning: 'Learning', practice: 'Practice', writing: 'Writing', building: 'Building', recognition: 'Recognition', code: 'Code & experiments', lately: 'Lately',
    pending: 'To be added',
    educationEmpty: 'University / school · Degree & major', educationHint: 'Dates, areas of study and selected coursework will be added after confirmation.',
    experienceEmpty: 'Organization · Role', experienceHint: 'Dates, responsibilities and publicly shareable contributions will be added here.',
    publicationsEmpty: 'Selected writing & publications', publicationsHint: 'Titles, authors, venues and publication status will be added after verification.',
    competitionsEmpty: 'Competition / project · Contribution', competitionsHint: 'Project context, individual contribution and verified outcomes will be added here.',
    awardsEmpty: 'Award · Awarding organization', awardsHint: 'The year and confirmed award level will be added here.',
    projectsEmpty: 'Selected GitHub projects', projectsHint: 'Public repositories will be added here.',
    updatesEmpty: 'Notes along the way', updatesHint: 'Selected milestones and public updates will appear here.',
    theme: 'Theme', system: 'System', light: 'Light', dark: 'Dark', portrait: 'Profile portrait', sections: 'Page sections', profile: 'Profile', cv: 'Download CV', email: 'Email', abstract: 'Abstract', paper: 'Read article', repository: 'Repository',
    description: 'The personal website of jeffreyzhjin — experiences, writing and projects.'
  },
  zh: {
    brand: '个人主页', caption: '一份个人档案，\n记录持续发生的成长。', welcome: '关于我', hello: '你好，欢迎来到\n我的个人空间。', explore: '浏览我的项目', footer: '收藏经历，也记录想法。', top: '回到顶部',
    about: '个人介绍', education: '教育经历', experience: '实习经历', publications: '发表文章', competitions: '竞赛与项目', awards: '荣誉与奖项', projects: 'GitHub 项目', updates: '近期动态',
    learning: '学习', practice: '实践', writing: '写作与研究', building: '探索与创作', recognition: '成长印记', code: '代码与实验', lately: '最近',
    pending: '待补充',
    educationEmpty: '学校名称 · 学位与专业', educationHint: '确认后补充就读时间、专业方向与代表性课程。',
    experienceEmpty: '机构名称 · 实习岗位', experienceHint: '补充实习时间、工作职责与可公开的个人贡献。',
    publicationsEmpty: '文章与发表成果', publicationsHint: '核实后补充标题、作者、期刊或平台，以及准确的发表状态。',
    competitionsEmpty: '竞赛或项目名称 · 个人贡献', competitionsHint: '补充项目背景、承担的工作与已核实的成果。',
    awardsEmpty: '奖项名称 · 颁发机构', awardsHint: '补充获奖年份与已确认的奖项级别。',
    projectsEmpty: 'GitHub 精选项目', projectsHint: '在这里补充可公开的代码仓库。',
    updatesEmpty: '沿途的小记', updatesHint: '在这里记录阶段性成果与适合公开的近况。',
    theme: '主题', system: '跟随系统', light: '浅色', dark: '深色', portrait: '个人照片', sections: '页面栏目', profile: '个人信息', cv: '下载简历', email: '邮箱', abstract: '摘要', paper: '阅读文章', repository: '代码仓库',
    description: 'jeffreyzhjin 的个人主页：个人介绍、教育、实习、文章、竞赛奖项与 GitHub 项目。'
  }
};
const categories = [
  ['education', 'learning'], ['experience', 'practice'], ['publications', 'writing'],
  ['competitions', 'building'], ['awards', 'recognition'], ['projects', 'code'], ['updates', 'lately']
];
const $ = s => document.querySelector(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Private browsing can disable storage. */ } }
};
let language = storage.get('profile-language') === 'zh' ? 'zh' : 'en';
let theme = storage.get('profile-theme');
if (!['light','dark','system'].includes(theme)) theme = 'system';
const t = value => typeof value === 'object' && value !== null ? (value[language] || value.en || value.zh || '') : String(value ?? '');
// Allow public web URLs and local file paths only. No executable or protocol-relative URLs.
function safeURL(value) {
  if (typeof value !== 'string' || !value.trim() || /[\s\\<>"']/.test(value)) return '';
  if (/^https:\/\//i.test(value)) { try { const u = new URL(value); return u.username || u.password ? '' : u.href; } catch { return ''; } }
  if (/^(?!\/)(?!.*:)[\w./%\-]+$/.test(value) && !value.split('/').includes('..')) return value;
  return '';
}
function link(url, label) {
  const href = safeURL(url);
  return href ? `<a href="${esc(href)}"${href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>` : '';
}
function entry(item, type) {
  const c = copy[language];
  const title = esc(t(item.title));
  const tags = (item.tags || []).map(tag => `<span>${esc(t(tag))}</span>`).join('');
  const url = safeURL(item.url);
  return `<article class="${type === 'projects' ? 'project' : 'entry'}">
    ${item.image && safeURL(item.image) ? `<img class="pub-image" src="${esc(safeURL(item.image))}" alt="${esc(t(item.imageAlt))}" loading="lazy">` : ''}
    ${item.placeholder ? `<span class="badge">${c.pending}</span>` : ''}
    <h3>${url ? link(url, t(item.title)) : title}</h3>
    ${item.date ? `<div class="meta">${esc(t(item.date))}</div>` : ''}
    ${item.subtitle ? `<div class="meta">${esc(t(item.subtitle))}</div>` : ''}
    ${item.authors ? `<p class="meta">${esc(t(item.authors))}</p>` : ''}
    ${item.venue ? `<p class="meta">${esc(t(item.venue))}${item.status ? ' · ' + esc(t(item.status)) : ''}</p>` : item.status ? `<p class="meta">${esc(t(item.status))}</p>` : ''}
    ${item.description ? `<p>${esc(t(item.description))}</p>` : ''}
    ${item.abstract ? `<details><summary>${c.abstract}</summary><p>${esc(t(item.abstract))}</p></details>` : ''}
    ${item.code ? `<p>${link(item.code, c.repository)}</p>` : ''}
    ${tags ? `<div class="tags">${tags}</div>` : ''}
  </article>`;
}
function render() {
  const c = copy[language];
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.title = `${t(P.name)} · ${c.brand}`;
  $('meta[name=description]').content = c.description;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = c[el.dataset.i18n];
    el.style.whiteSpace = 'pre-line';
  });
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === language)));
  $('#name').textContent = t(P.name);
  $('#tagline').textContent = t(P.tagline);
  $('#bio').textContent = t(P.bio);
  $('#bio-note').textContent = t(P.bioNote);
  $('#photo').alt = c.portrait;
  $('.sidebar').setAttribute('aria-label', c.profile);
  $('#navigation').setAttribute('aria-label', c.sections);
  const email = typeof P.email === 'string' && /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(P.email) ? `<a href="mailto:${esc(encodeURI(P.email))}">${c.email}</a>` : '';
  $('#contact').innerHTML = link(P.github, 'GitHub') + email + link(P.cv?.[language], c.cv);
  $('#navigation').innerHTML = ['about', ...categories.map(([key]) => key)].map(key => `<a href="#${key}">${c[key]}</a>`).join('');
  $('#sections').innerHTML = categories.map(([key, label]) => {
    const items = Array.isArray(P[key]) ? P[key] : [];
    return `<section id="${key}" class="section" aria-labelledby="${key}-title">
      <div class="section-header"><h2 id="${key}-title">${c[key]}</h2><span class="section-label">${c[label]}</span></div>
      ${items.length ? items.map(item => entry(item, key)).join('') : `<div class="empty"><span class="badge">${c.pending}</span><strong>${c[key+'Empty']}</strong><p>${c[key+'Hint']}</p></div>`}
    </section>`;
  }).join('');
  updateTheme();
  markSection();
}
function updateTheme() {
  const c = copy[language];
  if (theme === 'system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = theme;
  $('#theme-label').textContent = c[theme];
  $('#theme').setAttribute('aria-label', `${c.theme}: ${c[theme]}`);
  $('#theme').title = `${c.theme}: ${c[theme]}`;
}
function markSection() {
  const sections = [...document.querySelectorAll('main section')];
  let active = sections[0]?.id;
  for (const section of sections) if (section.getBoundingClientRect().top < 150) active = section.id;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) active = sections.at(-1)?.id;
  document.querySelectorAll('#navigation a').forEach(a => {
    if (a.hash === '#' + active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
  const anchor = [...document.querySelectorAll('main section')].reverse().find(s => s.getBoundingClientRect().top <= 160);
  const offset = anchor?.getBoundingClientRect().top;
  language = button.dataset.lang;
  storage.set('profile-language',language);
  render();
  if (anchor) window.scrollBy(0, document.getElementById(anchor.id).getBoundingClientRect().top - offset);
}));
$('#theme').addEventListener('click', () => {
  theme = ['system','light','dark'][(['system','light','dark'].indexOf(theme) + 1) % 3];
  storage.set('profile-theme', theme);
  updateTheme();
});
let scheduled = false;
window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(() => { markSection(); scheduled = false; }); } }, {passive:true});
const photo = $('#photo');
photo.addEventListener('error', () => { photo.hidden = true; $('#photo-fallback').hidden = false; });
photo.src = safeURL(P.photo) || 'me.jpg';
if (photo.complete && !photo.naturalWidth) { photo.hidden = true; $('#photo-fallback').hidden = false; }
render();
