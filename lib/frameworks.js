export const DEFAULT_REPO = 'gh:evanlong-me/create-sidepanel-extension'

export const FRAMEWORKS = [
  {
    id: 'wxt',
    label: 'WXT',
    hint: 'Vite-based, multi-browser',
    outputDir: '.output/chrome-mv3'
  },
  {
    id: 'plasmo',
    label: 'Plasmo',
    hint: 'React-first, batteries included',
    outputDir: 'build/chrome-mv3-dev'
  }
]

export function resolveFramework(input, { fallbackToDefault = false } = {}) {
  const normalized = String(input ?? '').trim()
  if (!normalized) {
    return fallbackToDefault ? FRAMEWORKS[0] : undefined
  }

  if (/^\d+$/.test(normalized)) {
    const index = Number(normalized) - 1
    return FRAMEWORKS[index]
  }

  const lower = normalized.toLowerCase()
  return FRAMEWORKS.find((fw) => fw.id === lower)
}
