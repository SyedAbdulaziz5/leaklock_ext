export type Severity = "critical" | "high" | "medium";

export interface SecretPattern {
  id: string;
  name: string;
  category: string;
  severity: Severity;
  example: string;
  placeholder: string;
}

/**
 * Mirrors the pattern registry in src/patterns.js of the extension.
 * Kept in sync manually — see CONTRIBUTING for how to add a new pattern.
 */
export const secretPatterns: SecretPattern[] = [
  { id: "aws-access-key", name: "AWS Access Key", category: "Cloud", severity: "critical", example: "AKIAIOSFODNN7EXAMPLE", placeholder: "[REDACTED_AWS_KEY]" },
  { id: "aws-secret", name: "AWS Secret Key", category: "Cloud", severity: "critical", example: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY", placeholder: "[REDACTED_AWS_SECRET]" },
  { id: "github-token", name: "GitHub Token", category: "VCS", severity: "critical", example: "ghp_16C7e42F292c6912E7710c838347Ae178B4a", placeholder: "[REDACTED_GITHUB_TOKEN]" },
  { id: "openai-key", name: "OpenAI API Key", category: "AI", severity: "critical", example: "sk-proj-Xk8pQ2mN...", placeholder: "[REDACTED_OPENAI_KEY]" },
  { id: "anthropic-key", name: "Anthropic API Key", category: "AI", severity: "critical", example: "sk-ant-api03-Xk8pQ2mN...", placeholder: "[REDACTED_ANTHROPIC_KEY]" },
  { id: "huggingface-token", name: "HuggingFace Token", category: "AI", severity: "high", example: "hf_qQTAoRLcbuKAWjjkV...", placeholder: "[REDACTED_HF_TOKEN]" },
  { id: "slack-token", name: "Slack Token", category: "Messaging", severity: "high", example: "xoxb-123456789012-...", placeholder: "[REDACTED_SLACK_TOKEN]" },
  { id: "stripe-secret", name: "Stripe Secret Key", category: "Payments", severity: "critical", example: "sk_live_51H8x2LkE3Xz9...", placeholder: "[REDACTED_STRIPE_KEY]" },
  { id: "stripe-restricted", name: "Stripe Restricted Key", category: "Payments", severity: "high", example: "rk_live_51H8x2LkE3Xz9...", placeholder: "[REDACTED_STRIPE_RESTRICTED]" },
  { id: "google-api-key", name: "Google API Key", category: "Cloud", severity: "high", example: "AIzaSyD-9tSrke72PouQMnMX...", placeholder: "[REDACTED_GOOGLE_KEY]" },
  { id: "npm-token", name: "NPM Token", category: "Registry", severity: "high", example: "npm_A1b2C3d4E5f6G7h8I9j0...", placeholder: "[REDACTED_NPM_TOKEN]" },
  { id: "sendgrid-key", name: "SendGrid API Key", category: "Email", severity: "high", example: "SG.Xk8pQ2mN.Yz1a2B3c4D...", placeholder: "[REDACTED_SENDGRID_KEY]" },
  { id: "db-connection", name: "Database URL", category: "Database", severity: "critical", example: "postgres://user:pass@host:5432/db", placeholder: "[REDACTED_DB_URL]" },
  { id: "private-key", name: "Private Key Block", category: "Cryptography", severity: "critical", example: "-----BEGIN RSA PRIVATE KEY-----", placeholder: "[REDACTED_PRIVATE_KEY]" },
  { id: "azure-conn-string", name: "Azure Connection String", category: "Cloud", severity: "critical", example: "DefaultEndpointsProtocol=https;AccountName=...", placeholder: "[REDACTED_AZURE_CONN]" },
  { id: "jwt-token", name: "JWT Token", category: "Auth", severity: "high", example: "eyJhbGciOiJIUzI1NiIs...", placeholder: "[REDACTED_JWT]" },
  { id: "twilio-sid", name: "Twilio Account SID", category: "Communications", severity: "high", example: "AC1a2b3c4d5e6f7g8h9i0j...", placeholder: "[REDACTED_TWILIO_SID]" },
  { id: "cloudflare-key", name: "Cloudflare API Key", category: "Cloud", severity: "critical", example: "cf_token=Xk8pQ2mNYz1a2B3c4D5e...", placeholder: "[REDACTED_CF_KEY]" },
  { id: "heroku-key", name: "Heroku API Key", category: "Cloud", severity: "high", example: "heroku_api_key=1a2b3c4d-5e6f-...", placeholder: "[REDACTED_HEROKU_KEY]" },
  { id: "digitalocean-token", name: "DigitalOcean Token", category: "Cloud", severity: "critical", example: "dop_v1_a1b2c3d4e5f6...", placeholder: "[REDACTED_DO_TOKEN]" },
  { id: "shopify-token", name: "Shopify Token", category: "E-commerce", severity: "critical", example: "shpat_a1b2c3d4e5f6...", placeholder: "[REDACTED_SHOPIFY_TOKEN]" },
];

export const categories = Array.from(new Set(secretPatterns.map((p) => p.category)));
