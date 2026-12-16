---
title: "LingoTap · Chrome Local AI / Cloud AI (BYOK) · ¿Qué proveedores admite?"
description: "La traducción local es gratuita. Cloud AI (BYOK) usa tu propia clave de API y puede generar cargos."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-get-claude-api-key"]
---

En equipos compatibles, Chrome Local AI viene activado al instalar la extensión. Selecciona una frase en una página HTTPS y pulsa Traducir. Chrome puede descargar modelos y pedirte otro clic la primera vez. La traducción local es gratuita. Cloud AI (BYOK) usa tu propia clave de API y puede generar cargos.

La traducción local requiere Chrome 138 o posterior para ordenador, un dispositivo y un par de idiomas compatibles. Tras la descarga inicial puedes traducir sin conexión mientras los modelos estén disponibles. Instala una voz local del idioma original para escuchar palabras, frases y párrafos gratis.

## Cloud AI (BYOK)

En Ajustes, elige Cloud AI y un proveedor. Abre su enlace, crea una clave y pégala. Usa el modelo sugerido o escribe su ID, autoriza el dominio, prueba la conexión y guarda los cambios.

Cloud AI requiere un ID de modelo. Cuando está disponible, «Cargar modelos» muestra primero los modelos con fecha más reciente y sugiere un modelo de texto. Comprueba el modelo y su precio antes de probar y guardar.

Para Qwen, usa la URL y la clave de la misma región (Singapur o Pekín). En MiniMax, escribe el ID del modelo. OpenRouter puede reenviar solicitudes a otros servicios. Revisa permisos y precios antes de probar.

Crea tu clave en Google AI Studio. Elige Google Gemini, introduce la clave y prueba un modelo de texto. Consulta los requisitos de edad (18 años), uso profesional o empresarial y pago regional. En servicios gratuitos se pueden revisar las entradas y respuestas manualmente y usarlas para mejorar productos. Evita datos sensibles.

## Configurar LingoTap

Selecciona Personalizado (compatible con OpenAI). Introduce la URL base HTTPS, el identificador del modelo de texto y la clave si el servicio la exige. Permite el acceso al servidor. HTTP solo se admite en direcciones de bucle local.

Ejecuta Ollama en tu ordenador y descarga un modelo de chat local que quepa en la memoria y en el disco. Mantén el servidor activo e introduce `http://localhost:11434/v1` y el identificador exacto del modelo instalado en la configuración personalizada. La compatibilidad y la velocidad dependen del modelo y del equipo.

1. Pulsa «Cargar modelos», permite el acceso al servidor indicado y selecciona un modelo de generación de texto disponible. Los modelos de audio o de vectores no sirven para traducir.
2. Pulsa «Probar traducción». Envía una frase de ejemplo y puede generar cargos de API. Cuando veas la traducción, pulsa «Guardar» y actualiza la pestaña que quieras traducir.

## Traducción y lectura en voz alta

La voz del sistema lee el original con una voz local. La voz opcional de OpenAI envía el texto a OpenAI y utiliza tu cuenta de API. La voz de OpenAI reutiliza la clave de traducción de OpenAI. Si traduces con Claude o un servicio personalizado, indica otra clave de OpenAI para la voz o elige la voz del sistema.
