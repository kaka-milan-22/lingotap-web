---
title: "OpenAI の API キーを取得して LingoTap で使う方法"
description: "OpenAI のプロジェクトでキーを発行し、権限を設定して Chrome 拡張機能の LingoTap でテキストモデルを試します。"
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

端末での翻訳は無料です。Cloud AI（BYOK）ではご自身の API キーを使い、料金が発生する場合があります。

API キーは OpenAI のどのプロジェクトからのリクエストかを識別します。Platform のアカウントと、対象プロジェクトでキーを作成する権限が必要です。

## キーの発行

1. <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a> にログインし、料金を計上するプロジェクトに切り替えます。表示されない場合は管理者に確認してください。
2. API Keys を開き、Create new secret key を選んで用途が分かる名前を付けます。
3. プロジェクトを確認します。Restricted を使う場合はモデル一覧の取得と、モデルに応じた生成先（Chat Completions または Responses）を許可します。
4. キー全体が表示されている間にコピーし、パスワードマネージャーに保管します。紛失した場合は新しいキーを発行してください。

## 料金について

LingoTap は無料のオープンソースの Chrome 拡張機能です。AI サービスの API 利用には料金が発生することがあります。キーの販売や無料枠の保証は行っていません。 OpenAI の利用料はモデルが受け取る文章と生成する文章の量に応じて決まります。モデルの料金、プロジェクトの使用量、残高を確認してください。

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · 料金について</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## LingoTap の設定

1. Chrome のツールバーから拡張機能の設定を開き、OpenAI を選んで API キーを貼り付けます。
2. 「モデルを取得」を選び、表示された API ホストへのアクセスを許可して、利用可能なテキスト生成モデルを選びます。音声や埋め込み用のモデルは翻訳に使えません。
3. 「翻訳をテスト」でサンプル文を送ります。API 利用料が発生する場合があります。訳文を確認して保存し、翻訳するタブを再読み込みします。
