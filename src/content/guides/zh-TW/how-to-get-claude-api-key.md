---
title: "如何申請 Claude API 金鑰並在 LingoTap 中使用"
description: "在 Claude Console 申請 Anthropic API 金鑰，指定工作區後到 LingoTap 測試翻譯。"
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-12"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

Claude API 金鑰可授權送往 Anthropic 的請求。Claude.ai 提供聊天功能，Claude Console 則管理開發者權限、工作區及 API 帳單。

## 建立金鑰

1. 註冊或登入 <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a>。若無法建立金鑰，請洽組織管理員。
2. 開啟 API keys，選取 Create key。若系統詢問連線方式，請選擇繼續使用 API 金鑰，再設定名稱及有效期限。
3. 選取自己的連結帳號，並將 Scope 設為要在 LingoTap 使用的工作區。
4. 趁畫面還顯示完整金鑰時複製到密碼管理工具。若遺失完整內容，請建立新金鑰。

## 費用說明

LingoTap 是免費、開放原始碼的 Chrome 擴充功能。AI 服務供應商可能依 API 用量收費。LingoTap 不販售金鑰，也不保證第三方提供免費額度。 **Claude Pro 或 Max 包含 API 額度嗎？** Pro 不含 API 額度。符合資格的 Max 訂閱者可以連結 Console 組織，領取每月 API 額度。翻譯前請確認 Console 餘額。API 與聊天用量分開計算。

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · 費用說明</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## 設定 LingoTap

1. 從 Chrome 工具列開啟擴充功能設定，選擇 Claude (Anthropic)，在 API 金鑰欄位貼上金鑰。
2. 選取「載入模型」，允許 Chrome 存取畫面上的 API 主機，再選擇可用的文字生成模型。音訊及嵌入模型無法翻譯。
3. 選取「測試翻譯」傳送固定例句，這可能產生 API 費用。確認譯文後儲存，再重新整理要翻譯的網頁。
