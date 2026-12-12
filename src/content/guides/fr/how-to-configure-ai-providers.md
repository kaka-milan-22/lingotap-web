---
title: "Configurer la traduction et la lecture à voix haute"
description: "Choisissez un modèle de traduction distant ou local et réglez la lecture à voix haute séparément."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-12"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key"]
---

Choisissez un modèle de traduction distant ou local et réglez la lecture à voix haute séparément.

## Configurer LingoTap

Choisissez Personnalisé (compatible OpenAI). Renseignez l’URL de base HTTPS, l’identifiant du modèle de texte et la clé si le service en exige une. Autorisez l’accès à cet hôte. HTTP est réservé aux adresses de bouclage.

Lancez Ollama sur votre ordinateur et téléchargez un modèle de dialogue local adapté à la mémoire et à l’espace disque disponibles. Laissez le serveur actif et indiquez `http://localhost:11434/v1` et l’identifiant exact du modèle installé dans le profil personnalisé. La compatibilité et la vitesse dépendent du modèle et du matériel.

1. Cliquez sur « Charger les modèles » et autorisez Chrome à accéder à l’hôte indiqué. Choisissez un modèle de génération de texte disponible sur votre compte. Les modèles audio et d’embeddings ne traduisent pas.
2. Cliquez sur « Tester la traduction ». Il envoie une phrase prédéfinie et peut entraîner des frais d’API. Une fois la traduction affichée, cliquez sur « Enregistrer » et actualisez l’onglet à traduire.

## Traduction et lecture à voix haute

La voix système lit le texte avec une voix locale. La voix OpenAI facultative transmet le texte à OpenAI et utilise votre compte API. La voix OpenAI réutilise la clé de traduction OpenAI. Avec Claude ou un autre service de traduction, renseignez une clé OpenAI distincte pour la voix ou choisissez la voix système.
