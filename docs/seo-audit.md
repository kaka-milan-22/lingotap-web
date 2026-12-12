# LingoTap SEO 与联系方式验收

## 线上基线与本地构建

| 检查项 | 上线前生产基线 | 发布版本 |
|---|---:|---:|
| Sitemap 中可索引 URL | 54 | 84 |
| 英文 / 简中页面 | 15 / 15 | 27 / 27 |
| 其余六种语言，每种 | 4 | 5 |
| Guides 正文 | 20 | 40 |
| 首页最大点击深度 | 3 | 3 |
| 断链 / 孤立页 / 重复元数据 | 0 / 0 / 0 | 0 / 0 / 0 |
| Structured Data 错误 | 0 | 0 |
| SEO 警告 | 42 | 40 |

现网普通 HTTP 客户端可取得完整 HTML、robots.txt、XML Sitemap 及其列出的页面。正式域名允许抓取，pages.dev 根域返回 X-Robots-Tag noindex。/en/、/en/guides/、/guides 均一次跳转至正式带尾斜杠 URL。实际选定的 Canonical、Googlebot 渲染与索引状态须由所有者在 Search Console 查看。以上数值不含独立返回 404 的错误页。[线上报告](../reports/seo-production.md) · [逐 URL 与重定向记录](../reports/seo-production.json)

