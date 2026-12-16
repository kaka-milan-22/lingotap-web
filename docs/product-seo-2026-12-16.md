# LingoTap Product-led SEO 验收 · 2026-12-16

首页聚焦 AI 翻译与英语学习。五个产品页覆盖八种语言。62 篇教程保留原址与索引策略，其中 16 篇 OpenAI / Claude API Key 教程和 8 篇配置文档直接链接到同语言的 BYOK 和划词翻译页。

## 首页对照

语言 | 原 Title | 新 Title | 原 H1 | 新 H1
---|---|---|---|---
en | LingoTap – Learn English While Browsing &#124; Chrome Extension | LingoTap &#124; AI Translation & Language Learning for Chrome | Learn English as you browse. | Translate with AI. Learn English as you read.
zh-CN | LingoTap - Chrome 划词翻译与英语学习插件 | LingoTap｜Chrome AI 划词翻译与英语学习扩展 | 阅读网页，自然学英语。 | 用 AI 划词翻译， 边读网页边学英语。
zh-TW | LingoTap｜讀英文網頁的 Chrome 翻譯擴充功能 | LingoTap｜Chrome AI 翻譯與英語學習擴充功能 | 閱讀網頁，自然學英文。 | 用 AI 翻譯文句， 邊上網邊學英文。
ja | LingoTap｜英文サイトで学ぶ Chrome 翻訳拡張機能 | LingoTap｜AI 翻訳で英語を学べる Chrome 拡張機能 | ウェブを読みながら英語を学ぼう。 | AI で翻訳しながら ウェブで英語を学ぼう。
ko | LingoTap &#124; 영어 웹페이지를 읽으며 배우는 Chrome 확장 프로그램 | LingoTap &#124; AI 번역과 영어 학습을 위한 Chrome 확장 프로그램 | 웹을 읽으며 영어를 배워요. | AI로 번역하고 웹에서 영어를 배워요.
es | LingoTap &#124; Extensión de Chrome para aprender inglés leyendo | LingoTap &#124; Traducción con IA y aprendizaje de idiomas en Chrome | Aprende inglés mientras navegas. | Traduce con IA. Aprende inglés al leer.
fr | LingoTap &#124; Apprendre l’anglais en lisant sur Chrome | LingoTap &#124; Traduction IA et apprentissage des langues sur Chrome | Apprenez l’anglais au fil du Web. | Traduisez avec l’IA. Apprenez en lisant.
it | LingoTap &#124; Estensione Chrome per imparare l’inglese leggendo | LingoTap &#124; Traduzione con IA e studio delle lingue su Chrome | Impara l’inglese mentre navighi. | Traduci con l’IA. Impara leggendo.

八种语言均重写 Meta Description，说明选句翻译、原文朗读与例句收藏。首页 FAQ 从 17 项缩至 7 项，10 项 provider FAQ 和配置卡片移至 BYOK。首页保留 WebSite、SoftwareApplication 与可见 FAQ 对应的 FAQPage。新页面都有 WebPage、BreadcrumbList 和 FAQPage，沿用 self-canonical、八向 hreflang 和英文 x-default。Dark Theme 默认开启，保留用户选择。

## 搜索意图与新增 URL

目标查询示例 | 新页面 | 使用情境
---|---|---
learn English while browsing | /learn-english/ | 新闻阅读、听原文与复述
AI translator Chrome extension | /ai-translator/ | 从上下文判断 bank 的含义
translate selected text in Chrome | /translate-selected-text/ | 选中配送期限并切换目标语言
English vocabulary builder | /vocabulary-builder/ | 保存并比较 run 的不同用法
BYOK translator Chrome | /byok-translator/ | 连接服务、测试模型再翻译

下表各页原先不存在。截图来自仓库，前三个主题共用语境翻译截图。除英语、简中外的 BYOK 页面使用标有 English 的设置截图。

