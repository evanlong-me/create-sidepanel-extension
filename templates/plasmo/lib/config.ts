// Runtime configuration, bundled at build time (read-only).
// Override values with PLASMO_PUBLIC_* environment variables
// (see .env.example) — Plasmo inlines them during dev/build.
const parsedMaxTokens = Number.parseInt(process.env.PLASMO_PUBLIC_MAX_TOKENS ?? '1000', 10)

export const appConfig = {
  features: {
    enableChat: (process.env.PLASMO_PUBLIC_ENABLE_CHAT ?? 'true') === 'true',
    maxTokens: Number.isNaN(parsedMaxTokens) ? 1000 : parsedMaxTokens
  }
} as const
