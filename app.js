'use strict';
const P = window.PROFILE;
const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key,value) { try { localStorage.setItem(key,value); } catch { /* Storage is optional. */ } }
};
// Both languages are rendered together; previous language preferences are ignored.
function pair(value, className='') {
  if (!value) return '';
  if (typeof value !== 'object') return `<div class="bilingual ${className}"><p>${esc(value)}</p></div>`;
  return `<div class="bilingual ${className}">${value.en ? `<p lang="en">${esc(value.en)}</p>` : ''}${value.zh && value.zh !== value.en ? `<p lang="zh-CN">${esc(value.zh)}</p>` : ''}</div>`;
}
function safeURL(value) {
  if (typeof value !== 'string' || !value.trim() || /[\s\\<>"']/.test(value)) return '';
  if (/^https:\/\//i.test(value)) { try { const u=new URL(value); return u.username || u.password ? '' : u.href; } catch { return ''; } }
  return /^(?!\/)(?!.*:)[\w./%\-]+$/.test(value) && !value.split('/').includes('..') ? value : '';
}
function link(url,label) {
  const href=safeURL(url);
  return href ? `<a href="${esc(href)}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${label}</a>` : '';
}
const headings = {
  education:['Education','教育经历'], experience:['Internships','实习经历'], awards:['Honors & Awards','荣誉奖项'],
  publications:['Publications','发表文章'], competitions:['Competitions & Projects','竞赛与项目'], projects:['GitHub Projects','GitHub 项目'], activities:['Recent Activities','活动记录']
};
const hints = {
  education:{en:'University / school, degree, major and dates — to be added after confirmation.',zh:'学校、学位、专业与就读时间待确认后补充。'},
  experience:{en:'Organization, role, dates and publicly shareable contributions — to be added.',zh:'机构、岗位、实习时间与可公开的个人贡献待补充。'},
  awards:{en:'Award, awarding organization, year and level — to be added after verification.',zh:'奖项、颁发机构、年份与获奖级别待核实后补充。'},
  publications:{en:'Titles, authors, venues and publication status — to be added after verification.',zh:'文章标题、作者、期刊或平台与发表状态待核实后补充。'},
  competitions:{en:'Project context, individual contribution and verified outcomes — to be added.',zh:'竞赛与项目背景、个人承担的工作和已核实成果待补充。'},
  projects:{en:'Selected public repositories will be added here.',zh:'在这里补充精选的公开代码仓库。'},
  activities:{en:'Public event notes and everyday moments will be collected here.',zh:'在这里整理适合公开的活动记录与日常片段。'}
};
function entry(item,type) {
  const title=pair(item.title).replaceAll('<div','<span').replaceAll('</div>','</span>').replaceAll('<p','<span').replaceAll('</p>','</span>');
  const image=safeURL(item.image);
  const tags=(item.tags || []).map(tag=>`<span>${esc(typeof tag==='object' ? [tag.en,tag.zh].filter(Boolean).join(' / ') : tag)}</span>`).join('');
  return `<article class="entry ${type==='projects'?'project':''}">
    ${image?`<img class="entry-image" src="${esc(image)}" alt="${esc(typeof item.imageAlt==='object'?[item.imageAlt.en,item.imageAlt.zh].filter(Boolean).join(' / '):item.imageAlt||'')}" loading="lazy">`:''}
    ${item.placeholder?'<span class="placeholder-label"><span lang="en">To be added</span> · 待补充</span>':''}
    <h3>${safeURL(item.url)?link(item.url,title):title}</h3>
    ${pair(item.date,'date')}${pair(item.subtitle,'meta')}${pair(item.authors,'meta')}${pair(item.venue,'meta')}${pair(item.status,'status')}${pair(item.description)}
    ${item.abstract?`<details><summary><span lang="en">Abstract</span> / 摘要</summary>${pair(item.abstract)}</details>`:''}
    ${item.code?link(item.code,'<span lang="en">Repository</span> / 代码仓库'):''}
    ${tags?`<div class="tags">${tags}</div>`:''}
    ${item.links?.length?`<div class="entry-links">${item.links.map(l=>link(l.url,esc([l.label?.en,l.label?.zh].filter(Boolean).join(' / ')))).join('')}</div>`:''}
  </article>`;
}
// Education and internships share three compact text rows beside a local logo.
function historyText(value) {
  if (!value) return '';
  if (typeof value !== 'object') return esc(value);
  return [value.en?`<span lang="en">${esc(value.en)}</span>`:'',value.zh&&value.zh!==value.en?`<span lang="zh-CN">${esc(value.zh)}</span>`:''].filter(Boolean).join(' <span class="history-separator" aria-hidden="true">/</span> ');
}
function historyEntry(item) {
  const logo=safeURL(item.logo);
  return `<article class="history-row">
    <div class="history-logo">${logo?`<img src="${esc(logo)}" alt="${esc(typeof item.title==='object'?[item.title.en,item.title.zh].filter(Boolean).join(' / '):item.title)} Logo" width="68" height="68">`:''}</div>
    <div class="history-copy">
      <h3 class="history-name">${historyText(item.title)}</h3>
      <p class="history-meta">${historyText(item.subtitle)}${item.date?` <span class="history-separator" aria-hidden="true">·</span> <span class="history-date">${historyText(item.date)}</span>`:''}</p>
      <p class="history-description">${historyText(item.description)}</p>
    </div>
  </article>`;
}
function subsection(key) {
  const items=Array.isArray(P[key])?P[key]:[];
  return `<div class="subsection" id="${key}-list"><h2 class="subheading"><span lang="en">${headings[key][0]}</span><span lang="zh-CN">${headings[key][1]}</span></h2>
    ${items.length?items.map(item=>['education','experience'].includes(key)?historyEntry(item):entry(item,key)).join(''):`<div class="empty"><span class="placeholder-label"><span lang="en">To be added</span> · 待补充</span>${pair(hints[key])}</div>`}</div>`;
}
const githubIcon='<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg>';
function render() {
  const name=P.name||{};
  $('#name').innerHTML=typeof name==='object'?`<span lang="en">${esc(name.en||name.zh)}</span>${name.zh&&name.zh!==name.en?`<span lang="zh-CN">${esc(name.zh)}</span>`:''}`:esc(name);
  $('#brand-name').textContent=typeof name==='object'?[name.en,name.zh!==name.en?name.zh:''].filter(Boolean).join(' '):name;
  $('#tagline').innerHTML=pair(P.tagline);
  $('#bio').innerHTML=pair(P.bio);
  $('#bio-note').innerHTML=pair(P.bioNote);
  $('#facts').innerHTML=(P.facts||[]).map(f=>`<div class="fact"><dt>${esc([f.label?.en,f.label?.zh].filter(Boolean).join(' / '))}</dt><dd>${pair(f.value)}</dd></div>`).join('');
  const email=typeof P.email==='string'&&/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(P.email)?`<a href="mailto:${esc(encodeURI(P.email))}"><span lang="en">Email</span> / 邮箱</a>`:'';
  $('#contact').innerHTML=link(P.github,githubIcon+'GitHub')+link(P.orcid,'ORCID · 0009-0005-9432-2653')+email+link(P.cv?.en,'<span lang="en">CV (EN)</span>')+link(P.cv?.zh,'中文简历');
  $('#experience-content').innerHTML=['education','experience','awards'].map(subsection).join('');
  $('#research-content').innerHTML=['publications','competitions','projects'].map(subsection).join('');
  const photos=Array.isArray(P.photos)?P.photos:[];
  $('#activities-content').innerHTML=photos.length?`<div class="gallery">${photos.map(photo=>{
    const src=safeURL(photo.src);
    const alt=typeof photo.alt==='object'?[photo.alt.en,photo.alt.zh].filter(Boolean).join(' / '):photo.alt||'';
    return `<figure><div class="gallery-image">${src?`<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`:'<span>Photo unavailable / 照片暂不可用</span>'}</div><figcaption>${pair(photo.caption)}${pair(photo.date,'meta')}</figcaption></figure>`;
  }).join('')}</div>`:`<div class="gallery-empty"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="6" y="9" width="36" height="30" rx="4"/><circle cx="17" cy="19" r="4"/><path d="m7 34 11-10 8 7 6-5 10 9"/></svg><h2><span lang="en">Moments to keep</span><span lang="zh-CN">日常相册</span></h2>${pair({en:'Photos will be added here. A place for everyday life, journeys, and shared moments.',zh:'照片待补充。留一些空间，收藏日常、旅途与相聚的瞬间。'})}</div>`;
  if (Array.isArray(P.activities)&&P.activities.length) $('#activities-content').insertAdjacentHTML('beforeend',`<div class="content-card activity-notes">${subsection('activities')}</div>`);
  $('#activities-content').querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{
    img.parentElement.textContent='Photo unavailable / 照片暂不可用';
  }));
}
let theme=storage.get('profile-theme');
if(!['system','light','dark'].includes(theme)) theme='system';
function updateTheme() {
  if(theme==='system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme=theme;
  const labels={system:'跟随系统 / System',light:'浅色 / Light',dark:'深色 / Dark'};
  $('#theme').textContent={system:'◐',light:'☼',dark:'☾'}[theme];
  $('#theme').title=`主题 / Theme: ${labels[theme]}`;
  $('#theme').setAttribute('aria-label',$('#theme').title);
}
const pages=['about','experience','research','activities'];
const legacyHashes={education:'experience',awards:'experience',publications:'research',competitions:'research',projects:'research',updates:'activities'};
function navigate(focus=false) {
  const raw=location.hash.slice(1);
  const active=pages.includes(raw)?raw:(legacyHashes[raw]||'about');
  document.querySelectorAll('.page').forEach(el=>{el.hidden=el.id!==active;});
  document.querySelectorAll('#navigation a').forEach(a=>{
    if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  const names={about:'About me · 基本资料',experience:'Experience · 经历',research:'Research & Competitions · 科研竞赛',activities:'Activities · 活动'};
  document.title=`${names[active]} | ${typeof P.name==='object'?P.name.en||P.name.zh:P.name}`;
  if(focus){document.getElementById(active+'-title').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
}
$('#theme').addEventListener('click',()=>{theme=['system','light','dark'][(['system','light','dark'].indexOf(theme)+1)%3];storage.set('profile-theme',theme);updateTheme();});
window.addEventListener('hashchange',()=>navigate(true));
$('.skip').addEventListener('click',event=>{event.preventDefault();$('#main').focus();});
$('footer a').addEventListener('click',event=>{event.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
const photo=$('#photo');
photo.addEventListener('error',()=>{photo.hidden=true;$('#photo-fallback').hidden=false;});
photo.src=safeURL(P.photo)||'me.jpg';
if(photo.complete&&!photo.naturalWidth){photo.hidden=true;$('#photo-fallback').hidden=false;}
render();updateTheme();navigate();
