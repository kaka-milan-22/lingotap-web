---
title: "Comment obtenir une clé API OpenAI et l’utiliser dans LingoTap"
description: "Créez une clé de projet OpenAI, réglez ses autorisations et testez un modèle de texte dans l’extension Chrome LingoTap."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

La traduction locale est gratuite. Cloud AI (BYOK) utilise votre propre clé API et peut entraîner des frais.

Une clé API identifie les appels effectués pour votre projet OpenAI. Il vous faut un compte Platform autorisé à créer des clés dans le projet à facturer.

## Créer une clé

1. Connectez-vous à <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a> et sélectionnez le projet à facturer. S’il manque, contactez son responsable.
2. Ouvrez API Keys, choisissez Create new secret key et donnez à la clé un nom reconnaissable.
3. Confirmez le projet. Avec Restricted, autorisez la lecture du catalogue et la génération via Chat Completions ou Responses, selon le modèle.
4. Copiez la clé complète pendant qu’elle est visible et conservez-la dans un gestionnaire de mots de passe. En cas de perte, créez-en une nouvelle.

## Facturation

LingoTap est une extension Chrome gratuite et open source. Votre fournisseur d’IA peut facturer l’utilisation de son API. LingoTap ne vend pas de clés et ne garantit aucun crédit gratuit. Le coût dépend du modèle et du volume de texte reçu et généré. Consultez le tarif du modèle, la consommation du projet et le solde de facturation.

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · Facturation</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## Configurer LingoTap

1. Ouvrez les paramètres de l’extension depuis la barre d’outils de Chrome. Sélectionnez OpenAI et collez la clé dans le champ prévu.
2. Cliquez sur « Charger les modèles » et autorisez Chrome à accéder à l’hôte indiqué. Choisissez un modèle de génération de texte disponible sur votre compte. Les modèles audio et d’embeddings ne traduisent pas.
3. Cliquez sur « Tester la traduction ». Il envoie une phrase prédéfinie et peut entraîner des frais d’API. Une fois la traduction affichée, cliquez sur « Enregistrer » et actualisez l’onglet à traduire.
