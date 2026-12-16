---
title: "Come ottenere una chiave API OpenAI e usarla in LingoTap"
description: "Crea una chiave di progetto OpenAI, scegli le autorizzazioni e prova un modello di testo nell’estensione Chrome LingoTap."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

La traduzione locale è gratuita. Cloud AI (BYOK) usa la tua chiave API e può comportare costi.

Una chiave API identifica le richieste del tuo progetto OpenAI. Serve un account Platform con il permesso di creare chiavi nel progetto a cui addebitare i costi.

## Creare una chiave

1. Accedi a <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a> e seleziona il progetto a cui addebitare i costi. Se non lo trovi, contatta il responsabile.
2. Apri API Keys, scegli Create new secret key e assegna un nome riconoscibile.
3. Conferma il progetto. Se scegli Restricted, autorizza la lettura del catalogo e la generazione tramite Chat Completions o Responses in base al modello.
4. Copia la chiave completa mentre è visibile e conservala in un gestore di password. Se la perdi, creane una nuova.

## Costi e fatturazione

LingoTap è un’estensione Chrome gratuita e open source. Il provider di IA può addebitare i costi delle chiamate API. LingoTap non vende chiavi e non garantisce crediti gratuiti. Il costo dipende dal modello e dalla quantità di testo ricevuto e generato. Controlla il prezzo del modello, il consumo del progetto e il saldo di fatturazione.

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · Costi e fatturazione</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## Configurare LingoTap

1. Apri le impostazioni dell’estensione dalla barra degli strumenti di Chrome. Seleziona OpenAI e incolla la chiave nel campo API.
2. Seleziona «Carica modelli» e autorizza Chrome ad accedere all’host indicato. Scegli un modello di generazione del testo disponibile per il tuo account. I modelli audio e di embedding non traducono.
3. Seleziona «Prova traduzione». Invia una frase di esempio e può comportare costi API. Quando compare la traduzione, seleziona «Salva» e ricarica la scheda da tradurre.
