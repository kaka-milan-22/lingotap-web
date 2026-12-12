# 内容维护

## 新增 Guide

在 src/content/guides/en/ 新建稳定的 kebab-case 文件名。简体中文版使用 zh-CN/ 下相同文件名。文章由 Astro Content Collections 校验，静态路由和 Sitemap 自动发现条目。新增目录语言时同步更新路由的可发布 locale、索引文案与 scripts/dates.mjs。

```yaml
---
title: "A specific reading question"
description: "A concise description of the problem this guide solves."
updated: "2026-12-12"
category: "reading"
related:
  - "learn-english-while-browsing"
  - "how-to-use-lingotap"
  - "learn-english-vocabulary-in-context"
---
```

category 可选 reading、translation、vocabulary、pronunciation、developer、tutorials。related 包含三至五个已发布的同语言 slug。updated 填实质内容最后修改日。正文从直接回答开始，以二级标题分节，至少提供一个能照着操作的完整英文例句，并说明为何该语境会影响意思。页面模板统一生成 H1、Breadcrumb、日期、分享按钮和安装 CTA。

Kaka 亲自撰写的文章可添加 `author: "Kaka"`，会显示作者和 Profile 链接，并加入 Article.author。本人完成审核后可用 `reviewer: "Kaka"` 显示审核署名。首批文章仅显示真实编写日期。

## 更新产品说明

先核对扩展 README、wxt.config.ts、lib/model.ts、lib/voice.ts、lib/book.ts、background、PRIVACY.md 与 Release tag，再更新 src/lib/locales/ 内对应文案。部署版本和源码分支出现差异时要标明。涉及隐私时分别检查选区、额外释义、收藏、语音、密钥、网关和导出备份。产品页和指南索引的 lastmod 维护在 scripts/dates.mjs。

## 品牌和分享图片

public/logo.png 保留上游扩展原图。修改八语言 Slogan 或品牌排版后，执行 `node scripts/share-images.mjs` 重新生成八张 1200 × 630 分享图并一并提交。此脚本需本地 Chrome，不参与 Cloudflare 的日常构建。图片内嵌本地拉丁字体，CJK 使用生成设备字体；生成后检查 Unicode 文本渲染。功能截图按源仓库 locale 更新并转为 WebP。

## 发布前

按 README 运行 check、build、test 及 test:seo，检查移动端截图、目标语言页面、对应 canonical 和相关链接。重要版式改动再运行 audit:lh。增加链接时给外部链接设置 rel="noopener noreferrer"；给示例 API 地址加 Markdown 行内代码标记，以免被误解析为可访问链接。

首次上线当天填写 published。修改 Guide 标题后执行 `pnpm build && pnpm images:guides && pnpm build`，检查 public/media/guides 中对应语言的 1200×630 图片。邮箱统一维护在 src/lib/site.ts。
