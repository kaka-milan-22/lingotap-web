# Cloudflare Pages 部署

当前生产站使用 Cloudflare Pages Direct Upload，项目名为 `lingotap`，生产分支为 `main`。正式域名 `lingotap.kakacn.com` 通过 proxied CNAME 指向 `lingotap.pages.dev`。构建在本地完成，每次发布上传完整 `dist/`，包括 `_headers` 与 `_redirects`。当前项目未连接 Git 自动发布。

首个生产部署为 [0d00dd43](https://0d00dd43.lingotap.pages.dev/)。可用以下命令核查当前部署、域名状态和 DNS 目标。

```sh
cf pages get lingotap | jq '.canonical_deployment | {id, url, latest_stage}'
cf pages domains get lingotap.kakacn.com --project-name lingotap | jq '{name,status}'
cf dns records list -z kakacn.com --name lingotap.kakacn.com | jq 'map({type,name,content,proxied})'
```

| 设置 | 值 |
| --- | --- |
| Framework preset | Astro 或手动配置 |
| Root directory | 官网所在仓库的根目录 |
| Build command | pnpm build |
| Build output directory | dist |
| NODE_VERSION | 24.23.0 |
| PNPM_VERSION | 10.32.1 |
| PUBLIC_GA_ID | 可选，GA4 Measurement ID |
| PUBLIC_GOOGLE_SITE_VERIFICATION | 生产必需，使用已验证 HTML tag 的 content 值 |

Production 和 Preview 分别设置环境变量。Preview 建议留空 GA4，避免污染生产流量。所有 PUBLIC_ 变量均为可公开的构建输入。修改变量后需要重新构建。

## Preview 验收

在 Preview URL 打开首页、Guide、语言菜单和 404。检查响应头，Pages 的 `*.pages.dev` 及分支 URL 应含 `X-Robots-Tag: noindex`。生产自定义域名应允许索引。404 依赖顶层 404.html，跳过 SPA fallback。英文别名 /en/ 使用 301 跳转根目录。

```sh
curl -I https://YOUR-PREVIEW.YOUR-PROJECT.pages.dev/
curl -I https://lingotap.kakacn.com/
curl -I https://lingotap.kakacn.com/a-missing-page/
curl -I https://lingotap.kakacn.com/sitemap-index.xml
```

public/_headers 是模板。pnpm build 按最终 HTML 的 inline scripts 生成 CSP hashes，发布时上传整个 dist/。HTML 重新验证缓存，带 hash 的 /_astro/ 资源使用一年 immutable 缓存。更严格的上游 CSP 或 CDN HTML 改写可能改变脚本匹配，部署后应验证主题、Demo 与 Consent。[Cloudflare Pages Headers](https://developers.cloudflare.com/pages/configuration/headers/)

## 自定义域名

由域名管理员在 Pages 项目的 Custom domains 中添加 `lingotap.kakacn.com`，按控制台提示完成 DNS 验证和 TLS 配置。生产生效后核对 canonical、robots.txt、Sitemap 和 404 响应，再按 SEO.md 的步骤配置 Search Console。回滚时选择已验证的历史 Pages deployment，其 HTML、脚本及 CSP headers 应成套发布。

## Production verification guard

生产使用 `pnpm build`。该命令验证已确认的 ownership tag，缺少显式输入时从正式 HTTPS 首页恢复标记，并校验构建产物。纯本地离线预览使用 `pnpm build:local`。Direct Upload 将构建进程和 Pages 托管分开；GA4 需要在实际构建进程注入。详情见[监控与构建验收](docs/seo-monitoring.md)。
