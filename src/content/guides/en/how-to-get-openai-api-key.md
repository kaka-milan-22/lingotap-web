---
title: "How to Get an OpenAI API Key and Use It in LingoTap"
description: "Create a project key, choose permissions and test an OpenAI text model in the LingoTap Chrome extension."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

Local translation is free. Cloud AI (BYOK) uses your own API key and may incur charges.

An API key identifies requests made on your project’s behalf. You need a Platform account and permission to create keys in the project you intend to bill.

## Get your key

1. Sign in to <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a> and select the intended project. Ask the project owner for access if it is missing.
2. Open API Keys, choose Create new secret key and give it a recognizable name.
3. Confirm the project. With Restricted permissions, allow model listing and the generation endpoint your model uses (Chat Completions or Responses).
4. Copy the secret while it is visible and keep it in a password manager. If you lose the full value, create a replacement.

## Billing

LingoTap is a free, open-source Chrome extension. Your AI provider may charge for API usage. LingoTap does not sell keys or guarantee free credits. OpenAI Platform bills for text sent to the model and text it generates. Check the selected model’s pricing, your project usage and your billing balance.

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · Billing</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## Configure LingoTap

1. Open the extension’s Settings from the Chrome toolbar. Select OpenAI and paste its key into API Key.
2. Choose Load Models, allow Chrome access to the displayed API host and pick an available text-generation model. Audio and embedding models cannot translate.
3. Choose Test Translation to send a fixed sample. This can incur API charges. When the translation appears, choose Save and refresh the tab where you want to translate.
