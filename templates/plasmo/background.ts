import { setupSidePanel } from '~/lib/sidepanel'

console.log('Background script loaded!', { id: chrome.runtime.id })
setupSidePanel()
