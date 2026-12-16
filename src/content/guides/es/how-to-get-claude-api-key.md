---
title: "Cómo obtener una clave API de Claude y usarla en LingoTap"
description: "Crea una clave de Anthropic para tu espacio de trabajo en Claude Console y prueba la traducción en LingoTap."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

La traducción local es gratuita. Cloud AI (BYOK) usa tu propia clave de API y puede generar cargos.

La clave API de Claude autentica tus solicitudes a Anthropic. Claude.ai sirve para chatear. Claude Console gestiona el acceso de desarrollo, los espacios de trabajo y la facturación de la API.

## Crear la clave

1. Crea una cuenta en <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> o inicia sesión. Si no puedes crear claves, consulta al administrador.
2. Abre API keys y pulsa Create key. Si te propone varios métodos de conexión, continúa con una clave API. Elige un nombre y un plazo de validez.
3. Selecciona tu cuenta personal y limita el alcance (Scope) al espacio de trabajo que usarás en LingoTap.
4. Copia la clave completa mientras esté visible y consérvala en un gestor de contraseñas. Si pierdes el valor completo, crea otra.

## Facturación

LingoTap es una extensión de Chrome gratuita y de código abierto. Tu proveedor de IA puede cobrar por el uso de la API. LingoTap no vende claves ni garantiza créditos gratuitos. **¿Claude Pro o Max incluye el uso de la API de Claude?** Pro no incluye créditos de API. Si tu suscripción Max cumple los requisitos, puedes vincular una organización de Console y solicitar créditos mensuales. Consulta el saldo antes de traducir. El consumo de API se contabiliza aparte del chat.

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · Facturación</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## Configurar LingoTap

1. Abre los ajustes de la extensión desde la barra de herramientas de Chrome. Selecciona Claude (Anthropic) y pega la clave en el campo de API.
2. Pulsa «Cargar modelos», permite el acceso al servidor indicado y selecciona un modelo de generación de texto disponible. Los modelos de audio o de vectores no sirven para traducir.
3. Pulsa «Probar traducción». Envía una frase de ejemplo y puede generar cargos de API. Cuando veas la traducción, pulsa «Guardar» y actualiza la pestaña que quieras traducir.
