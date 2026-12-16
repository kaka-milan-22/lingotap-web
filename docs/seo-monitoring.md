# LingoTap SEO monitoring

[Search Console Property](https://search.google.com/search-console?resource_id=https%3A%2F%2Flingotap.kakacn.com%2F) · [Sitemaps report](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Flingotap.kakacn.com%2F) · [生产 Sitemap Index](https://lingotap.kakacn.com/sitemap-index.xml)

## 生产与本地的边界

2026-12-12 UTC+8，新一次后台检查中，父 Sitemap 和子 Sitemap 均为 Success，Last read 均为 2026-12-12。子项显示 84 个 Discovered URLs，父项汇总仍为 0。Page indexing 和 Performance 仍在处理；全站 indexed、各排除原因和搜索指标暂缺。六个重点页面此前已申请。HTTP GET 返回 XML，支持 gzip，Cloudflare 返回 DYNAMIC，未观察到重定向或 noindex。子项错误已经消失，本轮无需调阅 Cloudflare 请求日志或重新提交。

静态官网是本地 Direct Upload，生产分支 main，当前没有 Git 连接的构建步骤。检查时 Cloudflare Pages 项目的 production env_vars 未配置这两个 PUBLIC 变量；实际正式 HTML 存在 GSC 标签，GA 未配置。在本地 Direct Upload 模式，仅设置远端 Pages 变量无法传入本地构建进程。样例文件列出两项键名。仓库内没有启用的生产 CI workflow。

## 构建与验收

`pnpm build` 优先使用构建进程的 PUBLIC_GOOGLE_SITE_VERIFICATION。未注入时，通过 HTTPS 从固定的已验证正式首页取得公开的 meta，匹配已确认标签的 SHA-256 指纹后传入 Astro，并逐字校验构建后的首页。远端不可用且缺少输入、标记缺失或不匹配都会阻止构建。可在离线生产构建中由受控的环境直接注入。换站点所有者或轮换验证方式时，需要在 Search Console 核实新值，再更新比较指纹。Token 不写入日志和 Git。开发预览可运行 `pnpm build:local`；发布流水线应使用 `pnpm build`。静态上传只在构建成功时执行。发布后在正式域名运行健康检查。

```sh
pnpm seo:health
pnpm --silent seo:health --json
pnpm seo:health --verbose --concurrency 5
pnpm seo:health --base-url http://127.0.0.1:4591
```

base-url 指向被访问的 HTTP 服务，Canonical、hreflang 与 sitemap loc 均按正式域名校验。本地服务须将 HTML、XML 和 404 以真实 HTTP 响应提供。默认并发 5，单次请求限时 12 秒；网络错误、429、5xx 有界重试。脚本读取全部子 Sitemap，检查页面、双向语言对应关系、重复元数据、渠道参数污染、站内链接及锚点，并下载实际分享图片检查尺寸。输出 reports/seo-health.json 与 reports/seo-health.md，含检查时间。退出码 0 表示通过，1 表示验证失败，2 表示参数或执行异常。JSON 中的 pages 是 Sitemap URL 数；Google 实际发现与收录数据另取自 GSC。

## GA4 与 UTM

在网站构建进程配置 `PUBLIC_GA_ID`，值取 LingoTap 网站对应 GA4 Web stream 的 Measurement ID。重新构建、授权上线后，在隔离浏览器验证同意前无标签请求、同意后每页仅初始化一次，用 Realtime / DebugView 核对真实接收。GA4 的 page_view 由一次 config 初始化产生。拒绝或未配置时不加载标签。保持用户提供的数据收集关闭。对 Enhanced Measurement 仅启用需要的功能，在实际数据流复核事件字段。

分析入口采用 Traffic acquisition 的 session source/medium 和 session campaign，并按自然搜索、推荐、社交拆分。以 `guide_view → guide_cta_click` 观察指南引流，`demo_start → demo_complete` 观察演示。用 chrome_store_click 统计外跳；guide_cta_click 是其中的指南子集，github_click 与 github_repository_click 也有重合，均不可相加。copy_desktop_link 表示点击复制。商店的安装指标单独查看 Developer Dashboard；无法通过网站点击证明安装。生产上线前的事件回归使用隔离的测试标签。

| 来源 | utm_source | utm_medium | utm_campaign |
|---|---|---|---|
| Extension README | github | referral | lingotap_readme |
| GitHub Profile | github | referral | github_profile |
| IT Tools | ittools | referral | related_projects |
| X | x | social | product_launch |
| Reddit | reddit | social | product_launch |
| Linux.do | linux_do | referral | community |
| V2EX | v2ex | referral | community |
| Product Hunt | product_hunt | referral | product_launch |

入口仅允许上述固定三元组传给 GA4 的 campaign_source / campaign_medium / campaign_name。page_location 使用规范路径，已知推荐/搜索来源只传 origin。邮件、查询串中的自由文本、API key、访客选区均排除。站内导航、Canonical、hreflang、JSON-LD 和 Sitemap 不带推广 UTM。商店外跳沿用网站原有 UTM，入口来源在网站 GA4 内关联分析。

## 每周复核

1. 查看 Sitemaps 的父、子状态与各自 Last read。若 Couldn't fetch，分别验证 DNS/TLS、无重定向的 HTTP 200、Content-Type、XML、压缩、robots、Cloudflare 缓存和 Google Live Test，再按时间窗口查可用日志。保留读取时间并等待自动重试。
2. 在 Page indexing 按原因查看例子；对有曝光价值的页面用 URL Inspection 区分 Google 索引记录、实时可达性、用户与 Google Canonical。记录上次抓取时间，不循环点击 Request indexing。
3. Performance 过滤 Web，比较相邻 28 天的页面、查询、国家、设备。分开看“已发现、已抓取、已收录、有曝光”，新站尚在处理时填 N/A。按页面意图安排编辑。
4. GA4 对比相同日期的 Organic Search sessions、渠道 campaign 与商店点击。核对 Consent 范围、事件是否重复和时区。检查商店 listing 的访问与安装报告。
5. 每次发布后运行公开技术检查；每周回看失败样本与状态变化。更换分享文案标题后重新生成对应图片，并检查英文及中文移动截图。

## Spider-man Telegram Bot 后续接口设计

将来由现有 Bot 读取三个独立数据源，各自使用最小只读权限。GSC Search Analytics 按 property、日期及 searchType=web 取 clicks、impressions、CTR、position 与 top queries；总量使用无查询维度请求，避免把匿名查询缺失误算为零。Sitemaps API 读取父子记录、上次下载时间和可用的计数字段。URL Inspection API 可抽样重要 URL，无法给出全站索引总数。全站 Indexed URLs 取 Page indexing 报告或人工导出；不能取得则填 N/A。GA4 Data API 按 sessionDefaultChannelGroup=Organic Search 取 sessions，按 eventName=chrome_store_click 取 eventCount，按需加频道筛选。每项保留日期区间、时区和提取时间。暂不配置 Bot、授权或定时任务。[Search Console API](https://developers.google.com/webmaster-tools/v1/api_reference_index) · [GA4 Data API 指标与维度](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)

| LingoTap SEO Daily Report 字段 | 来源 | 时间口径 |
|---|---|---|
| Indexed URLs | GSC Page indexing | 报告 Last update |
| Discovered URLs | GSC Sitemaps 对应子项或报告 | 标明子项和 Last read，多子项避免重复求和 |
| Clicks / Impressions / CTR / Average Position / Top Queries | Search Analytics | GSC 最新完整数据日（Pacific Time） |
| Organic Sessions / Chrome Store Clicks | GA4 Data API | GA4 property 时区和最近完整数据日 |
| Sitemap Status | Search Console Sitemaps | 最近下载及本次查询时间 |
| Technical SEO Health | 公开 HTTP 检查 JSON | checkedAt，UTC |

报告区分缺失、零、上次成功值和新数据。鉴权失败显示具体数据源不可用，不用公开 Sitemap 数量代替收录量。

## Product-led SEO 发布后复盘

发布日为 2026-12-16，排除当天。基线为 2026-11-16 至 2026-12-15，观察期为 2026-12-17 至 2027-01-15。日期按各平台的报表日核算，记录最后可用日。原始后台数据与基线明细保留在本地，不推送至公开仓库。

| 复盘日期（UTC+8） | 核查内容 |
| --- | --- |
| 2026-12-23 | 复核 Sitemap 发现量、Page indexing 更新时间和五个英文产品页的 URL Inspection。其余本地化页面自然抓取。 |
| 2026-12-30 | 比较 API Key、非 Key 和产品查询的曝光量、可见查询占比及命中 URL，单列未披露的曝光。 |
| 2027-01-06 | 分语言和页面组比较自然曝光、点击、CTR 和平均排名。 |
| 2027-01-15 | 比较完整 30 天增长、Organic Search 跳转率和商店安装及用户变化，待滞后数据补齐再定稿。 |

GA4 的 Landing slug 与 CTA location 为 Event scope 自定义维度，参数为 `landing_slug` 和 `cta_location`。页面按 Page path 分组，站点语言优先从路径前缀核对，避免把设备语言当作站点语言。复盘排除测试来源 lingotap_qa / test、测试标记 seo_postrelease_20261216 和发布日数据。

商店跳转率取发生过 chrome_store_click 的去重会话除以同口径总会话，不能直接用事件次数代替会话数。安装与周用户数据采用 Developer Dashboard 单独统计，缺失日期填 N/A。后台收录、访问及转化指标不要提交到公开仓库。

## v1.1.0 观察窗口

2026-12-16（UTC+8）是 v1.1.0 官网内容切换日。商店发布时间以 Developer Dashboard 的实际发布时间为准，单独标记分批更新与官网切换之间的间隔。记录首次可下载日期和时刻后，以商店发布时间为 T0，在第 1、7、14、30 天按相同星期与前一周期对比。不要用 Git 提交时间代替商店上线时间。

对比商店 Impressions、Store Listing Views、Dashboard Installs、Weekly Users 和商店 GA4 install 事件。Installs 不等于独立新用户，Weekly Users 不代表实际使用过翻译功能的人数。单独查看官网 organic Sessions、GSC 非 API Key 查询（划词翻译、英语阅读、生词、发音）曝光及 chrome_store_click。按 page_path、language、cta_location 及核心落地页的 landing_slug 分组。测试用隔离的模拟标签，排除调试流量。不同平台的计数不可直接拼接成用户转化率。运营明细只保留在私有报表。
