import { useCallback, useEffect, useState } from 'react'
import {
  DEFAULT_APPEARANCE,
  DEFAULT_SYSTEM,
  DEFAULT_UI,
  settingsStorage,
  type AppearanceSettings,
  type SystemSettings,
  type UISettings
} from '@/lib/settings'

export function useSettings() {
  const [appearance, setAppearance] = useState<AppearanceSettings>(DEFAULT_APPEARANCE)
  const [system, setSystem] = useState<SystemSettings>(DEFAULT_SYSTEM)
  const [ui, setUI] = useState<UISettings>(DEFAULT_UI)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const loadSettings = async () => {
      try {
        const data = await settingsStorage.getAll()
        if (cancelled) return
        setAppearance(data.appearance)
        setSystem(data.system)
        setUI(data.ui)
      } catch (error) {
        console.error('Failed to load settings:', error)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadSettings()

    const unwatchAppearance = settingsStorage.appearance.watch((value) => {
      setAppearance(value ?? DEFAULT_APPEARANCE)
    })
    const unwatchSystem = settingsStorage.system.watch((value) => {
      setSystem(value ?? DEFAULT_SYSTEM)
    })
    const unwatchUI = settingsStorage.ui.watch((value) => {
      setUI(value ?? DEFAULT_UI)
    })

    return () => {
      cancelled = true
      unwatchAppearance()
      unwatchSystem()
      unwatchUI()
    }
  }, [])

  const updateAppearance = useCallback((updates: Partial<AppearanceSettings>) => {
    setAppearance((prev) => {
      const next = { ...prev, ...updates }
      void settingsStorage.appearance.setValue(next).catch((error) => {
        console.error('Failed to save appearance settings:', error)
      })
      return next
    })
  }, [])

  const updateSystem = useCallback((updates: Partial<SystemSettings>) => {
    setSystem((prev) => {
      const next = { ...prev, ...updates }
      void settingsStorage.system.setValue(next).catch((error) => {
        console.error('Failed to save system settings:', error)
      })
      return next
    })
  }, [])

  const updateUI = useCallback((updates: Partial<UISettings>) => {
    setUI((prev) => {
      const next = { ...prev, ...updates }
      void settingsStorage.ui.setValue(next).catch((error) => {
        console.error('Failed to save UI settings:', error)
      })
      return next
    })
  }, [])

  const resetSettings = useCallback(async () => {
    try {
      await settingsStorage.resetAll()
      setAppearance(DEFAULT_APPEARANCE)
      setSystem(DEFAULT_SYSTEM)
      setUI(DEFAULT_UI)
    } catch (error) {
      console.error('Failed to reset settings:', error)
    }
  }, [])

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
