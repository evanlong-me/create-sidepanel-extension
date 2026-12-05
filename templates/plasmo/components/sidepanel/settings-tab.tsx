import { useEffect, useState } from 'react'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { ScrollArea } from '~/components/ui/scroll-area'
import { Separator } from '~/components/ui/separator'
import { Switch } from '~/components/ui/switch'
import type { AppearanceSettings, SystemSettings, Theme } from '~/lib/settings'
import { Monitor, Moon, Sun } from 'lucide-react'

const THEME_OPTIONS = [
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon }
] as const

interface SettingsTabProps {
  appearance: AppearanceSettings
  system: SystemSettings
  config: {
    features?: {
      enableChat?: boolean
      maxTokens?: number
    }
  }
  configSource: string
  onThemeChange: (theme: Theme) => void
  onUpdateSystem: (updates: Partial<SystemSettings>) => void
  onResetSettings: () => void
}

export function SettingsTab({
  appearance,
  system,
  config,
  configSource,
  onThemeChange,
  onUpdateSystem,
  onResetSettings
}: SettingsTabProps) {
  const [syncIntervalDraft, setSyncIntervalDraft] = useState(() =>
    String(system.syncInterval)
  )

  useEffect(() => {
    setSyncIntervalDraft(String(system.syncInterval))
  }, [system.syncInterval])

  const handleSyncIntervalChange = (value: string) => {
    setSyncIntervalDraft(value)
    const parsed = Number.parseInt(value, 10)
    if (!Number.isNaN(parsed) && parsed > 0) {
      onUpdateSystem({ syncInterval: parsed })
    }
  }

  const handleSyncIntervalBlur = () => {
    const parsed = Number.parseInt(syncIntervalDraft, 10)
    if (Number.isNaN(parsed) || parsed <= 0) {
      setSyncIntervalDraft(String(system.syncInterval))
    }
  }

  return (
    <ScrollArea className="h-full">
      <div className="space-y-6 p-4">
        {/* Appearance Settings */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Appearance</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Customize the look and feel
            </p>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">Theme</Label>
            <div className="grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map((option) => {
                const Icon = option.icon
                const isActive = appearance.theme === option.value
                return (
                  <Button
                    key={option.value}
                    variant={isActive ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onThemeChange(option.value)}
                    className="flex flex-col gap-1 h-auto py-3"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-xs">{option.label}</span>
                  </Button>
                )
              })}
            </div>
          </div>
        </div>

        <Separator />

        {/* System Settings */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">System Settings</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Core extension functionality
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="notifications-switch" className="text-sm font-medium">
                Notifications
              </Label>
              <p className="text-xs text-muted-foreground">
                Enable push notifications
              </p>
            </div>
            <Switch
              id="notifications-switch"
              checked={system.notifications}
              onCheckedChange={(checked) =>
                onUpdateSystem({ notifications: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="sync-interval-input" className="text-sm font-medium">
                Sync Interval (minutes)
              </Label>
              <p className="text-xs text-muted-foreground">
                Data synchronization frequency
              </p>
            </div>
            <Input
              id="sync-interval-input"
              type="number"
              value={syncIntervalDraft}
              onChange={(e) => handleSyncIntervalChange(e.target.value)}
              onBlur={handleSyncIntervalBlur}
              className="w-20 h-8 text-xs"
              min="1"
            />
          </div>
        </div>

        <Separator />

        {/* Runtime Configuration - Read Only */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Runtime Configuration</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Values from {configSource} (read-only)
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Config Chat Status</Label>
              <p className="text-xs text-muted-foreground">
                Chat setting from runtime config
              </p>
            </div>
            <Badge
              variant={config.features?.enableChat ? 'default' : 'secondary'}
              className="text-xs"
            >
              {config.features?.enableChat ? 'Enabled' : 'Disabled'}
            </Badge>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Config Max Tokens</Label>
              <p className="text-xs text-muted-foreground">
                Token limit from runtime config
              </p>
            </div>
            <Badge variant="outline" className="text-xs">
              {config.features?.maxTokens}
            </Badge>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <p className="text-xs text-muted-foreground text-center">
            Settings are saved automatically.
          </p>
          <Button variant="outline" className="w-full" onClick={onResetSettings}>
            Reset to Defaults
          </Button>
        </div>
      </div>
    </ScrollArea>
  )
}
