/* 只在这里维护公开内容。中英文成对填写；不要提交私人笔记或内部资料。 */
window.PROFILE = {
  name: { zh: 'jeffreyzhjin', en: 'jeffreyzhjin' },
  photo: 'me.jpg',
  tagline: { zh: '个人经历 · 作品 · 成长记录', en: 'Experiences, projects & a work in progress' },
  bio: { zh: '欢迎来到我的个人主页。这里记录我的学习、实践与作品，也为每个阶段的探索留下一份档案。', en: 'Welcome to my personal corner of the web. A place to collect what I learn, what I make, and the experiences along the way.' },
  bioNote: { zh: '个人背景与兴趣方向待补充。以下标有“待补充”的栏目为内容占位，不代表已取得的经历或成果。', en: 'Background and interests will be added here. Sections marked “To be added” are placeholders, not claims of experience or achievements.' },
  github: 'https://github.com/jeffreyzhjin',
  /* 仅添加愿意公开的联系渠道；留空则隐藏。 */
  email: '',
  cv: { zh: '', en: '' },
  education: [],
  experience: [],
  publications: [],
  competitions: [],
  awards: [],
  /* 基本资料未确认，显示明确占位。可增加 { label:{en:'...',zh:'...'}, value:{en:'...',zh:'...'} }。 */
  facts: [
    { label: { en: 'Current role', zh: '当前身份' }, value: { en: 'To be added', zh: '待补充' } },
    { label: { en: 'Interests', zh: '兴趣方向' }, value: { en: 'To be added', zh: '待补充' } }
  ],
  /* 活动与日常相册：仅使用本人允许公开的照片，不放精确地址。 */
  activities: [],
  photos: [],
  projects: [{
    title: { zh: '中英文双语个人主页', en: 'Bilingual personal website' },
    description: { zh: '一个持续维护的个人空间，用于整理经历、文章与项目。', en: 'An evolving personal space for experiences, writing and projects.' },
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/jeffreyzhjin/jeffreyzhjin.github.io'
  }]
};
