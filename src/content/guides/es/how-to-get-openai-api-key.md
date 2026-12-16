---
title: "Cómo obtener una clave API de OpenAI y usarla en LingoTap"
description: "Crea una clave de proyecto en OpenAI, elige sus permisos y prueba un modelo de texto en la extensión de Chrome LingoTap."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

La traducción local es gratuita. Cloud AI (BYOK) usa tu propia clave de API y puede generar cargos.

La clave API identifica las solicitudes de tu proyecto en OpenAI. Necesitas una cuenta de Platform con permiso para crear claves en el proyecto que asumirá el coste.

## Crear la clave

1. Inicia sesión en <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a> y elige el proyecto que asumirá el coste. Si no aparece, pide acceso a su responsable.
2. Abre API Keys, pulsa Create new secret key y escribe un nombre que te ayude a identificarla.
3. Confirma el proyecto. Con Restricted, permite consultar el catálogo de modelos y generar texto mediante Chat Completions o Responses según el modelo.
4. Copia la clave completa mientras esté visible y consérvala en un gestor de contraseñas. Si pierdes el valor completo, crea otra.

## Facturación

LingoTap es una extensión de Chrome gratuita y de código abierto. Tu proveedor de IA puede cobrar por el uso de la API. LingoTap no vende claves ni garantiza créditos gratuitos. El coste depende del modelo y del volumen de texto recibido y generado. Consulta las tarifas del modelo, el consumo del proyecto y el saldo de facturación.

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · Facturación</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## Configurar LingoTap

1. Abre los ajustes de la extensión desde la barra de herramientas de Chrome. Selecciona OpenAI y pega la clave en el campo de API.
2. Pulsa «Cargar modelos», permite el acceso al servidor indicado y selecciona un modelo de generación de texto disponible. Los modelos de audio o de vectores no sirven para traducir.
3. Pulsa «Probar traducción». Envía una frase de ejemplo y puede generar cargos de API. Cuando veas la traducción, pulsa «Guardar» y actualiza la pestaña que quieras traducir.
