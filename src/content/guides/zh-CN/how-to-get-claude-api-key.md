---
title: "如何申请 Claude API Key 并在 LingoTap 中使用"
description: "在 Claude Console 申请 Anthropic API 密钥，选择工作区并在 LingoTap 中测试翻译。"
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

本地翻译免费。Cloud AI（BYOK）使用你自己的 API Key，服务商可能按用量收费。

Claude API 密钥用于授权发给 Anthropic 的请求。Claude.ai 用于聊天，Claude Console 用于管理开发者账号、工作区和 API 账单。

## 申请密钥

1. 登录或注册 <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> 账号。如果无法创建密钥，请联系组织管理员。
2. 打开 API keys，点击 Create key。如出现连接方式选项，选择继续使用 API 密钥，填写名称并选择有效期。
3. 在关联账号中选择自己，将 Scope 限定到准备在 LingoTap 中使用的工作区。
4. 趁完整密钥可见时复制到密码管理器。丢失完整值后，请创建替代密钥。

## 费用说明

LingoTap 是免费开源的 Chrome 扩展。AI 服务商可能按 API 用量收费。LingoTap 不出售密钥，也不保证第三方提供免费额度。 **Claude Pro 或 Max 包含 API 用量吗？** Pro 不包含 API 额度。符合条件的 Max 订阅用户可关联 Console 组织，领取每月 API 额度。翻译前请查看 Console 余额。API 用量与聊天用量分开计算。

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · 费用说明</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## 配置 LingoTap

1. 从 Chrome 工具栏打开扩展设置，选择 Claude (Anthropic)，将密钥粘贴到 API 密钥栏。
2. 点击“加载模型”，允许 Chrome 访问显示的 API 主机，再选择账号可用的文本生成模型。音频和嵌入模型不能翻译。
3. 点击“测试翻译”发送固定例句，这可能产生 API 费用。看到译文后保存，刷新准备翻译的网页。
