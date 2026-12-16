---
title: "LingoTap · Chrome Local AI / Cloud AI (BYOK) · 支持哪些 AI 服务商？"
description: "本地翻译免费。Cloud AI（BYOK）使用你自己的 API Key，服务商可能按用量收费。"
updated: "2026-12-16"
category: "tutorials"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key", "how-to-use-lingotap", "use-ai-to-learn-english", "listen-to-english-pronunciation-in-chrome"]
published: "2026-12-12"
---

在支持的桌面版 Chrome 上，新安装默认使用 Chrome Local AI。打开 HTTPS 网页，选中句子并点击翻译。首次使用时 Chrome 可能需要下载语言模型，按提示再次点击即可。 本地翻译免费。Cloud AI（BYOK）使用你自己的 API Key，服务商可能按用量收费。

本地翻译需要桌面版 Chrome 138 或更高版本，且设备和语言组合受支持。首次下载完成后，模型可用时能离线翻译。安装匹配原文语言的本地语音包，即可免费朗读单词、句子和段落。

## Cloud AI (BYOK)

在设置中选择 Cloud AI 和服务商，打开对应链接申请 API Key。填入 Key，保留推荐模型或输入 Model ID，授权该域名，测试通过后保存。

Cloud AI 必须填写 Model ID。支持“加载模型”的服务会按时间倒序列出有日期的模型，并推荐文本模型。测试和保存前请核对模型与费用。

Qwen 的 Workspace URL 和 Key 必须来自同一区域（新加坡或北京）。MiniMax 需手动输入 Model ID。OpenRouter 可能将请求转给其他服务商，测试前请核对权限与费用。

在 Google AI Studio 创建自己的 Key，选择 Google Gemini，填入 Key 并测试文本模型。请核对使用资格（年满 18 岁，用于专业或商业用途）及地区付费要求。未付费服务的输入和输出可能用于人工审核和产品改进，请勿发送敏感信息。

## 连接在线账户

选择 OpenAI 或 Claude（Anthropic），填写对应的 API Key。点加载模型，允许访问所需主机，选择账户可用的文本生成模型。向量模型和音频模型不能翻译测试句。

## 连接兼容服务

网关请选择自定义 OpenAI 兼容服务，并填写 API base URL。远程地址使用 HTTPS；本地回环服务可用 HTTP，如 `http://localhost:11434/v1`。仅当服务允许匿名访问时留空密钥。没有模型列表接口时，可手填模型 ID。

## 阅读前验证

点测试翻译。它发送固定样例，无需选中私人文本。失败时检查主机权限、路径、密钥和模型 ID。成功后保存，刷新文章标签页。可翻译 “The server is running locally”，观察 locally 的译法。

## 根据失败阶段缩小排查范围

已知网关的文本模型 ID 时，模型列表加载失败可先手填并测试，有些兼容服务没有列表端点。目录正常但翻译失败时，检查是否误选了 embedding 模型。设置测试正常、网页仍使用旧配置时，保存后刷新。截图或反馈中不要包含密钥。

样例成功后，[完成第一次网页翻译](../how-to-use-lingotap/)。

## 翻译与朗读

系统语音使用匹配的本地声音。启用 OpenAI 语音后，朗读的文本会发送至 OpenAI，并使用你的 API 账户。 使用 OpenAI 翻译时，OpenAI 朗读沿用同一密钥。使用 Claude 或自定义翻译服务时，可单独填写 OpenAI 朗读密钥，或选择系统语音。
