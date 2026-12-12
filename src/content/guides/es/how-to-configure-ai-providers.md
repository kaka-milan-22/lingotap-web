---
title: "Cómo configurar la traducción y la lectura en voz alta"
description: "Elige un modelo de traducción remoto o local y configura la lectura en voz alta por separado."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-12"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key"]
---

Elige un modelo de traducción remoto o local y configura la lectura en voz alta por separado.

## Configurar LingoTap

Selecciona Personalizado (compatible con OpenAI). Introduce la URL base HTTPS, el identificador del modelo de texto y la clave si el servicio la exige. Permite el acceso al servidor. HTTP solo se admite en direcciones de bucle local.

Ejecuta Ollama en tu ordenador y descarga un modelo de chat local que quepa en la memoria y en el disco. Mantén el servidor activo e introduce `http://localhost:11434/v1` y el identificador exacto del modelo instalado en la configuración personalizada. La compatibilidad y la velocidad dependen del modelo y del equipo.

1. Pulsa «Cargar modelos», permite el acceso al servidor indicado y selecciona un modelo de generación de texto disponible. Los modelos de audio o de vectores no sirven para traducir.
2. Pulsa «Probar traducción». Envía una frase de ejemplo y puede generar cargos de API. Cuando veas la traducción, pulsa «Guardar» y actualiza la pestaña que quieras traducir.

## Traducción y lectura en voz alta

La voz del sistema lee el original con una voz local. La voz opcional de OpenAI envía el texto a OpenAI y utiliza tu cuenta de API. La voz de OpenAI reutiliza la clave de traducción de OpenAI. Si traduces con Claude o un servicio personalizado, indica otra clave de OpenAI para la voz o elige la voz del sistema.
