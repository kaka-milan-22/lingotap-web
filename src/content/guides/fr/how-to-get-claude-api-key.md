---
title: "Comment obtenir une clé API Claude et l’utiliser dans LingoTap"
description: "Créez une clé Anthropic pour votre espace de travail dans Claude Console, puis testez la traduction dans LingoTap."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

La traduction locale est gratuite. Cloud AI (BYOK) utilise votre propre clé API et peut entraîner des frais.

La clé Claude authentifie les requêtes envoyées à Anthropic. Claude.ai sert aux conversations. Claude Console gère les accès développeur, les espaces de travail et la facturation de l’API.

## Créer une clé

1. Connectez-vous à <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> ou créez un compte. Si la création de clés est désactivée, contactez l’administrateur.
2. Ouvrez API keys et choisissez Create key. Si plusieurs modes de connexion sont proposés, continuez avec une clé API. Choisissez un nom et une échéance.
3. Sélectionnez votre compte personnel et limitez la portée (Scope) à l’espace de travail destiné à LingoTap.
4. Copiez la clé complète pendant qu’elle est visible et conservez-la dans un gestionnaire de mots de passe. En cas de perte, créez-en une nouvelle.

## Facturation

LingoTap est une extension Chrome gratuite et open source. Votre fournisseur d’IA peut facturer l’utilisation de son API. LingoTap ne vend pas de clés et ne garantit aucun crédit gratuit. **Claude Pro ou Max inclut-il l’utilisation de l’API Claude ?** Pro n’inclut pas de crédits API. Les abonnés Max éligibles peuvent associer une organisation Console et réclamer des crédits API mensuels. Vérifiez votre solde avant de traduire. L’usage de l’API est comptabilisé séparément des conversations.

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · Facturation</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## Configurer LingoTap

1. Ouvrez les paramètres de l’extension depuis la barre d’outils de Chrome. Sélectionnez Claude (Anthropic) et collez la clé dans le champ prévu.
2. Cliquez sur « Charger les modèles » et autorisez Chrome à accéder à l’hôte indiqué. Choisissez un modèle de génération de texte disponible sur votre compte. Les modèles audio et d’embeddings ne traduisent pas.
3. Cliquez sur « Tester la traduction ». Il envoie une phrase prédéfinie et peut entraîner des frais d’API. Une fois la traduction affichée, cliquez sur « Enregistrer » et actualisez l’onglet à traduire.