URL | 新 Title | 新 H1
---|---|---
[/ai-translator/](https://lingotap.kakacn.com/ai-translator/) | AI translator for Chrome &#124; LingoTap | AI translator for Chrome
[/byok-translator/](https://lingotap.kakacn.com/byok-translator/) | BYOK translator for Chrome &#124; LingoTap | BYOK translator for Chrome
[/es/ai-translator/](https://lingotap.kakacn.com/es/ai-translator/) | Traductor con IA para Chrome &#124; LingoTap | Traductor con IA para Chrome
[/es/byok-translator/](https://lingotap.kakacn.com/es/byok-translator/) | Traductor para Chrome con tu propia clave (BYOK) &#124; LingoTap | Traductor para Chrome con tu propia clave (BYOK)
[/es/learn-english/](https://lingotap.kakacn.com/es/learn-english/) | Aprende inglés mientras navegas &#124; LingoTap | Aprende inglés mientras navegas
[/es/translate-selected-text/](https://lingotap.kakacn.com/es/translate-selected-text/) | Traduce texto seleccionado en Chrome &#124; LingoTap | Traduce texto seleccionado en Chrome
[/es/vocabulary-builder/](https://lingotap.kakacn.com/es/vocabulary-builder/) | Crea tu vocabulario de inglés en Chrome &#124; LingoTap | Crea tu vocabulario de inglés en Chrome
[/fr/ai-translator/](https://lingotap.kakacn.com/fr/ai-translator/) | Traducteur IA pour Chrome &#124; LingoTap | Traducteur IA pour Chrome
[/fr/byok-translator/](https://lingotap.kakacn.com/fr/byok-translator/) | Traducteur Chrome avec votre propre clé API (BYOK) &#124; LingoTap | Traducteur Chrome avec votre propre clé API (BYOK)
[/fr/learn-english/](https://lingotap.kakacn.com/fr/learn-english/) | Apprendre l’anglais en naviguant sur le Web &#124; LingoTap | Apprendre l’anglais en naviguant sur le Web
[/fr/translate-selected-text/](https://lingotap.kakacn.com/fr/translate-selected-text/) | Traduire le texte sélectionné dans Chrome &#124; LingoTap | Traduire le texte sélectionné dans Chrome
[/fr/vocabulary-builder/](https://lingotap.kakacn.com/fr/vocabulary-builder/) | Créer un carnet de vocabulaire anglais dans Chrome &#124; LingoTap | Créer un carnet de vocabulaire anglais dans Chrome
[/it/ai-translator/](https://lingotap.kakacn.com/it/ai-translator/) | Traduttore IA per Chrome &#124; LingoTap | Traduttore IA per Chrome
[/it/byok-translator/](https://lingotap.kakacn.com/it/byok-translator/) | Traduttore Chrome con la tua chiave API (BYOK) &#124; LingoTap | Traduttore Chrome con la tua chiave API (BYOK)
[/it/learn-english/](https://lingotap.kakacn.com/it/learn-english/) | Impara l’inglese mentre navighi &#124; LingoTap | Impara l’inglese mentre navighi
[/it/translate-selected-text/](https://lingotap.kakacn.com/it/translate-selected-text/) | Traduci il testo selezionato in Chrome &#124; LingoTap | Traduci il testo selezionato in Chrome
[/it/vocabulary-builder/](https://lingotap.kakacn.com/it/vocabulary-builder/) | Crea il tuo vocabolario inglese in Chrome &#124; LingoTap | Crea il tuo vocabolario inglese in Chrome
[/ja/ai-translator/](https://lingotap.kakacn.com/ja/ai-translator/) | Chrome で文脈を読み取る AI 翻訳 &#124; LingoTap | Chrome で文脈を読み取る AI 翻訳
[/ja/byok-translator/](https://lingotap.kakacn.com/ja/byok-translator/) | 自分の API キーで使う Chrome 翻訳（BYOK） &#124; LingoTap | 自分の API キーで使う Chrome 翻訳（BYOK）
[/ja/learn-english/](https://lingotap.kakacn.com/ja/learn-english/) | ウェブを読みながら英語を学ぶ &#124; LingoTap | ウェブを読みながら英語を学ぶ
[/ja/translate-selected-text/](https://lingotap.kakacn.com/ja/translate-selected-text/) | Chrome で選択したテキストを翻訳 &#124; LingoTap | Chrome で選択したテキストを翻訳
[/ja/vocabulary-builder/](https://lingotap.kakacn.com/ja/vocabulary-builder/) | Chrome で作る英単語帳 &#124; LingoTap | Chrome で作る英単語帳
[/ko/ai-translator/](https://lingotap.kakacn.com/ko/ai-translator/) | 문맥을 읽는 Chrome AI 번역기 &#124; LingoTap | 문맥을 읽는 Chrome AI 번역기
[/ko/byok-translator/](https://lingotap.kakacn.com/ko/byok-translator/) | 내 API 키로 쓰는 Chrome 번역기(BYOK) &#124; LingoTap | 내 API 키로 쓰는 Chrome 번역기(BYOK)
[/ko/learn-english/](https://lingotap.kakacn.com/ko/learn-english/) | 웹 서핑을 하며 영어 공부하기 &#124; LingoTap | 웹 서핑을 하며 영어 공부하기
[/ko/translate-selected-text/](https://lingotap.kakacn.com/ko/translate-selected-text/) | Chrome에서 선택한 텍스트 번역하기 &#124; LingoTap | Chrome에서 선택한 텍스트 번역하기
[/ko/vocabulary-builder/](https://lingotap.kakacn.com/ko/vocabulary-builder/) | Chrome에서 만드는 영어 단어장 &#124; LingoTap | Chrome에서 만드는 영어 단어장
[/learn-english/](https://lingotap.kakacn.com/learn-english/) | Learn English while browsing &#124; LingoTap | Learn English while browsing
[/translate-selected-text/](https://lingotap.kakacn.com/translate-selected-text/) | Translate selected text in Chrome &#124; LingoTap | Translate selected text in Chrome
[/vocabulary-builder/](https://lingotap.kakacn.com/vocabulary-builder/) | English vocabulary builder for Chrome &#124; LingoTap | English vocabulary builder for Chrome
[/zh-cn/ai-translator/](https://lingotap.kakacn.com/zh-cn/ai-translator/) | Chrome AI 语境翻译 &#124; LingoTap | Chrome AI 语境翻译
[/zh-cn/byok-translator/](https://lingotap.kakacn.com/zh-cn/byok-translator/) | 自带 API Key 的 Chrome 翻译扩展（BYOK） &#124; LingoTap | 自带 API Key 的 Chrome 翻译扩展（BYOK）
[/zh-cn/learn-english/](https://lingotap.kakacn.com/zh-cn/learn-english/) | 边浏览网页边学英语 &#124; LingoTap | 边浏览网页边学英语
[/zh-cn/translate-selected-text/](https://lingotap.kakacn.com/zh-cn/translate-selected-text/) | 在 Chrome 中划词翻译 &#124; LingoTap | 在 Chrome 中划词翻译
[/zh-cn/vocabulary-builder/](https://lingotap.kakacn.com/zh-cn/vocabulary-builder/) | 用 Chrome 生词本积累英语词汇 &#124; LingoTap | 用 Chrome 生词本积累英语词汇
[/zh-tw/ai-translator/](https://lingotap.kakacn.com/zh-tw/ai-translator/) | Chrome AI 語境翻譯 &#124; LingoTap | Chrome AI 語境翻譯
[/zh-tw/byok-translator/](https://lingotap.kakacn.com/zh-tw/byok-translator/) | 自備 API 金鑰的 Chrome 翻譯工具（BYOK） &#124; LingoTap | 自備 API 金鑰的 Chrome 翻譯工具（BYOK）
[/zh-tw/learn-english/](https://lingotap.kakacn.com/zh-tw/learn-english/) | 邊瀏覽網頁邊學英文 &#124; LingoTap | 邊瀏覽網頁邊學英文
[/zh-tw/translate-selected-text/](https://lingotap.kakacn.com/zh-tw/translate-selected-text/) | 在 Chrome 翻譯選取的文字 &#124; LingoTap | 在 Chrome 翻譯選取的文字
[/zh-tw/vocabulary-builder/](https://lingotap.kakacn.com/zh-tw/vocabulary-builder/) | 用 Chrome 單字本累積英文詞彙 &#124; LingoTap | 用 Chrome 單字本累積英文詞彙

## GA4 与 30 天监控基线

继续使用已启用的 GA4 Web stream 和 consent。点击商店入口只发一次 `chrome_store_click`，参数包括不含查询串的 `page_path`、`language`、`cta_location`。产品页额外发送 `landing_slug`。主入口使用 slug 作为 utm_content，保留 lingotap_website / referral / organic，导航栏和页脚保留原位置值。教程原有 guides 归因和推广 campaign 白名单保持不变。按 page_path 即可区分语言与产品页，无需依赖新参数注册。事件在测试中由模拟标签接收，未验证 GA4 Realtime 入库。

以 2026-12-16 为发布日，排除当天。对比 2026-11-16 至 12-15 和 2026-12-17 至 2027-01-15 两个完整 30 天窗口。各平台按自身报表日期取数，记录时区与导出时间。当前没有来自后台的完整区间导出，历史值记 N/A。新 URL 在首个完整周建立自身基线，另作全站同期对比。

指标 | 数据源与计算 | 观察重点
---|---|---
非 API Key 曝光 | GSC Web，Query 排除下方表达式后取 impressions，另算占可见查询总曝光比例 | 单列 BYOK、品牌及四类核心需求，检查 Top queries 和命中 URL，避免匿名查询造成口径偏差
自然搜索点击 | GSC Web 不加 Query 过滤取 clicks，再单列非 Key clicks、CTR | 分首页、产品页、教程及语言。观察同一查询是否分散至多个页面
商店跳转率 | GA4 Organic Search 中，以目标页为入口且在该页触发商店事件的去重 sessions ÷ 该页入口 sessions | 分 desktop / mobile，按 consent 可观测样本统计，另看教程进入产品页后发生点击的 sessions
新增用户 | Chrome Web Store Developer Dashboard 的新增用户或首次安装，以实际字段分列。GA4 New users 单列网站新访客 | 不用点击量估算安装。没有来源归因时仅报告商店整体变化，不推断单页贡献

建议 GSC 排除表达式为 `(?i)api[ _-]*(key|密钥|密鑰|金钥|金鑰|キー|키)|clé[ _-]*api|clave[ _-]*api|chiave[ _-]*api`。每周检查漏分词并按同一规则重算两个窗口。分母为零时报告 N/A，保留绝对数。

12 月 17 日检查 Sitemap 读取、robots 与抽样 URL Inspection。12 月 23 日核对首周索引和 GA4 漏斗。12 月 30 日与 1 月 6 日复盘非 Key 查询、CTR 和桌面跳转率。1 月 15 日结束观察，待数据完整再对比。若曝光上升但点击不变，按查询核查 Title 和摘要。若点击上升但跳转率下降，先检查设备结构、consent 与 CTA 可见性。若商店跳转增加但新增用户无变化，检查商店详情与安装流程。

## 构建与发布

Node 24.23.0，pnpm 10.32.1。pnpm check 无诊断，生产构建生成 153 个 HTML 页面，含 404。1 个 Node 测试与 88 个 Playwright 测试通过。八语产品页在 375 和 1440 像素验证 CTA 与事件，另有 Chromium、WebKit 移动端回归和无 JS 布局检查。改版前 112 个可索引页面，最大点击深度 3。原有 62 篇教程缺少已确认的作者署名，不补写未经确认的作者。

2026-12-16 11:05 UTC+8 使用 Cloudflare Pages Direct Upload 发布 main 的完整 dist，含 _headers 与 _redirects。部署 5a59ea27-d7bd-491b-9be1-0a022a7e4d24，前一版本 1d221bc0-c527-45fa-8475-2e423bbbbfe8。预览域名返回 noindex。未修改 Chrome 扩展或引入付费服务。

正式域名 [生产审计](../reports/seo-production.md) 与 [健康检查](../reports/seo-health.md) 通过。152 个可索引 URL，最大点击深度 3，34 个外链全部 HTTP 200，坏链、孤页、重复 metadata、Structured Data 错误均为 0。Sitemap Index 指向一个含 152 条记录的子表。GSC 验证标签与 GA4 配置存在。五个英文生产页在隔离浏览器点击主入口后各生成一条正确的 dataLayer 事件。生产 CSP 同时拦截 Cloudflare Insights beacon 与额外注入的 inline script，主题脚本 hash 匹配，未放宽策略。

## 修改文件

- public/media/share-en.png
- public/media/share-es.png
- public/media/share-fr.png
- public/media/share-it.png
- public/media/share-ja.png
- public/media/share-ko.png
- public/media/share-zh-CN.png
- public/media/share-zh-TW.png
- reports/seo-audit.json
- reports/seo-audit.md
- reports/seo-health.json
- reports/seo-health.md
- reports/seo-production.json
- reports/seo-production.md
- scripts/dates.mjs
- scripts/seo-health.mjs
- scripts/seo.mjs
- scripts/share-images.mjs
- src/components/Head.astro
- src/components/Home.astro
- src/components/Layout.astro
- src/lib/client.ts
- src/lib/locales/en.json
- src/lib/locales/es.json
- src/lib/locales/fr.json
- src/lib/locales/it.json
- src/lib/locales/ja.json
- src/lib/locales/ko.json
- src/lib/locales/zh-CN.json
- src/lib/locales/zh-TW.json
- src/lib/site.ts
- src/pages/[...route].astro
- src/styles/site.css
- tests/attribution.spec.ts
- tests/brand-icons.spec.ts
- tests/guides.spec.ts
- tests/mobile-feedback.spec.ts
- tests/profile.spec.ts
- tests/provider-guides.spec.ts
- tests/website.spec.ts
- docs/product-seo-2026-12-16.md
- src/components/Landing.astro
- src/components/ProviderHelp.astro
