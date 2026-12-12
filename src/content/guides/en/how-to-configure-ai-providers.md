---
title: "Configure OpenAI, Claude or a local model in LingoTap"
description: "Choose a provider in Settings and test one text-generation model before saving. The extension calls the endpoint you configure directly."
updated: "2026-12-12"
category: "translation"
related: ["translate-selected-text-in-chrome", "use-ai-to-learn-english"]
---

Choose a provider in Settings and test one text-generation model before saving. The extension calls the endpoint you configure directly.

## Connect a hosted account

Select OpenAI or Claude (Anthropic) and enter that provider’s API key. Use Load Models, allow the requested host permission and choose a text-generation model available to your account. An embedding or audio model cannot translate the sample.

## Connect a compatible endpoint

For a gateway, choose Custom (OpenAI-compatible) and enter its API base URL. Use HTTPS for a remote endpoint. A loopback server may use HTTP, for example `http://localhost:11434/v1`. Leave the key blank only if the service accepts anonymous requests. Enter the model ID manually if the gateway lacks a model catalog.

## Verify before reading

Run Test Translation. It sends a fixed sample so you can check access without selecting private text. If it fails, check host permission, base path, key and model ID. Save after success and refresh the article tab. For a practical check, translate “The server is running locally” and inspect the translation of locally.
