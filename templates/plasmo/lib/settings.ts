import { Storage } from '@plasmohq/storage'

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

export const SETTINGS_KEYS = {
  appearance: 'appearanceSettings',
  system: 'systemSettings',
  ui: 'uiSettings'
} as const

export const settingsStorage = new Storage({ area: 'local' })
