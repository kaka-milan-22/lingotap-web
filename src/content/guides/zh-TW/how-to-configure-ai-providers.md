---
title: "設定翻譯與朗讀服務"
description: "選擇雲端或本機翻譯模型，並另外設定朗讀服務。"
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-12"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key"]
---

選擇雲端或本機翻譯模型，並另外設定朗讀服務。

## 設定 LingoTap

選擇 自訂（相容 OpenAI），輸入服務的 HTTPS Base URL、文字模型 ID 及服務要求的金鑰，並允許存取該主機。只有本機回送位址可使用 HTTP。

可在電腦上執行 Ollama，下載適合記憶體和磁碟空間的本機對話模型。保持服務運作，在自訂服務輸入 `http://localhost:11434/v1` 與已安裝模型的完整 ID。相容性與速度依模型及硬體而異。

1. 選取「載入模型」，允許 Chrome 存取畫面上的 API 主機，再選擇可用的文字生成模型。音訊及嵌入模型無法翻譯。
2. 選取「測試翻譯」傳送固定例句，這可能產生 API 費用。確認譯文後儲存，再重新整理要翻譯的網頁。

## 翻譯與朗讀

系統語音使用相符的本機聲音。選用 OpenAI 語音會將文字傳給 OpenAI，費用計入你的 API 帳戶。 使用 OpenAI 翻譯時，OpenAI 朗讀會沿用同一把金鑰。若選用 Claude 或自訂翻譯服務，請另外輸入 OpenAI 朗讀金鑰，或選擇系統語音。
