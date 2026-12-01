# 双语个人主页 / Bilingual personal website

为 `jeffreyzhjin/jeffreyzhjin.github.io` 制作的纯静态主页，无构建依赖。保留原仓库 `me.jpg`；原 `index.html` 可从 Git 历史恢复。本次修改应通过独立分支和 PR 审查后再合并至 Pages 分支。

## 预览与发布

直接打开 `index.html` 即可预览。也可以在本目录运行 `python -m http.server 8000` 后访问 `http://localhost:8000`。无需安装包。

合并至原仓库的 GitHub Pages 发布分支后，由既有 Pages 设置发布；本方案不更改 Pages 配置，也不引入其他托管服务。

## 日常维护

所有个人内容在 `content.js`；布局在 `index.html`，样式在 `styles.css`，双语界面与交互在 `app.js`。

中英文值均采用 `{ zh: '中文内容', en: 'English content' }`，默认英文，记住访客语言选择。主题依次为跟随系统、浅色、深色。禁用浏览器存储时仍可切换，刷新后恢复默认。

目前仅确认了 GitHub 用户名及主页仓库。原页面“陈皓”、学校、论文、奖项、示例邮箱和仓库均未作为个人事实沿用；旧对话助手推测的学校、实习机构与未来入学日期也未沿用。空数组显示明确“待补充”占位，不代表无经历或已获成果。

修改 `name`、`tagline`、`bio`、`bioNote` 后填写对应数组：

| 数组 | 内容 |
| --- | --- |
| education | 教育经历 |
| experience | 实习经历 |
| publications | 发表文章 |
| competitions | 竞赛与项目 |
| awards | 荣誉奖项 |
| projects | 精选 GitHub 项目 |
| updates | 近期动态 |

每条内容格式（复制到相应数组内，替换所有占位后删除 `placeholder`）：

```javascript
{
  placeholder: true,
  title: { zh: '待补充：学校或机构', en: 'To be added: institution' },
  subtitle: { zh: '待补充：学位或岗位', en: 'To be added: degree or role' },
  date: { zh: '待补充：起止时间', en: 'To be added: dates' },
  description: { zh: '待补充：可公开的个人贡献', en: 'To be added: public contribution' },
  tags: ['Optional tag'],
  url: ''
}
```

文章还可填写 `authors`、`venue`、`status`、`abstract`（均为中英文对象）、`image`（本地图路径）、`imageAlt`（中英文对象）、`code`（代码链接）。作者排序、发表状态、日期和 DOI 必须核实，投稿不写成录用。不填写的字段直接省略。

`email` 默认为空；`cv.zh`、`cv.en` 为空时隐藏下载入口。准备好公开版简历后加入本地文件路径。只有 HTTPS 链接和安全的本地相对路径会显示为链接；不依赖第三方接口，不自动拉取仓库，也不展示虚构 Star 或 Fork 数据。

## 公开与私人内容

这是公开的 GitHub Pages，所有已提交源码和内容都可能被访问，包括不显示在界面上的字段。不要把私人笔记、手机号、家庭住址、证件信息、客户名称、内部咨询材料或财务数据放入仓库。私人档案请保存在仓库外的私有位置。修改内容前先确认是否适合公开。

## 原始资料与还原

原始版本：`feb4410618738a8b060c2a7b2853b0098dd4d48b`。

原 `index.html` blob：`ab89debfb957c3e58970e765d8ed4eeca28fc224`。

原 `me.jpg` blob：`343df0730bd8fcf979f9cace444c5ba8a4466389`，保持不变。注意实际文件内容为 PNG，保留用户原文件名，浏览器可按内容识别。

参考了用户截图中的侧栏与内容布局。参考网址 `https://sunmoumou1.github.io/` 本次读取失败，未声称复刻其当前内容。未加入访问追踪、远程字体或第三方脚本。

## 已完成验证

通过真实 Chrome 浏览器检查：中英文切换及刷新记忆、三种主题状态、320/375/768/1024/1440px 两种语言下无页面横向溢出、栏目跳转、文章摘要展开、HTML 转义与危险链接过滤、浏览器存储不可用与头像缺失时的降级。没有 JavaScript 运行错误。已查看桌面与手机截图。下载原图后计算 Git blob 哈希，与原仓库完全一致，图片无 EXIF 字段。
