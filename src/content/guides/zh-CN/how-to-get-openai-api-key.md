---
title: "如何申请 OpenAI API Key 并在 LingoTap 中使用"
description: "从 OpenAI 项目创建 API 密钥，选择权限，在 LingoTap 翻译插件中测试文本模型。"
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

本地翻译免费。Cloud AI（BYOK）使用你自己的 API Key，服务商可能按用量收费。

API 密钥用于标识发往 OpenAI 项目的请求。申请前需要 Platform 账号，以及目标项目的密钥创建权限。

## 申请密钥

1. 登录 <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a>，切换到要承担费用的项目。找不到项目时请联系项目负责人。
2. 打开 API Keys，选择 Create new secret key，填写便于辨认的名称。
3. 核对项目。使用 Restricted 时，允许读取模型列表，并允许模型使用的生成接口（Chat Completions 或 Responses）。
4. 趁完整密钥可见时复制到密码管理器。丢失完整值后，请创建替代密钥。

## 费用说明

LingoTap 是免费开源的 Chrome 扩展。AI 服务商可能按 API 用量收费。LingoTap 不出售密钥，也不保证第三方提供免费额度。 OpenAI 按模型接收和生成的文本用量计费。请查看所选模型的价格、项目用量和账户余额。

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · 费用说明</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## 配置 LingoTap

1. 从 Chrome 工具栏打开扩展设置，选择 OpenAI，将密钥粘贴到 API 密钥栏。
2. 点击“加载模型”，允许 Chrome 访问显示的 API 主机，再选择账号可用的文本生成模型。音频和嵌入模型不能翻译。
3. 点击“测试翻译”发送固定例句，这可能产生 API 费用。看到译文后保存，刷新准备翻译的网页。
