import { useCallback, useEffect, useState } from 'react'
import type { Theme } from '@/lib/settings'

export type ResolvedTheme = 'light' | 'dark'

interface UseThemeProps {
  theme: Theme
  onThemeChange?: (theme: Theme) => void
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light'
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function resolveTheme(theme: Theme): ResolvedTheme {
  return theme === 'system' ? getSystemTheme() : theme
}

function applyDocumentTheme(resolved: ResolvedTheme) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', resolved === 'dark')
  document.documentElement.style.colorScheme = resolved
}

export function useTheme({ theme, onThemeChange }: UseThemeProps) {
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() => resolveTheme(theme))

  useEffect(() => {
    const apply = () => {
      const resolved = resolveTheme(theme)
      setResolvedTheme(resolved)
      applyDocumentTheme(resolved)
    }

    apply()

    if (theme !== 'system' || typeof window === 'undefined' || !window.matchMedia) {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', apply)
    return () => mediaQuery.removeEventListener('change', apply)
  }, [theme])

  const setTheme = useCallback(
    (newTheme: Theme) => {
      onThemeChange?.(newTheme)
    },
    [onThemeChange]
  )

  return {
    theme,
    resolvedTheme,
    setTheme
  }
}
