---
title: "Come configurare la traduzione e la lettura ad alta voce"
description: "Scegli un modello di traduzione remoto o locale e configura separatamente la sintesi vocale."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-12"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key"]
---

Scegli un modello di traduzione remoto o locale e configura separatamente la sintesi vocale.

## Configurare LingoTap

Scegli Personalizzato (compatibile con OpenAI). Inserisci l’URL di base HTTPS, l’ID del modello di testo e la chiave se richiesta. Autorizza l’accesso all’host. HTTP è consentito solo per gli indirizzi di loopback.

Avvia Ollama sul computer e scarica un modello di chat locale adatto alla memoria e allo spazio su disco disponibili. Lascia il server in esecuzione e inserisci `http://localhost:11434/v1` e l’ID esatto del modello installato nel profilo personalizzato. Compatibilità e velocità dipendono dal modello e dall’hardware.

1. Seleziona «Carica modelli» e autorizza Chrome ad accedere all’host indicato. Scegli un modello di generazione del testo disponibile per il tuo account. I modelli audio e di embedding non traducono.
2. Seleziona «Prova traduzione». Invia una frase di esempio e può comportare costi API. Quando compare la traduzione, seleziona «Salva» e ricarica la scheda da tradurre.

## Traduzione e lettura ad alta voce

La voce di sistema legge il testo con una voce locale. La voce OpenAI facoltativa invia il testo a OpenAI e usa il tuo account API. La voce OpenAI usa la stessa chiave della traduzione OpenAI. Con Claude o un servizio di traduzione personalizzato, inserisci una chiave OpenAI separata per la voce oppure scegli la voce di sistema.
