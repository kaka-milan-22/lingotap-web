# LingoTap 官网

面向桌面 Chrome 用户的静态产品站。官网使用 Astro 7、TypeScript strict、Tailwind CSS 4、Lucide 和本地 WOFF2。下载按钮直接进入 Chrome Web Store，手机和平板优先体验本地 Demo。生产域名为 [lingotap.kakacn.com](https://lingotap.kakacn.com)。

## 开发

项目根目录是官网本身。使用 Node 24.23.0 和 package.json 指定的 pnpm 版本。

```sh
nvm use
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm dev
```

开发地址为 `http://localhost:4321/`。用 `pnpm build` 输出静态文件到 `dist/`，用 `pnpm preview` 本地预览。测试服务还会加载构建时生成的 CSP。

## 目录

| 路径 | 内容 |
| --- | --- |
| `src/pages/` | 首页、内容页、404、robots.txt |
| `src/components/` | SEO Head、通用布局、导航、安装 CTA、阅读 Demo |
| `src/content/guides/{en,zh-CN}/` | 40 篇独立 Markdown 文章 |
| `src/lib/locales/` | 八种语言的产品、隐私和开发者文案 |
| `src/styles/` | 两套 Design Tokens、响应式版式、字体和交互样式 |
| `public/media/` | Alpine 插画、功能截图、发音、开发者头像和分享图 |
| `public/brand/`、`public/licenses/` | 品牌资源及随附许可 |
| `scripts/`、`tests/` | CSP、Sitemap 日期、本地服务、SEO、Lighthouse、Playwright |
| `reports/` | 本地测试生成的截图和审计报告 |

## 验证

需要桌面 Google Chrome 和 Playwright WebKit。首次运行跨浏览器测试前执行 `pnpm exec playwright install webkit`。纯静态部署无需浏览器。

```sh
pnpm check
pnpm build
pnpm test
pnpm test:seo
pnpm audit:lh
```

Playwright 覆盖 10 个指定 viewport、Light/Dark 切换、FAQ、导航、触摸和键盘交互、发音与收藏、分享及安装链接。axe 检查首页两种主题的可自动检测项目。SEO 测试启动本地 HTTP 服务，对构建结果逐页校验。Lighthouse 分别以 mobile 和 desktop 设置测试英文首页，生成 HTML 与原始 JSON。测试使用隔离的浏览器会话。

## 产品与素材来源

产品说明以 2026-12-12 核对的 `code` 分支为准。该分支的八语言更新晚于原始 v1.0.7 tag。官网更新时应分别核实源码和商店版本。[源码快照](https://github.com/kaka-milan-22/LingoTap/tree/2dfb7d737f7f486fd89420e21c447380192d7856) · [Privacy Policy](https://github.com/kaka-milan-22/LingoTap/blob/code/PRIVACY.md) · [Release](https://github.com/kaka-milan-22/LingoTap/releases/tag/v1.0.7)

Logo 来自扩展原图，功能截图来自仓库的各语言商店素材，Alpine 插画取自本项目提供的设计稿。Hero 使用预设词义与本地录音，收藏状态作用于当前页面。发音由 Vealhurl 录制，按 CC BY-SA 4.0 分发，本地版本转码为 MP3。原始作品和许可见 [发音署名](public/licenses/pronunciation.txt)。

开发者头像来自 GitHub 公开资料。GitHub 图标来自 Primer Octicons，X 图标来自官方品牌资源。IT Tools 的仓库主页指向 tools.kakacn.com。[GitHub Profile](https://github.com/kaka-milan-22) · [IT Tools 仓库](https://github.com/kaka-milan-22/it-tools) · [AnB 仓库](https://github.com/kaka-milan-22/AnB) · [Octicons](https://github.com/primer/octicons) · [X Brand Toolkit](https://about.x.com/en/who-we-are/brand-toolkit)

配置与维护见 [部署说明](DEPLOYMENT.md)、[SEO 手册](SEO.md) 和 [内容指南](CONTENT_GUIDE.md)。

技术审计与内容运营见 [审计结论](docs/seo-audit.md)、[页面与关键词](docs/keyword-mapping.md)、[内容策略](docs/content-strategy.md)、[Search Console](docs/google-search-console.md) 和 [90 天计划](docs/seo-growth-plan.md)。开发者邮箱统一维护在 `src/lib/site.ts`。

公开站点日常检查使用 `pnpm seo:health`。[SEO monitoring](docs/seo-monitoring.md) · [Distribution](docs/distribution.md)。
