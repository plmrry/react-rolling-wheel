import type { VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  buildCommand: "cd .. && pnpm run build",
  fluid: true,
  framework: "nextjs",
};
