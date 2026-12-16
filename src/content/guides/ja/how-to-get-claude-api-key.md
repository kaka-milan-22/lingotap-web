---
title: "Claude の API キーを取得して LingoTap で使う方法"
description: "Claude Console でワークスペースを指定して Anthropic の API キーを作成し、LingoTap で翻訳を確認します。"
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

端末での翻訳は無料です。Cloud AI（BYOK）ではご自身の API キーを使い、料金が発生する場合があります。

Claude の API キーは Anthropic へのリクエストを認証します。Claude.ai はチャット用です。開発者の権限、ワークスペース、API の請求は Claude Console で管理します。

## キーの発行

1. <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> に登録またはログインします。キーを作成できないときは管理者に連絡します。
2. API keys を開いて Create key を選びます。接続方法を聞かれたら API キーで続行し、名前と有効期限を指定します。
3. 自分のアカウントを選び、Scope を LingoTap で使うワークスペースに限定します。
4. キー全体が表示されている間にコピーし、パスワードマネージャーに保管します。紛失した場合は新しいキーを発行してください。

## 料金について

LingoTap は無料のオープンソースの Chrome 拡張機能です。AI サービスの API 利用には料金が発生することがあります。キーの販売や無料枠の保証は行っていません。 **Claude Pro や Max に API 利用枠はありますか？** Pro に API クレジットは含まれません。対象の Max 契約者は Console の組織を連携して月ごとの API クレジットを受け取れます。翻訳前に残高を確認してください。チャットと API の利用量は別々に計算されます。

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · 料金について</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## LingoTap の設定

1. Chrome のツールバーから拡張機能の設定を開き、Claude (Anthropic) を選んで API キーを貼り付けます。
2. 「モデルを取得」を選び、表示された API ホストへのアクセスを許可して、利用可能なテキスト生成モデルを選びます。音声や埋め込み用のモデルは翻訳に使えません。
3. 「翻訳をテスト」でサンプル文を送ります。API 利用料が発生する場合があります。訳文を確認して保存し、翻訳するタブを再読み込みします。
