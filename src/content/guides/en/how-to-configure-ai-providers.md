---
title: "LingoTap · Chrome Local AI / Cloud AI (BYOK) · Which AI providers are supported?"
description: "Local translation is free. Cloud AI (BYOK) uses your own API key and may incur charges."
updated: "2026-12-16"
category: "tutorials"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key", "how-to-use-lingotap", "use-ai-to-learn-english", "listen-to-english-pronunciation-in-chrome"]
published: "2026-12-12"
---

New installs use Chrome Local AI on supported desktop Chrome devices. Select a sentence on an HTTPS page and click Translate. Chrome may download language models and ask you to click again. Local translation is free. Cloud AI (BYOK) uses your own API key and may incur charges.

Local translation requires desktop Chrome 138+ and a supported device and language pair. After the initial download you can translate offline while the models are available. To hear words, sentences or paragraphs for free, install a local voice for the source language.

## Cloud AI (BYOK)

Choose Cloud AI in Settings, select a provider and follow its key link. Enter your key, accept the suggested model or type a model ID, grant access to that host, test and save.

Cloud AI requires a model ID. When available, Load Models lists dated models newest first and suggests a text model. Check the model and its price before testing and saving.

For Qwen use the workspace URL and key from the same region (Singapore or Beijing). Enter the model ID manually for MiniMax. OpenRouter may route requests to other services. Check permissions and pricing before testing.

Use Google AI Studio to create your own key. Select Google Gemini, enter the key and test a text model. Check eligibility (18+, professional or business use) and regional billing rules. Unpaid inputs and outputs may be reviewed by people and used to improve products. Avoid sensitive data.

## Connect a hosted account

Select OpenAI or Claude (Anthropic) and enter that provider’s API key. Use Load Models, allow the requested host permission and choose a text-generation model available to your account. An embedding or audio model cannot translate the sample.

## Connect a compatible endpoint

For a gateway, choose Custom (OpenAI-compatible) and enter its API base URL. Use HTTPS for a remote endpoint. A loopback server may use HTTP, for example `http://localhost:11434/v1`. Leave the key blank only if the service accepts anonymous requests. Enter the model ID manually if the gateway lacks a model catalog.

## Verify before reading

Run Test Translation. It sends a fixed sample so you can check access without selecting private text. If it fails, check host permission, base path, key and model ID. Save after success and refresh the article tab. For a practical check, translate “The server is running locally” and inspect the translation of locally.

## Use the error stage to narrow the search

If Load Models fails but the gateway documents a valid text model, enter that ID and test a sample. Some compatible servers omit the catalog endpoint. If the catalog loads but translation fails, verify that the chosen ID accepts text generation, not embeddings. If both work in Settings but the page uses old values, save and refresh the page. Keep your API key out of screenshots or issue reports.

After the sample succeeds, [finish a first translation on a webpage](../how-to-use-lingotap/).

## Translation and read-aloud

System voice reads the original with a matching local voice. Optional OpenAI speech sends the chosen text to OpenAI and uses your API account. With OpenAI translation, OpenAI speech uses the same key. With Claude or a custom translation service, enter a separate OpenAI speech key or select System Voice.
