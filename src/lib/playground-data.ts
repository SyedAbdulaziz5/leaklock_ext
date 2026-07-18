export interface PlaygroundScenario {
  id: string;
  label: string;
  filename: string;
  snippet: string;
}

export const playgroundScenarios: PlaygroundScenario[] = [
  {
    id: "aws",
    label: "AWS Credentials",
    filename: ".env",
    snippet: `AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1`,
  },
  {
    id: "github",
    label: "GitHub Token",
    filename: "terminal",
    snippet: `git remote set-url origin https://ghp_16C7e42F292c6912E7710c838347Ae178B4a@github.com/acme/internal-api.git`,
  },
  {
    id: "stripe",
    label: "Stripe Key",
    filename: "curl",
    snippet: `curl https://api.stripe.com/v1/charges \\
  -u sk_live_51H8x2LkE3Xz9wJalrXUtnFEMI7K7MDENG:`,
  },
  {
    id: "database",
    label: "Database URL",
    filename: "docker-compose.yml",
    snippet: `services:
  api:
    environment:
      DATABASE_URL: postgres://admin:sup3rSecret@db.internal.co:5432/production`,
  },
  {
    id: "openai",
    label: "OpenAI Key",
    filename: ".env.local",
    snippet: `OPENAI_API_KEY=sk-proj-XkA8pQ2mNvBz7HcT1LpRq0dWmS9uY6eKjF3xGhN4pQaBcDeFgHiJkLmNoPqRsTuVwXyZ0123456789AbCd`,
  },
];
