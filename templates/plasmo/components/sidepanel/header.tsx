import { Button } from '~/components/ui/button'
import type { ResolvedTheme } from '~/hooks/use-theme'
import { Heart, Moon, Sun } from 'lucide-react'

interface SidepanelHeaderProps {
  subtitle: string
  resolvedTheme: ResolvedTheme
  onToggleTheme: () => void
}

export function SidepanelHeader({
  subtitle,
  resolvedTheme,
  onToggleTheme
}: SidepanelHeaderProps) {
  const isDark = resolvedTheme === 'dark'

  return (
    <div className="border-b px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <Heart className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-semibold text-lg truncate">Sidepanel Template</h1>
          <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  )
}
