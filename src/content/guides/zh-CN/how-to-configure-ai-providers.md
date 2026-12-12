---
title: "在 LingoTap 配置 OpenAI、Claude 或本地模型"
description: "在设置中选择服务商，并在保存前测试文本生成模型。请求从扩展直接发往你配置的 API。"
updated: "2026-12-12"
category: "tutorials"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key", "how-to-use-lingotap", "use-ai-to-learn-english", "listen-to-english-pronunciation-in-chrome"]
published: "2026-12-12"
---

在设置中选择服务商，并在保存前测试文本生成模型。请求从扩展直接发往你配置的 API。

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