上线前 20 篇文章均缺少明确作者和 datePublished，两种 Guides 索引缺少 CollectionPage。2026-12-12 发布时，20 篇新稿记录了实际首次公开日。现有 40 条提示全部为指南待确认作者署名。[上线前报告](https://github.com/kaka-milan-22/lingotap-web/blob/69b948d/reports/seo-production.md) · [当前本地报告](../reports/seo-audit.md) · [当前生产报告](../reports/seo-production.md)

正式部署为 Cloudflare Pages `10b06bce`，站点源代码提交为 `69b948d`。已通过正式域名复核原生邮件链接与移动端复制反馈。联系方式测试仅验证真实 href，涉及 Analytics 的交互测试在浏览器内取消协议导航，防止 macOS 打开邮件草稿。Search Console 提交尚待具有站点权限的 Google 账号完成授权。

## 实施与复核

首页采用八语言产品描述并加入精选指南入口。英中各有六组指南及一条 Developer English 学习路径。每篇文章链接 3–5 篇同语言相关文章。40 张文章 Open Graph 图均使用本地原版 Logo 和对应标题，1200×630。Article、WebPage、CollectionPage、ItemList 和 BreadcrumbList 对应可见内容，语言对应链接按真实页面生成。单语言文章发布前核对其语言选择器、x-default 和内容。

Contact 在八种语言均为静态 ContactPage，含邮箱、GitHub、X、Issue、功能建议和私下反馈。Privacy 与 Footer 提供入口。About 的 Person 与邮箱共用全局配置。链接使用 Cloudflare 支持的 HTML 注释保留原生 mailto，包括关闭 JavaScript 的访问者。公开页面不需要提交表单。[Cloudflare Email Obfuscation 文档](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/)

自动测试启动带生产 CSP 的本地静态服务。对每页检查 HTTP 状态、HTML lang、H1、唯一元数据、绝对 Canonical、对应译本、双向 hreflang、JSON-LD、图片、链接、可达深度、禁用 JavaScript 后的正文及横向溢出。扩展说明以官方代码分支和发行说明为准。编辑与实现依据见 [Google Search Essentials](https://developers.google.com/search/docs/essentials)、[本地化页面](https://developers.google.com/search/docs/specialty/international/localized-versions) 与 [Article](https://developers.google.com/search/docs/appearance/structured-data/article)。

## 交付文件

[逐页 Keyword Mapping](keyword-mapping.md) 覆盖 84 个 URL。[逐篇修改与新增内容](content-strategy.md) 列出十组扩写和十组新增文章。[Search Console 手册](google-search-console.md) 与 [90 天运营计划](seo-growth-plan.md) 用于发布后复核。Playwright 人工审图样本保存在 reports/phase2，Lighthouse 原始结果在 reports/lighthouse。字段数据、GA4 真实转化和商店安装数需要正式发布后的数据。

## 最终本地回归

Type Check 0 错误，构建生成 84 个可索引页面及一页 404。58 个 Playwright 测试全部通过。移动端矩阵覆盖 Chromium / WebKit、五种 viewport、八种语言与两套主题。复制状态、重复点击、Clipboard 被拒、发音失败与安全区布局均有对应实现；物理设备 Safari 工具栏需要实机确认。

|首页 Lighthouse|Performance|Accessibility|Best Practices|SEO|LCP|CLS|
|---|---:|---:|---:|---:|---:|---:|
|mobile|97|100|100|100|2.03s|0.087|
|desktop|100|100|100|100|0.42s|0.021|

Lighthouse 为本地实验室数据；INP 和第 75 百分位需要上线后的现场样本。

<details><summary>修改与新增文件清单</summary>

- `.gitignore`
- `CONTENT_GUIDE.md`
- `README.md`
- `SEO.md`
- `docs/content-strategy.md`
- `docs/google-search-console.md`
- `docs/keyword-mapping.md`
- `docs/seo-audit.md`
- `docs/seo-growth-plan.md`
- `package.json`
- `playwright.config.ts`
- `public/media/en-02-context-400.webp`
- `public/media/en-04-vocabulary-400.webp`
- `public/media/en-provider-settings-400.webp`
- `public/media/en-provider-settings-800.webp`
- `public/media/es-02-context-400.webp`
- `public/media/es-04-vocabulary-400.webp`
- `public/media/fr-02-context-400.webp`
- `public/media/fr-04-vocabulary-400.webp`
- `public/media/guides/en/build-an-english-vocabulary-list.jpg`
- `public/media/guides/en/english-for-remote-software-engineers.jpg`
- `public/media/guides/en/english-vocabulary-for-devops-engineers.jpg`
- `public/media/guides/en/how-to-configure-ai-providers.jpg`
- `public/media/guides/en/how-to-use-lingotap.jpg`
- `public/media/guides/en/learn-english-phrasal-verbs-in-context.jpg`
- `public/media/guides/en/learn-english-reading-github.jpg`
- `public/media/guides/en/learn-english-reading-technical-documentation.jpg`
- `public/media/guides/en/learn-english-reading-wikipedia.jpg`
- `public/media/guides/en/learn-english-vocabulary-in-context.jpg`
- `public/media/guides/en/learn-english-while-browsing.jpg`
- `public/media/guides/en/listen-to-english-pronunciation-in-chrome.jpg`
- `public/media/guides/en/practice-english-pronunciation-online.jpg`
- `public/media/guides/en/read-english-news-without-translating-every-word.jpg`
- `public/media/guides/en/read-english-websites-for-language-learning.jpg`
- `public/media/guides/en/read-kubernetes-documentation-in-english.jpg`
- `public/media/guides/en/remember-english-words-with-real-sentences.jpg`
- `public/media/guides/en/save-english-words-while-reading.jpg`
- `public/media/guides/en/translate-selected-text-in-chrome.jpg`
- `public/media/guides/en/use-ai-to-learn-english.jpg`
- `public/media/guides/zh-CN/build-an-english-vocabulary-list.jpg`
- `public/media/guides/zh-CN/english-for-remote-software-engineers.jpg`
- `public/media/guides/zh-CN/english-vocabulary-for-devops-engineers.jpg`
- `public/media/guides/zh-CN/how-to-configure-ai-providers.jpg`
- `public/media/guides/zh-CN/how-to-use-lingotap.jpg`
- `public/media/guides/zh-CN/learn-english-phrasal-verbs-in-context.jpg`
- `public/media/guides/zh-CN/learn-english-reading-github.jpg`
- `public/media/guides/zh-CN/learn-english-reading-technical-documentation.jpg`
- `public/media/guides/zh-CN/learn-english-reading-wikipedia.jpg`
- `public/media/guides/zh-CN/learn-english-vocabulary-in-context.jpg`
- `public/media/guides/zh-CN/learn-english-while-browsing.jpg`
- `public/media/guides/zh-CN/listen-to-english-pronunciation-in-chrome.jpg`
- `public/media/guides/zh-CN/practice-english-pronunciation-online.jpg`
- `public/media/guides/zh-CN/read-english-news-without-translating-every-word.jpg`
- `public/media/guides/zh-CN/read-english-websites-for-language-learning.jpg`
- `public/media/guides/zh-CN/read-kubernetes-documentation-in-english.jpg`
- `public/media/guides/zh-CN/remember-english-words-with-real-sentences.jpg`
- `public/media/guides/zh-CN/save-english-words-while-reading.jpg`
- `public/media/guides/zh-CN/translate-selected-text-in-chrome.jpg`
- `public/media/guides/zh-CN/use-ai-to-learn-english.jpg`
- `public/media/it-02-context-400.webp`
- `public/media/it-04-vocabulary-400.webp`
- `public/media/ja-02-context-400.webp`
- `public/media/ja-04-vocabulary-400.webp`
- `public/media/ko-02-context-400.webp`
- `public/media/ko-04-vocabulary-400.webp`
- `public/media/zh_CN-02-context-400.webp`
- `public/media/zh_CN-04-vocabulary-400.webp`
- `public/media/zh_CN-provider-settings-400.webp`
- `public/media/zh_CN-provider-settings-800.webp`
- `public/media/zh_TW-02-context-400.webp`
- `public/media/zh_TW-04-vocabulary-400.webp`
- `reports/seo-audit.json`
- `reports/seo-audit.md`
- `reports/seo-production.json`
- `reports/seo-production.md`
- `scripts/dates.mjs`
- `scripts/guide-images.mjs`
- `scripts/seo.mjs`
- `src/components/CopyLink.astro`
- `src/components/Demo.astro`
- `src/components/DeveloperPath.astro`
- `src/components/DeveloperProfile.astro`
- `src/components/Head.astro`
- `src/components/Home.astro`
- `src/components/Install.astro`
- `src/components/Layout.astro`
- `src/content.config.ts`
- `src/content/guides/en/build-an-english-vocabulary-list.md`
- `src/content/guides/en/english-for-remote-software-engineers.md`
- `src/content/guides/en/english-vocabulary-for-devops-engineers.md`
- `src/content/guides/en/how-to-configure-ai-providers.md`
- `src/content/guides/en/how-to-use-lingotap.md`
- `src/content/guides/en/learn-english-phrasal-verbs-in-context.md`
- `src/content/guides/en/learn-english-reading-github.md`
- `src/content/guides/en/learn-english-reading-technical-documentation.md`
- `src/content/guides/en/learn-english-reading-wikipedia.md`
- `src/content/guides/en/learn-english-vocabulary-in-context.md`
- `src/content/guides/en/learn-english-while-browsing.md`
- `src/content/guides/en/listen-to-english-pronunciation-in-chrome.md`
- `src/content/guides/en/practice-english-pronunciation-online.md`
- `src/content/guides/en/read-english-news-without-translating-every-word.md`
- `src/content/guides/en/read-english-websites-for-language-learning.md`
- `src/content/guides/en/read-kubernetes-documentation-in-english.md`
- `src/content/guides/en/remember-english-words-with-real-sentences.md`
- `src/content/guides/en/save-english-words-while-reading.md`
- `src/content/guides/en/translate-selected-text-in-chrome.md`
- `src/content/guides/en/use-ai-to-learn-english.md`
- `src/content/guides/zh-CN/build-an-english-vocabulary-list.md`
- `src/content/guides/zh-CN/english-for-remote-software-engineers.md`
- `src/content/guides/zh-CN/english-vocabulary-for-devops-engineers.md`
- `src/content/guides/zh-CN/how-to-configure-ai-providers.md`
- `src/content/guides/zh-CN/how-to-use-lingotap.md`
- `src/content/guides/zh-CN/learn-english-phrasal-verbs-in-context.md`
- `src/content/guides/zh-CN/learn-english-reading-github.md`
- `src/content/guides/zh-CN/learn-english-reading-technical-documentation.md`
- `src/content/guides/zh-CN/learn-english-reading-wikipedia.md`
- `src/content/guides/zh-CN/learn-english-vocabulary-in-context.md`
- `src/content/guides/zh-CN/learn-english-while-browsing.md`
- `src/content/guides/zh-CN/listen-to-english-pronunciation-in-chrome.md`
- `src/content/guides/zh-CN/practice-english-pronunciation-online.md`
- `src/content/guides/zh-CN/read-english-news-without-translating-every-word.md`
- `src/content/guides/zh-CN/read-english-websites-for-language-learning.md`
- `src/content/guides/zh-CN/read-kubernetes-documentation-in-english.md`
- `src/content/guides/zh-CN/remember-english-words-with-real-sentences.md`
- `src/content/guides/zh-CN/save-english-words-while-reading.md`
- `src/content/guides/zh-CN/translate-selected-text-in-chrome.md`
- `src/content/guides/zh-CN/use-ai-to-learn-english.md`
- `src/lib/client.ts`
- `src/lib/locales/en.json`
- `src/lib/locales/es.json`
- `src/lib/locales/fr.json`
- `src/lib/locales/it.json`
- `src/lib/locales/ja.json`
- `src/lib/locales/ko.json`
- `src/lib/locales/zh-CN.json`
- `src/lib/locales/zh-TW.json`
- `src/lib/site.ts`
- `src/pages/[...route].astro`
- `src/styles/site.css`
- `tests/contact.spec.ts`
- `tests/guides.spec.ts`
- `tests/mobile-feedback.spec.ts`
- `tests/profile.spec.ts`
- `tests/website.spec.ts`

</details>
