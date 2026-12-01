# 张进 Jin Zhang · 个人主页

白底蓝灰配色，中英文同页显示，顶部四栏目导航。纯静态 HTML/CSS/JS，无构建依赖。

| 栏目 | 内容 |
| --- | --- |
| About me / 基本资料 | 新形象照、简介、教育背景、研究与实践方向、技能、GitHub、ORCID、邮箱 |
| Experience / 经历 | 两段教育背景、两段实习、奖学金与荣誉 |
| Research / 科研竞赛 | 三篇已发表论文、三篇审稿中论文、七项竞赛与科研项目、五个代码仓库 |
| Activities / 活动 | 田野调研、志愿宣讲、戏剧活动与日常相册位置 |

## 预览与发布

直接打开 `index.html`；也可在本目录运行 `python -m http.server 8000`，访问 `http://localhost:8000`。顶部导航支持直接访问 `#about`、`#experience`、`#research`、`#activities`、浏览器前进后退及刷新。

本次通过原仓库草稿 PR 审查，未修改 Pages 配置。合并到 Pages 发布分支后才会替换线上主页。

## 更新内容

在 `content.js` 集中维护文字。双语字段格式为 `{ en: 'English', zh: '中文' }`，两种语言同时显示。纯文本字段也可直接用字符串。自动转义文本，只允许 HTTPS 和安全本地路径。

`facts` 为基本资料；`education`、`experience`、`awards` 为经历；`publications`、`competitions`、`projects` 为科研竞赛；`activities`、`photos` 为活动与相册。

普通条目支持 `title`、`subtitle`、`date`、`description`、`status`、`tags`、`url`。论文还支持 `authors`、`venue`、`abstract`、`image`、`imageAlt`、`code`。`links` 可添加 `{ label: { en: 'Live demo', zh: '在线演示' }, url: 'https://...' }`。

照片放入 `photos/` 目录，在 `photos` 数组填写：

```javascript
{
  src: 'photos/example.jpg',
  alt: { en: 'Accessible description', zh: '照片内容说明' },
  caption: { en: 'English caption', zh: '中文照片说明' },
  date: { en: '2026.12', zh: '2026 年 12 月' }
}
```

未收到日常照片，相册当前为空。`cv.en`、`cv.zh` 未填写时隐藏简历下载。

## 来源与原文件

资料依据用户截图、GitHub 个人介绍及项目 README 填入；三篇已发表文章核对期刊页面。来源与疑点见 `CONTENT_SOURCES.md`。人大为已推免、预计 2027 年入学。实习依据原“设计双语个人主页”对话及参考截图补充；中智日期未注明，未补写。教育和实习使用同一横向 Logo 与三行文字结构，标识本地存放，来源见 `assets/logos/SOURCES.md`。

头像为用户指定的新形象照，`portrait.jpg`（640 × 768）只做尺寸与格式优化，未改变外貌，原始文件未修改。旧 `me.jpg` 保留在仓库，原主页和历次修改可从 Git 历史恢复。

请只提交适合公开的内容。联系方式使用用户指定的邮箱与公开账号；私人笔记、住址、证件、政治身份和内部材料不存入网站。照片上传前先移除定位等不适合公开的元数据。

主题支持系统、浅色、深色并记住选择；存储受限时仍可使用。无访问追踪、远程字体或第三方运行脚本。

## 验证

已通过真实 Chrome 检查四页在 320/375/768/1024/1440px 下无页面横向溢出、顶部导航、双语配对、刷新与前进后退、主题记忆、邮箱与 ORCID、新头像加载、图片和存储受限降级。另核对内容数量与论文状态（3 篇已发表、3 篇审稿中），并查看桌面和手机截图。无 JavaScript 运行错误。
