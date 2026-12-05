import { defineAppConfig } from '#imports'

// Define types for your config
declare module 'wxt/utils/define-app-config' {
  export interface WxtAppConfig {
    features?: {
      enableChat?: boolean
      maxTokens?: number
    }
  }
}

const parsedMaxTokens = Number.parseInt(import.meta.env.WXT_MAX_TOKENS ?? '1000', 10)

export default defineAppConfig({
  features: {
    enableChat: (import.meta.env.WXT_ENABLE_CHAT ?? 'true') === 'true',
    maxTokens: Number.isNaN(parsedMaxTokens) ? 1000 : parsedMaxTokens
  }
})
