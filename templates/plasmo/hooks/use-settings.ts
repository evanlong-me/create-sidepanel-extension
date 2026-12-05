import { useCallback } from 'react'
import { useStorage } from '@plasmohq/storage/hook'
import {
  DEFAULT_APPEARANCE,
  DEFAULT_SYSTEM,
  DEFAULT_UI,
  SETTINGS_KEYS,
  settingsStorage,
  type AppearanceSettings,
  type SystemSettings,
  type UISettings
} from '~/lib/settings'

export function useSettings() {
  const [appearance, setAppearance, appearanceStore] = useStorage<AppearanceSettings>(
    { key: SETTINGS_KEYS.appearance, instance: settingsStorage },
    DEFAULT_APPEARANCE
  )
  const [system, setSystem, systemStore] = useStorage<SystemSettings>(
    { key: SETTINGS_KEYS.system, instance: settingsStorage },
    DEFAULT_SYSTEM
  )
  const [ui, setUI, uiStore] = useStorage<UISettings>(
    { key: SETTINGS_KEYS.ui, instance: settingsStorage },
    DEFAULT_UI
  )

  const loading =
    appearanceStore.isLoading || systemStore.isLoading || uiStore.isLoading

  const updateAppearance = useCallback(
    (updates: Partial<AppearanceSettings>) => {
      void setAppearance((prev) => ({
        ...(prev ?? DEFAULT_APPEARANCE),
        ...updates
      }))
    },
    [setAppearance]
  )

  const updateSystem = useCallback(
    (updates: Partial<SystemSettings>) => {
      void setSystem((prev) => ({
        ...(prev ?? DEFAULT_SYSTEM),
        ...updates
      }))
    },
    [setSystem]
  )

  const updateUI = useCallback(
    (updates: Partial<UISettings>) => {
      void setUI((prev) => ({
        ...(prev ?? DEFAULT_UI),
        ...updates
      }))
    },
    [setUI]
  )

  const resetSettings = useCallback(() => {
    appearanceStore.remove()
    systemStore.remove()
    uiStore.remove()
  }, [appearanceStore, systemStore, uiStore])

  return {
    appearance,
    system,
    ui,
    loading,
    updateAppearance,
    updateSystem,
    updateUI,
    resetSettings
  }
}
