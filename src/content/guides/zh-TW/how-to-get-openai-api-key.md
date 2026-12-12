---
title: "如何申請 OpenAI API 金鑰並在 LingoTap 中使用"
description: "在 OpenAI 專案建立 API 金鑰、設定權限，並用 LingoTap 擴充功能測試文字模型。"
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-12"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

API 金鑰可識別送往 OpenAI 專案的請求。請先準備 Platform 帳號，並確認你有權在該專案建立金鑰。

## 建立金鑰

1. 登入 <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a>，切換到負擔費用的專案。若找不到專案，請聯絡專案負責人。
2. 開啟 API Keys，選取 Create new secret key，輸入容易辨識的名稱。
3. 確認專案。若選擇 Restricted，請允許讀取模型清單，並授權模型使用的生成端點（Chat Completions 或 Responses）。
4. 趁畫面還顯示完整金鑰時複製到密碼管理工具。若遺失完整內容，請建立新金鑰。

## 費用說明

LingoTap 是免費、開放原始碼的 Chrome 擴充功能。AI 服務供應商可能依 API 用量收費。LingoTap 不販售金鑰，也不保證第三方提供免費額度。 OpenAI 依模型接收及產生的文字用量計費。請查看模型價格、專案用量與帳戶餘額。

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · 費用說明</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## 設定 LingoTap

1. 從 Chrome 工具列開啟擴充功能設定，選擇 OpenAI，在 API 金鑰欄位貼上金鑰。
2. 選取「載入模型」，允許 Chrome 存取畫面上的 API 主機，再選擇可用的文字生成模型。音訊及嵌入模型無法翻譯。
3. 選取「測試翻譯」傳送固定例句，這可能產生 API 費用。確認譯文後儲存，再重新整理要翻譯的網頁。
