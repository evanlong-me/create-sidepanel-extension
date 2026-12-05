interface FirefoxSidebarAction {
  toggle(): Promise<void>
}

export function setupSidePanel(path = 'sidepanel.html') {
  if (browser.sidePanel) {
    browser.sidePanel
      .setPanelBehavior({ openPanelOnActionClick: true })
      .catch(console.error)

    browser.runtime.onInstalled.addListener(async () => {
      await browser.sidePanel.setOptions({ path, enabled: true })
      await browser.sidePanel.setPanelBehavior({ openPanelOnActionClick: true })
    })
    return
  }

  const sidebarAction = (
    browser as typeof browser & { sidebarAction?: FirefoxSidebarAction }
  ).sidebarAction

  if (sidebarAction) {
    const actionApi = browser.action ?? browser.browserAction
    actionApi?.onClicked.addListener(() => {
      void sidebarAction.toggle().catch(console.error)
    })
  }
}
