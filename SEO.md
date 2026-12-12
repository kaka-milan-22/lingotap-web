# SEO 架构与运营

英文位于根目录，其余语言使用小写路径。首页、Privacy、Changelog、Contact 和 About 各有八个版本，Guides 索引、Developer English 专题及二十篇文章各有英中两个版本，共 84 个可索引页面。每页 SSG 生成一个 H1、独立 title 与 description、绝对 HTTPS canonical、Open Graph 和 Twitter Card。[Google Search Essentials](https://developers.google.com/search/docs/essentials)

语言对应关系写入 HTML head。每组包含自身及真实译本，x-default 指向同页英文版。缺少译本时，语言菜单标注并链接到目标语言首页。选区、菜单和主题脚本不参与核心正文生成。[Google 多语言页面文档](https://developers.google.com/search/docs/specialty/international/localized-versions)

每个首页有 WebSite、SoftwareApplication、WebPage 和可见 FAQ 对应的 FAQPage。内容页加 BreadcrumbList，指南加 Article。About 描述 Kaka 本人，软件 author 引用英文 About 的稳定 Person ID。评分、评论和安装量均未填报。结构化数据的展示由搜索引擎决定。

## Keyword mapping

| 首要搜索意图 | 页面 | 读者任务 |
| --- | --- | --- |
| English learning Chrome extension | / | 了解产品并决定是否安装 |
| learn English while browsing | /guides/learn-english-while-browsing/ | 建立逐段阅读和回忆练习 |
| translate selected text in Chrome | /guides/translate-selected-text-in-chrome/ | 选区、单次切换目标语言、排查入口 |
| translate words in context | /guides/learn-english-vocabulary-in-context/ | 用两条例句区分多义词 |
| save English words while reading | /guides/save-english-words-while-reading/ | 收藏原文和短语 |
| English pronunciation Chrome extension | /guides/listen-to-english-pronunciation-in-chrome/ | 比较句子重音并选择朗读模式 |
| vocabulary builder Chrome extension | /guides/build-an-english-vocabulary-list/ | 整理、复习、迁移词表 |
| use AI to learn English | /guides/use-ai-to-learn-english/ | 验证模型解释和自己的推断 |
| learn English from websites | /guides/read-english-websites-for-language-learning/ | 挑选难度适宜的真实材料 |
| how to use LingoTap | /guides/how-to-use-lingotap/ | 完成首次配置、翻译和收藏 |
| configure AI translator Chrome extension | /guides/how-to-configure-ai-providers/ | 连接 hosted 或本地兼容模型 |

Contextual translation Chrome extension 等产品型查询由首页功能区承接，操作问题由对应文章回答。文章可以从首页进入 Guides 索引后直接到达。每篇文章链接相关主题、分类索引及产品首页。

## Sitemap 与 Search Console

生产 Sitemap 地址为 `https://lingotap.kakacn.com/sitemap-index.xml`。Astro Sitemap 在构建时枚举正式路由，robots.txt 引用真实索引。文章 lastmod 取 Markdown 编辑日期，固定页面取 scripts/dates.mjs 的维护日期。404 单独返回错误状态。[Google Sitemap 文档](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

生产部署后，可在 Google Search Console 添加 URL-prefix property `https://lingotap.kakacn.com/`，选择 HTML tag 验证，将 content 字段填入 Cloudflare Pages 的 PUBLIC_GOOGLE_SITE_VERIFICATION，重新构建后点击 Verify。若使用 Domain property，按 Search Console 提示由域名管理员完成 DNS 验证。

进入 Sitemaps 输入 sitemap-index.xml 并提交。使用 URL Inspection 检查英文首页、中文首页和一篇 Guide，比较用户声明与 Google 选择的 canonical，查看抓取状态与渲染结果。对新内容使用 Test live URL；提交后在 Page indexing 中跟踪实际抓取和索引情况。[URL Inspection](https://support.google.com/webmasters/answer/9012289)

## GA4

在 GA4 创建 Web stream，把 Measurement ID 填入生产构建变量 PUBLIC_GA_ID 后重新构建。未配置时页面没有 GA loader。配置后，访客同意才会加载 gtag；页脚可更改选择。部署者应按受众所在地和实际数据使用补全隐私披露、保留期限与 GA4 管理设置。端到端实流量验证可在取得同意的测试会话中使用 GA4 DebugView 或 Realtime。

官网事件包括 chrome_store_click、demo_start、demo_complete、pronunciation_click、save_word_demo、github_click、language_change、theme_change、copy_desktop_link、x_profile_click、github_profile_click、github_repository_click、share_on_x 、related_project_click、guide_view 和 guide_cta_click。GitHub 仓库点击同时发送 github_click 和 github_repository_click，报表应选择一个口径。自定义事件使用固定事件名、规范页面路径、页面语言及适用的 article_slug、cta_location。商店点击衡量引流，实际安装量应从 Chrome Web Store 的独立报表查看。

## 后续内容增长

用 Search Console 的 query/page 数据找出有展示但步骤不清楚的具体问题，先补已有文章。新建页面时记录读者任务、一个可复现的例子和对应的内部链接。按语言检查点击、曝光和 canonical，等真实访问积累后，用 Core Web Vitals 报告评估第 75 百分位 LCP、INP 和 CLS。

[逐页 Keyword Mapping](docs/keyword-mapping.md) · [本地与线上审计](docs/seo-audit.md) · [站长操作手册](docs/google-search-console.md)。Contact 使用 ContactPage，指南索引和专题使用 CollectionPage 与 ItemList。
