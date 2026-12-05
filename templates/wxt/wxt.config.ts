import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'wxt'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  alias: {
    '@': rootDir,
  },
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  manifest: ({ browser }) => ({
    permissions: browser === 'firefox' ? ['storage'] : ['sidePanel', 'storage'],
    ...(browser !== 'firefox' && {
      side_panel: {
        default_path: 'sidepanel.html',
      },
    }),
    action: {
      default_title: 'Open Sidepanel',
    },
  }),
})
