import { setupSidePanel } from '@/lib/sidepanel'

export default defineBackground(() => {
  console.log('Background script loaded!', { id: browser.runtime.id })
  setupSidePanel()
})
