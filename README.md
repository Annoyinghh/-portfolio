# 薛梓炫 · 个人作品集

## 本地预览

使用 Node.js 24，执行以下命令。

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

如果 Windows 沙箱限制 Vite 启动子进程，构建或预览命令可追加 `-- --configLoader native`。

项目数据集中在 [src/data/site.js](src/data/site.js)，截图说明在 [src/data/projectShots.js](src/data/projectShots.js)。页面按「校样」的样子排版，像翻书一样左右翻页（方向键、底栏按钮、触屏左右滑都可以，超过一屏的页在页内上下滚动），依次是封面、经历、目录、五件作品、技术栈、项目索引和关于，每一段都有锚点（`#experience`、`#works`、`#agent-memory`、`#stack`、`#archive`、`#about` 等）。站点面向实习和兼职招聘，经历页的数字来自 `public/resume.pdf`。现用图片放在 `src/assets/`，通过 Vite 导入。简历和旧图片 URL 由 `public/` 提供。

### 字体

页面用思源宋体、霞鹜文楷、Bodoni Moda 和 IBM Plex Mono，均为 OFL 授权。[scripts/fonts.mjs](scripts/fonts.mjs) 只保留站内实际出现的字，生成到 `src/assets/fonts/`，全部字体合计约 290 KB。

- 改了文案后，`npm run dev` 和 `npm run build` 会自动重新裁剪，生成的文件需要一起提交。
- 第一次裁剪要从 jsDelivr 下载原始字体，之后缓存在 `node_modules/.cache/proof-fonts/`。文案没变时构建不联网。
- `npm run fonts` 可以强制重新生成。
- 特粗宋体只收标题类字段（`name`、`headline`、`title` 等）和组件里的界面文字，红色楷体只收 `decision` 和 `hand` 字段。新增这两类文字时沿用这些字段名，否则会退回系统字体。

## GitHub 与 Cloudflare Pages

当前线上站点是 Cloudflare Pages 直接上传的项目 `xuezx`，域名 `https://xuezx.pages.dev`。重新部署：

```bash
npm run build
npx wrangler pages deploy dist --project-name=xuezx --branch=main --commit-dirty=true
```

`wrangler` 使用本机已登录的 Cloudflare 账号（OAuth 凭证在 `~/.wrangler`）。也可以在 Cloudflare 控制台打开 **Workers & Pages**。新站通过 **Create application → Pages → Connect to Git** 连接 GitHub 仓库 `Annoyinghh/-portfolio`。已有 Pages 项目直接在原项目中核对下列构建配置。
2. 生产分支选 `main`，根目录选仓库根目录。构建命令填 `npm run build`，输出目录填 `dist`，构建环境变量 `NODE_VERSION` 填 `24`。Git 集成会在推送后构建与部署，其他分支可用于预览。
3. 在 Pages 项目的 **Custom domains** 绑定自定义域名，按提示完成 DNS 验证。访客通过该域名访问，GitHub 用于保存代码和触发构建。

[Pages Git 集成](https://developers.cloudflare.com/pages/get-started/git-integration/) · [绑定自定义域名](https://developers.cloudflare.com/pages/configuration/custom-domains/)

### 静态图片交付

图片、字体和网页从同一个域名发送，不依赖第三方字体服务。项目图使用 WebP 和懒加载，加载前先显示内嵌的小预览图。Vite 给图片、JS 和 CSS 生成带内容哈希的文件名。[public/_headers](public/_headers) 只给 `/assets/*` 设置一年浏览器缓存与 `immutable`，更新图片会生成新 URL。HTML 保留 Pages 的默认缓存策略，过期资源 URL 返回 404。

Pages 已有 CDN 缓存。这个作品集的图片是公开静态文件，由 CDN 和浏览器按 URL 缓存即可。Redis 适合应用侧缓存，例如午餐推荐服务的餐厅数据。静态图片接 Redis 需要额外的应用服务和网络请求。

如果后续加入大量原图或视频，需要独立于站点构建更新，可以把那部分素材迁到 R2。为公开素材桶绑定专用域名，采用带版本或哈希的对象名，并设置对象的 `Cache-Control`。在域名上检查缓存规则和响应头，`r2.dev` 用于开发，生产缓存使用 R2 自定义域名。

[Pages 静态资源和缓存](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [Pages 响应头](https://developers.cloudflare.com/pages/configuration/headers/) · [R2 的 CDN 缓存](https://developers.cloudflare.com/cache/interaction-cloudflare-products/r2/)

### 中国大陆访问验收

上线后，用中国大陆电信、联通、移动至少各一处网络，在无代理环境下用手机和桌面访问自定义域名。首次打开确认首页、首屏图和案例图都能加载，再刷新查看浏览器缓存。可从浏览器开发者工具检查资源的状态码、`Content-Type` 和 `Cache-Control`，也可复制一张图的完整地址后重复请求。

```bash
curl -sSI https://你的域名/assets/构建生成的图片文件名.webp
```

预期图片返回 `200`、`Content-Type: image/webp` 和 `Cache-Control: public, max-age=31536000, immutable`。`CF-Cache-Status` 可辅助判断边缘缓存，缓存命中会随访问节点和缓存状态变化。

Cloudflare 全球网络上的自定义域名仍需要实测大陆各地的可达性和速度。如果业务要求稳定的大陆节点覆盖，可评估用已备案域名接入大陆静态托管、对象存储和 CDN。Cloudflare China Network 是企业计划的单独订阅，需要有效 ICP 备案或许可证。产品清单列有 Workers 静态资源，采用该路线前应和 Cloudflare 确认迁移方案及 R2 的大陆接入限制。

[China Network 的订阅和备案要求](https://developers.cloudflare.com/china-network/) · [大陆可用产品与 R2 限制](https://developers.cloudflare.com/china-network/reference/available-products/)
