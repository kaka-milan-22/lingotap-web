---
title: "LingoTap · Chrome Local AI / Cloud AI (BYOK) · Quali fornitori sono supportati?"
description: "La traduzione locale è gratuita. Cloud AI (BYOK) usa la tua chiave API e può comportare costi."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key"]
---

Sui computer compatibili, le nuove installazioni usano Chrome Local AI. Seleziona una frase in una pagina HTTPS e premi Traduci. Al primo uso Chrome può scaricare i modelli e chiedere un altro clic. La traduzione locale è gratuita. Cloud AI (BYOK) usa la tua chiave API e può comportare costi.

La traduzione locale richiede Chrome 138 o successivo per computer, un dispositivo e una coppia di lingue compatibili. Dopo il download iniziale puoi tradurre offline finché i modelli sono disponibili. Installa una voce locale della lingua originale per ascoltare gratis parole, frasi e paragrafi.

## Cloud AI (BYOK)

Nelle impostazioni scegli Cloud AI e un fornitore. Apri il link, crea una chiave e inseriscila. Usa il modello proposto o digita il suo ID, autorizza il dominio, prova e salva.

Cloud AI richiede un ID modello. Se disponibile, «Carica modelli» mostra i modelli con data dal più recente e suggerisce un modello di testo. Verifica modello e prezzo prima di provare e salvare.

Per Qwen usa URL e chiave della stessa regione (Singapore o Pechino). Per MiniMax digita l’ID del modello. OpenRouter può inoltrare richieste ad altri servizi. Controlla permessi e costi prima del test.

Crea la tua chiave in Google AI Studio. Scegli Google Gemini, inserisci la chiave e prova un modello di testo. Verifica i requisiti di età (18 anni), uso professionale o aziendale e pagamento nella tua area. Nei servizi gratuiti le persone possono esaminare dati e risposte per migliorare i prodotti. Evita dati sensibili.

## Configurare LingoTap

Scegli Personalizzato (compatibile con OpenAI). Inserisci l’URL di base HTTPS, l’ID del modello di testo e la chiave se richiesta. Autorizza l’accesso all’host. HTTP è consentito solo per gli indirizzi di loopback.

Avvia Ollama sul computer e scarica un modello di chat locale adatto alla memoria e allo spazio su disco disponibili. Lascia il server in esecuzione e inserisci `http://localhost:11434/v1` e l’ID esatto del modello installato nel profilo personalizzato. Compatibilità e velocità dipendono dal modello e dall’hardware.

1. Seleziona «Carica modelli» e autorizza Chrome ad accedere all’host indicato. Scegli un modello di generazione del testo disponibile per il tuo account. I modelli audio e di embedding non traducono.
2. Seleziona «Prova traduzione». Invia una frase di esempio e può comportare costi API. Quando compare la traduzione, seleziona «Salva» e ricarica la scheda da tradurre.

## Traduzione e lettura ad alta voce

La voce di sistema legge il testo con una voce locale. La voce OpenAI facoltativa invia il testo a OpenAI e usa il tuo account API. La voce OpenAI usa la stessa chiave della traduzione OpenAI. Con Claude o un servizio di traduzione personalizzato, inserisci una chiave OpenAI separata per la voce oppure scegli la voce di sistema.
