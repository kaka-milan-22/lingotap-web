---
title: "Come ottenere una chiave API Claude e usarla in LingoTap"
description: "Crea una chiave Anthropic per il tuo spazio di lavoro in Claude Console e prova la traduzione in LingoTap."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

La traduzione locale è gratuita. Cloud AI (BYOK) usa la tua chiave API e può comportare costi.

La chiave API Claude autorizza le richieste inviate ad Anthropic. Claude.ai serve per le chat. Claude Console gestisce gli accessi degli sviluppatori, gli spazi di lavoro e la fatturazione API.

## Creare una chiave

1. Crea un account <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> o accedi. Se non puoi creare chiavi, chiedi all’amministratore di verificare il tuo ruolo.
2. Apri API keys e scegli Create key. Se compaiono più modalità di connessione, continua con una chiave API. Imposta un nome e una scadenza.
3. Seleziona il tuo account personale e limita l’ambito (Scope) allo spazio di lavoro che userai con LingoTap.
4. Copia la chiave completa mentre è visibile e conservala in un gestore di password. Se la perdi, creane una nuova.

## Costi e fatturazione

LingoTap è un’estensione Chrome gratuita e open source. Il provider di IA può addebitare i costi delle chiamate API. LingoTap non vende chiavi e non garantisce crediti gratuiti. **Claude Pro o Max comprende l’uso delle API Claude?** Pro non include crediti API. Gli abbonati Max idonei possono collegare un’organizzazione Console e richiedere crediti API mensili. Controlla il saldo prima di tradurre. Il consumo delle API è conteggiato separatamente dalle chat.

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · Costi e fatturazione</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## Configurare LingoTap

1. Apri le impostazioni dell’estensione dalla barra degli strumenti di Chrome. Seleziona Claude (Anthropic) e incolla la chiave nel campo API.
2. Seleziona «Carica modelli» e autorizza Chrome ad accedere all’host indicato. Scegli un modello di generazione del testo disponibile per il tuo account. I modelli audio e di embedding non traducono.
3. Seleziona «Prova traduzione». Invia una frase di esempio e può comportare costi API. Quando compare la traduzione, seleziona «Salva» e ricarica la scheda da tradurre.
