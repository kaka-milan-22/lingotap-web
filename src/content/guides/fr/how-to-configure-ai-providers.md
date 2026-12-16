---
title: "LingoTap · Chrome Local AI / Cloud AI (BYOK) · Quels fournisseurs sont compatibles ?"
description: "La traduction locale est gratuite. Cloud AI (BYOK) utilise votre propre clé API et peut entraîner des frais."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key"]
---

Sur ordinateur compatible, Chrome Local AI est activé à la première installation. Sélectionnez une phrase sur une page HTTPS et cliquez sur Traduire. Chrome peut télécharger les modèles et demander un second clic. La traduction locale est gratuite. Cloud AI (BYOK) utilise votre propre clé API et peut entraîner des frais.

La traduction locale exige Chrome 138 ou ultérieur sur ordinateur, un appareil et une paire de langues compatibles. Après le premier téléchargement, vous pouvez traduire hors connexion tant que les modèles restent disponibles. Installez une voix locale dans la langue source pour écouter gratuitement mots, phrases et paragraphes.

## Cloud AI (BYOK)

Dans les paramètres, choisissez Cloud AI et un fournisseur. Suivez le lien pour créer votre clé et saisissez-la. Gardez le modèle proposé ou indiquez son ID, autorisez le domaine, testez puis enregistrez.

Cloud AI exige un identifiant de modèle. Si disponible, « Charger les modèles » classe les modèles datés du plus récent au plus ancien et propose un modèle de texte. Vérifiez le modèle et son prix avant de tester et d’enregistrer.

Pour Qwen, utilisez l’URL et la clé de la même région (Singapour ou Pékin). Pour MiniMax, saisissez l’ID du modèle. OpenRouter peut transmettre les requêtes à d’autres services. Vérifiez les droits et tarifs avant le test.

Créez votre clé dans Google AI Studio. Choisissez Google Gemini, saisissez la clé et testez un modèle de texte. Vérifiez les conditions d’âge (18 ans), d’usage professionnel et de facturation dans votre région. Les entrées et réponses des services gratuits peuvent être examinées par des personnes et servir à améliorer les produits. Évitez les données sensibles.

## Configurer LingoTap

Choisissez Personnalisé (compatible OpenAI). Renseignez l’URL de base HTTPS, l’identifiant du modèle de texte et la clé si le service en exige une. Autorisez l’accès à cet hôte. HTTP est réservé aux adresses de bouclage.

Lancez Ollama sur votre ordinateur et téléchargez un modèle de dialogue local adapté à la mémoire et à l’espace disque disponibles. Laissez le serveur actif et indiquez `http://localhost:11434/v1` et l’identifiant exact du modèle installé dans le profil personnalisé. La compatibilité et la vitesse dépendent du modèle et du matériel.

1. Cliquez sur « Charger les modèles » et autorisez Chrome à accéder à l’hôte indiqué. Choisissez un modèle de génération de texte disponible sur votre compte. Les modèles audio et d’embeddings ne traduisent pas.
2. Cliquez sur « Tester la traduction ». Il envoie une phrase prédéfinie et peut entraîner des frais d’API. Une fois la traduction affichée, cliquez sur « Enregistrer » et actualisez l’onglet à traduire.

## Traduction et lecture à voix haute

La voix système lit le texte avec une voix locale. La voix OpenAI facultative transmet le texte à OpenAI et utilise votre compte API. La voix OpenAI réutilise la clé de traduction OpenAI. Avec Claude ou un autre service de traduction, renseignez une clé OpenAI distincte pour la voix ou choisissez la voix système.
