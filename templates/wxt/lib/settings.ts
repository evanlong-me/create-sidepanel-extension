import { storage } from '#imports'

export type Theme = 'system' | 'light' | 'dark'
export type TabId = 'home' | 'profile' | 'settings'

export interface AppearanceSettings {
  theme: Theme
}

export interface SystemSettings {
  notifications: boolean
  syncInterval: number
}

export interface UISettings {
  activeTab: TabId
}

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  theme: 'system'
}

export const DEFAULT_SYSTEM: SystemSettings = {
  notifications: true,
  syncInterval: 15
}

export const DEFAULT_UI: UISettings = {
  activeTab: 'home'
}

const appearance = storage.defineItem<AppearanceSettings>('local:appearanceSettings', {
  fallback: DEFAULT_APPEARANCE
})

const system = storage.defineItem<SystemSettings>('local:systemSettings', {
  fallback: DEFAULT_SYSTEM
})

const ui = storage.defineItem<UISettings>('local:uiSettings', {
  fallback: DEFAULT_UI
})

export const settingsStorage = {
  appearance,
  system,
  ui,
  async getAll() {
    const [appearanceValue, systemValue, uiValue] = await Promise.all([
      appearance.getValue(),
      system.getValue(),
      ui.getValue()
    ])
    return {
      appearance: appearanceValue,
      system: systemValue,
      ui: uiValue
    }
  },
  async resetAll() {
    await Promise.all([
      appearance.removeValue(),
      system.removeValue(),
      ui.removeValue()
    ])
  }
}
