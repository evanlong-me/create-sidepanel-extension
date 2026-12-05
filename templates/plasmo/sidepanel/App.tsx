import { SidepanelHeader } from '~/components/sidepanel/header'
import { HomeTab } from '~/components/sidepanel/home-tab'
import { ProfileTab } from '~/components/sidepanel/profile-tab'
import { SettingsTab } from '~/components/sidepanel/settings-tab'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'
import { useSettings } from '~/hooks/use-settings'
import { useTheme } from '~/hooks/use-theme'
import { appConfig } from '~/lib/config'
import type { TabId } from '~/lib/settings'
import { House, Settings, User } from 'lucide-react'

const TAB_TRIGGER_CLASS =
  'data-[state=active]:after:bg-primary relative rounded-none py-2 px-4 flex items-center gap-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none flex-1'

function App() {
  const config = appConfig
  const {
    appearance,
    system,
    ui,
    loading,
    updateAppearance,
    updateSystem,
    updateUI,
    resetSettings
  } = useSettings()
  const { resolvedTheme, setTheme } = useTheme({
    theme: appearance.theme,
    onThemeChange: (theme) => updateAppearance({ theme })
  })

  const handleToggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  if (loading) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <SidepanelHeader
        subtitle="Plasmo + Tailwind CSS 4 + shadcn/ui"
        resolvedTheme={resolvedTheme}
        onToggleTheme={handleToggleTheme}
      />

      <div className="flex-1 overflow-hidden">
        <Tabs
          value={ui.activeTab}
          onValueChange={(value) => updateUI({ activeTab: value as TabId })}
          className="h-full flex flex-col gap-0"
        >
          <TabsList className="h-auto rounded-none border-b bg-transparent p-0 w-full">
            <TabsTrigger value="home" className={TAB_TRIGGER_CLASS}>
              <House className="h-4 w-4" />
              Home
            </TabsTrigger>
            <TabsTrigger value="profile" className={TAB_TRIGGER_CLASS}>
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="settings" className={TAB_TRIGGER_CLASS}>
              <Settings className="h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="flex-1 overflow-hidden">
            <HomeTab frameworkName="Plasmo" />
          </TabsContent>

          <TabsContent value="profile" className="flex-1 overflow-hidden">
            <ProfileTab />
          </TabsContent>

          <TabsContent value="settings" className="flex-1 overflow-hidden">
            <SettingsTab
              appearance={appearance}
              system={system}
              config={config}
              configSource="lib/config.ts"
              onThemeChange={setTheme}
              onUpdateSystem={updateSystem}
              onResetSettings={resetSettings}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App
