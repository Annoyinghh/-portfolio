# Personal Portfolio — Zixuan Xue

个人作品集站点（Vite + React 19），可部署到 Cloudflare Pages。

## 预览

本地运行：

```bash
npm install
npm run dev      # http://localhost:5173
```

生产构建：

```bash
npm run build    # 输出到 dist/
npm run preview  # 本地预览生产构建
```

## 编辑内容

所有可编辑内容集中在 [`src/data/site.js`](src/data/site.js)：

- **个人信息** — `profile`（姓名、bio、头像）
- **联系方式** — `contact`（邮箱、链接；搜索 `TODO` 补充 LinkedIn 等）
- **项目** — `projects`（GitHub 仓库自动同步，含私有项目标记）
- **技能** — `skills`
- **经历** — `experience`（搜索 `TODO` 追加实习/工作经历）

## 部署到 Cloudflare Pages

### 方式一：Wrangler CLI

```bash
npm install -g wrangler
npx wrangler pages deploy dist --project-name your-portfolio
```

首次运行会要求登录并创建项目。部署后访问 `<project-name>.pages.dev`。

### 方式二：Git 集成（自动部署）

1. 把本仓库推送到 GitHub（或 GitLab）：`git remote add origin <repo-url> && git push -u origin main`
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. 选择仓库，构建设置填：

   | 设置 | 值 |
   |---|---|
   | Framework preset | `Vite` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

4. 保存后 Cloudflare 会在每次 push 时自动构建部署。

### 自定义域名

Pages 项目 → **Custom domains** → 添加域名（如 `zixuan.dev`），按提示在 DNS 面板加 CNAME 记录即可，Cloudflare 会自动签发 HTTPS 证书。

## 技术栈

- Vite 8 + React 19
- 纯 CSS（无 UI 框架），终端/工程风格设计系统
- 等宽字体 JetBrains Mono + Inter（Google Fonts）

## 结构

```
src/
├── data/site.js          # 站点数据（改这里）
├── components/           # Nav / Hero / Projects / Skills / Experience / Contact / Footer / Reveal
├── App.jsx
└── index.css             # 设计系统（CSS 变量）
```
