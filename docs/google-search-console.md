# Google Search Console 与 GA4 操作手册

## 1. 添加正式站点

在 Search Console 的属性选择器中添加 URL Prefix，完整填写 `https://lingotap.kakacn.com/`。这项属性匹配协议与主机名；使用自定义域名分析正式站。选择 HTML tag 验证。[添加网站属性](https://support.google.com/webmasters/answer/34592)

## 2. 验证所有权

把验证标签的 content 值设置为构建环境变量 `PUBLIC_GOOGLE_SITE_VERIFICATION`，重新构建并按授权部署。用查看网页源代码确认首页 head 有对应标签，再由站点所有者点击 Verify。以后保留该标签。[验证网站所有权](https://support.google.com/webmasters/answer/9008080)

## 3. 提交 Sitemap

在 Sitemaps 提交 `sitemap-index.xml`。检查读取状态与发现的 URL 数量。若报告无法读取，直接请求索引与其中的子 Sitemap，检查 HTTP 200、XML、生产域名和 Cloudflare 访问规则。[站点地图](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## 4. 检查单页

在 URL Inspection 输入完整 Canonical，查看上次抓取、Google 选定的 Canonical 和索引状态。Test live URL 用于检查当前可访问性；索引视图用于查看 Google 已处理的版本。重要内容上线后可由所有者按需请求索引。[URL Inspection](https://support.google.com/webmasters/answer/9012289)

## 5. 排查未收录

按 Page indexing 原因分组。对重定向、noindex 或重复页先确认是否预期；对已发现或已抓取但未收录的页面，核对链接入口、内容独立价值、HTTP 响应和 Canonical。抽查英文、中文与 Contact 译本，修改后观察下次抓取。[Page indexing](https://support.google.com/webmasters/answer/7440203)

## 6. 查询实际搜索词

进入 Performance → Search results，固定 Web、日期区间及页面范围。先看 Queries，再点击某个查询切换到 Pages，检查是否有多个页面满足同一任务。部分低量查询受隐私限制。[Search performance](https://support.google.com/webmasters/answer/7576553)

## 7. 阅读 CTR 和 Average position

同时开启 clicks、impressions、CTR、average position。CTR 为点击除以曝光；平均排名反映每次曝光时该属性最高结果的位置，再取平均。分设备、国家和查询看变化，避免混合不同检索条件。[指标定义](https://support.google.com/webmasters/answer/7042828)

## 8. 分析有曝光但缺少点击的页面

对比相邻 28 天，导出 Pages 与 Queries 表，先按曝光排序，再筛低点击。打开对应结果核对检索任务、标题和摘要。每次只改有证据的问题，记日期，等待足够的新曝光再比较。

## 9. 国家与页面语言

Countries 表示搜索发生的国家。通过 Page 正则如 `/zh-cn/`、`/ja/` 分组本地化 URL；英文组排除匹配 `/(zh-cn|th|zh-tw|ja|ko|es|fr|it)/` 的路径。旧路径 /zh-tw/ 在迁移后仍需单独观察，泰语页面按 /th/ 过滤。可交叉过滤 Country、Device 和 Query。页面语言与用户个人语言偏好是不同维度。

## 10. 与 GA4 联合分析

在正式构建设置 `PUBLIC_GA_ID`。访客同意后才初始化 GA4。在 DebugView 核对一次 Guide 打开对应一次 guide_view，一次文章桌面 CTA 对应 chrome_store_click 与针对指南分析的 guide_cta_click。这两个事件描述同一次跳转，不应相加。用 GA4 Explore 按 Organic Search、page_path、language、article_slug、cta_location 分析；需要时创建事件范围的自定义维度。移动端分别观察 demo_start 和 copy_desktop_link。邮箱采用原生 mailto，点击不会进入网站事件监听器。数据流保持用户提供的数据收集关闭。Search Console 可观察搜索曝光和点击，GA4 可观察已同意用户的行为；真实安装需查商店侧数据。双方数据的时区、同意范围和统计口径不同。
