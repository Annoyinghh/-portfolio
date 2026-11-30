# 薛梓炫作品集 · 协作说明

## 命令

```bash
npm run dev      # 本地预览
npm run lint     # oxlint
npm run build    # 生产构建，输出到 dist/
npm run fonts    # 强制重新裁剪字体
```

改完后至少跑 `npm run lint` 和 `npm run build`。

## 结构

- `src/data/site.js`：个人信息、求职意向（`seeking`）、封面文案、实习经历（`experience`）、教育、奖项、五件作品、项目索引、技术栈。改文案只动这里。
- `src/data/projectShots.js`：每件作品的截图、标题和说明。
- `src/components/`：`Cover`（封面）、`Experience`（实习、教育、竞赛）、`Works`（目录和作品章节）、`Closing`（技术栈、索引、关于）、`Chrome`（顶栏、底栏标尺和翻页逻辑）、`Marks`（裁切线、套准标、手写箭头、印章等 SVG）。
- `src/index.css`：颜色、字体、通用样式。各组件的样式在同名 `.css` 里。
- 左右翻页，没有路由。`main.book` 是横向的滚动容器，它的每个直接子元素就是一页，页序由 `site.js` 的 `pages` 决定，两边必须一一对应。内容超过一屏的页在页内上下滚动。
- 每页的 `id` 就是锚点：`#experience`、`#works`、`#<项目 id>`、`#stack`、`#archive`、`#about`。站内 `href="#id"` 的链接由 `Chrome.jsx` 统一接管成翻页，新增链接不用另写逻辑。
- 翻页方式：左右方向键、底栏的上一页/下一页和刻度、触屏左右滑、滚到页尾后停一下再继续滚。这些都在 `Chrome.jsx` 里。
- 每页的上下内边距要让出顶栏 `--bar` 和底栏 `--foot`。页内的绝对定位元素以页为参照（`.book > *` 是 `position: relative`）。
- 站点用途是找实习和兼职。实习经历、成绩和奖项都来自 `public/resume.pdf`，改数字前先对一下简历，两边要一致。
- `mockups/`：部分作品截图是用 HTML 模拟的，`mockups/render.mjs` 负责渲染成 WebP。这些图的说明以「界面示意」开头。

## 设计约定

整站是一份「校样」：黑色是印出来的正文，红色是校对的红笔（批注、圈点、印章、当前状态），蓝色是版面辅助线（裁切线、基线、标尺）。新增内容时沿用这三种角色，不要再加别的强调色。

- 标题用 `var(--display)`，正文用 `var(--song)`，红笔批注用 `.hand`，标签和英文小字用 `.label`，斜体数字和英文用 `.en`。
- 进入视口的动画统一用 `data-reveal`，标题用 `data-reveal="register"`（套准效果）。
- 实习成果用「红笔改正」表示：`before` 是印刷的旧数字（会被划掉），`hand` 是红笔写的新数字。没有旧数字时只写 `hand`。
- 页面只做浅色，不做深色模式。

## 字体

字体由 `scripts/fonts.mjs` 按站内文字裁剪，输出到 `src/assets/fonts/`（需要提交）。它同时是 Vite 插件，文案变了会自动重新生成。

- 特粗宋体只包含 `site.js` 里 `name`、`headline`、`title`、`head`、`tail`、`stop`、`before` 字段的字，加上组件源码里出现的字。
- 楷体只包含 `decision` 和 `hand` 字段的字。
- 用到这两种字体的新文案必须放进这些字段，否则缺字会退回系统字体。
- 首次生成需要联网访问 jsDelivr。

## 其他

- 这台机器只有 PowerShell。命令行里直接写中文或弯引号会乱码，含中文的文件用编辑器工具改。
- 旧版（星云与塔罗牌）的完整工作区保存在 git 引用 `refs/backup/pre-redesign`。`src/assets/flight/`、`src/assets/tarot-back.webp`、`src/assets/face-topology.obj` 是旧版素材，现在没有被引用。
