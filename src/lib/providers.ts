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
