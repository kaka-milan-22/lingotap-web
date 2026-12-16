---
title: "How to Get a Claude API Key and Use It in LingoTap"
description: "Create a workspace-scoped Anthropic key in Claude Console and test a Claude model in LingoTap."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

Local translation is free. Cloud AI (BYOK) uses your own API key and may incur charges.

A Claude API key authorizes requests to Anthropic on behalf of your account. Claude.ai is for chat. Claude Console manages developer access, workspaces and API billing.

## Get your key

1. Sign in to <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> or create a Console account. Ask an administrator for key creation access if needed.
2. Open API keys and choose Create key. If prompted, continue with an API key. Give it a name and choose an expiry.
3. Select your own linked account and scope the key to the workspace you will use in LingoTap.
4. Copy the secret while it is visible and keep it in a password manager. If you lose the full value, create a replacement.

## Billing

LingoTap is a free, open-source Chrome extension. Your AI provider may charge for API usage. LingoTap does not sell keys or guarantee free credits. **Does Claude Pro or Max include Claude API usage?** Pro does not include API credits. Eligible Max subscribers can link a Console organization and claim monthly API credits. Check your Console balance before translating. API usage is metered separately from chats.

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · Billing</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## Configure LingoTap

1. Open the extension’s Settings from the Chrome toolbar. Select Claude (Anthropic) and paste its key into API Key.
2. Choose Load Models, allow Chrome access to the displayed API host and pick an available text-generation model. Audio and embedding models cannot translate.
3. Choose Test Translation to send a fixed sample. This can incur API charges. When the translation appears, choose Save and refresh the tab where you want to translate.
