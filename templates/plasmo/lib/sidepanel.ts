export function setupSidePanel(path = 'sidepanel.html') {
  if (!chrome.sidePanel) return

  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch(console.error)

  chrome.runtime.onInstalled.addListener(() => {
    chrome.sidePanel
      .setOptions({ path, enabled: true })
      .catch(console.error)
    chrome.sidePanel
      .setPanelBehavior({ openPanelOnActionClick: true })
      .catch(console.error)
  })
}
