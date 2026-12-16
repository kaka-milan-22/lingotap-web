export const providers = ["openai", "claude", "custom"] as const;
export type Provider = (typeof providers)[number];
export const guideSlugs = {
  openai: "guides/how-to-get-openai-api-key",
  claude: "guides/how-to-get-claude-api-key",
  custom: "guides/how-to-configure-ai-providers",
} as const;
export const keyUrls = {
  openai: "https://platform.openai.com/api-keys",
  claude: "https://platform.claude.com/keys/api-keys",
};
export const brands = { openai: "OpenAI", claude: "Claude" };

export const cloudProviders = [
  {
    name: "Google Gemini",
    base: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-3.5-flash-lite",
    keys: "https://aistudio.google.com/apikey",
  },
  {
    "name": "Grok (xAI)",
    "base": "https://api.x.ai/v1",
    "model": "grok-4.7",
    "keys": "https://console.x.ai/team/default/api-keys"
  },
  {
    "name": "OpenRouter",
    "base": "https://openrouter.ai/api/v1",
    "model": "openai/gpt-4o-mini",
    "keys": "https://openrouter.ai/settings/keys"
  },
  {
    "name": "DeepSeek",
    "base": "https://api.deepseek.com",
    "model": "deepseek-flash",
    "keys": "https://platform.deepseek.com/api_keys"
  },
  {
    "name": "Qwen (Alibaba Cloud)",
    "base": "https://{workspace}.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1",
    "model": "qwen3.8-flash",
    "keys": "https://www.alibabacloud.com/help/en/model-studio/get-api-key"
  },
  {
    "name": "Kimi (Moonshot AI)",
    "base": "https://api.moonshot.ai/v1",
    "model": "kimi-k3.1-pro",
    "keys": "https://platform.kimi.ai/docs/get-your-api-key"
  },
  {
    "name": "MiniMax",
    "base": "https://api.minimax.io/v1",
    "model": "MiniMax-M3.1-Flash",
    "keys": "https://platform.minimax.io/user-center/basic-information/interface-key"
  },
  {
    "name": "Hunyuan (TokenHub)",
    "base": "https://tokenhub.tencentmaas.com/v1",
    "model": "hy4",
    "keys": "https://cloud.tencent.com/document/product/1823/130090"
  }
] as const;

export const providerPolicies = [
  {
    "name": "OpenAI",
    "terms": "https://openai.com/policies/services-agreement/",
    "privacy": "https://openai.com/enterprise-privacy/"
  },
  {
    "name": "Anthropic",
    "terms": "https://www.anthropic.com/legal/commercial-terms",
    "privacy": "https://privacy.claude.com/"
  },
  {
    "name": "Google Gemini",
    "terms": "https://ai.google.dev/gemini-api/terms",
    "privacy": "https://policies.google.com/privacy"
  },
  {
    "name": "Grok (xAI)",
    "terms": "https://x.ai/legal/terms-of-service-enterprise",
    "privacy": "https://docs.grok.com/developers/faq/security"
  },
  {
    "name": "OpenRouter",
    "terms": "https://openrouter.ai/terms",
    "privacy": "https://openrouter.ai/privacy"
  },
  {
    "name": "DeepSeek",
    "terms": "https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html",
    "privacy": "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html"
  },
  {
    "name": "Qwen (Alibaba Cloud)",
    "terms": "https://www.alibabacloud.com/help/en/legal/latest/alibaba-cloud-international-website-product-terms-of-service-v-3-8-0",
    "privacy": "https://docs.modelstudio.console.alibabacloud.com/en/model-studio/data-retention-policy"
  },
  {
    "name": "Kimi (Moonshot AI)",
    "terms": "https://www.kimi.ai/user/agreement/en/business-service-agreement-overseas",
    "privacy": "https://www.kimi.ai/help/kimi-api/api-data-security"
  },
  {
    "name": "MiniMax",
    "terms": "https://platform.minimax.io/protocol/terms-of-service",
    "privacy": "https://platform.minimax.io/protocol/privacy-policy"
  },
  {
    "name": "Hunyuan (TokenHub)",
    "terms": "https://cloud.tencent.com/document/product/301/1967",
    "privacy": "https://cloud.tencent.com/document/product/301/11470"
  }
] as const;
