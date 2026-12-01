# 个人主页 / Personal website

中英文在同一页面配对显示，不再有语言切换或两个语言版本。顶部导航整合为四个主栏目，通过地址中的 `#about`、`#experience`、`#research`、`#activities` 切换；刷新、浏览器前进后退及直接链接均可使用。

| 主栏目 | 内容 |
| --- | --- |
| About me / 基本资料 | 照片、姓名、简介、当前身份、兴趣、公开联系方式 |
| Experience / 经历 | 教育经历、实习经历、荣誉奖项 |
| Research & Competitions / 科研竞赛 | 发表文章、竞赛项目、GitHub 项目 |
| Activities / 活动 | 日常相册、活动记录 |

## 预览与发布

直接打开 `index.html`，或在本目录运行 `python -m http.server 8000` 后访问 `http://localhost:8000`。纯静态，无需安装包或构建。通过原仓库草稿 PR 审查后合并到 Pages 发布分支；本方案不更改既有 Pages 配置。

## 内容维护

只需修改 `content.js`；`index.html` 为结构，`styles.css` 为样式，`app.js` 为配对渲染与交互。

所有双语字段采用 `{ en: 'English text', zh: '中文内容' }`，英文与中文同时展示。若两者完全相同（例如用户名），只显示一次。无需手写 HTML，文本会自动转义。只允许 HTTPS 链接和安全的本地相对路径。

`name`、`tagline`、`bio`、`bioNote` 管理简介；`facts` 管理基本资料；`email`、`cv.en`、`cv.zh` 留空时不显示联系方式或下载入口。

教育、实习、奖项、文章、竞赛、GitHub 项目分别修改 `education`、`experience`、`awards`、`publications`、`competitions`、`projects` 数组。空数组显示明确待补充。条目格式如下，填完所有占位再删除 `placeholder`：

```javascript
{
  placeholder: true,
  title: { en: 'To be added: institution / project', zh: '待补充：机构或项目名称' },
  subtitle: { en: 'To be added: degree / role', zh: '待补充：学位或岗位' },
  date: { en: 'To be added: dates', zh: '待补充：起止时间' },
  description: { en: 'To be added: public contribution', zh: '待补充：可公开的个人贡献' },
  tags: ['Optional tag'],
  url: ''
}
```

文章还可使用双语字段 `authors`、`venue`、`status`、`abstract`，以及 `image`、`imageAlt`（双语）、`code`。发表状态、作者排序、DOI 等请按核实后的实际情况填写。

## 添加日常照片与活动

把可以公开的照片放入 `photos/` 文件夹，在 `photos` 数组添加：

```javascript
{
  src: 'photos/example.jpg',
  alt: { en: 'Describe the photo for accessibility', zh: '描述照片内容，方便无障碍阅读' },
  caption: { en: 'English caption', zh: '中文照片说明' },
  date: { en: '2026.12', zh: '2026 年 12 月' }
}
```

以上仅为字段示例，默认相册为空，没有虚构日常照片。`activities` 可按通用条目格式填写活动记录，非空时显示在相册下方。支持响应式网格与图片缺失提示。

## 公开范围与原文件

GitHub Pages 和公开仓库不是私人存储：不要提交私人日记、精确住址、证件信息、内部项目材料等。照片上传前自行确认愿意公开，并移除定位等不适合公开的元数据。姓名、身份、教育、实习、论文及奖项未核实部分保持占位；没有沿用原页面“陈皓”等示例事实，也没有照抄参考截图中他人的经历。

`me.jpg` 保持原始文件不变（实际格式为 PNG，1254 × 1254，无 EXIF）。Git blob SHA：`343df0730bd8fcf979f9cace444c5ba8a4466389`。原 `index.html` 保留在提交 `feb4410618738a8b060c2a7b2853b0098dd4d48b` 的 Git 历史中。本次修改继续使用同一草稿 PR，未合并到线上。

## 设计与验证

参考最新截图的同页双语、顶部导航与酒红色视觉方向。三种主题（系统、浅色、深色）记住选择，不调用第三方接口，无追踪脚本或远程字体。浏览器禁止存储时仍可使用。

已用真实 Chrome 检查四个导航、中英文同时展示、栏目直达与刷新、前进后退、主题记忆、320/375/768/1024/1440px 四页布局、双语摘要、相册照片与说明、内容转义、危险链接过滤、存储受限和图片缺失降级。无 JavaScript 运行错误，并已查看桌面及手机截图。
