import { ThemeProvider } from "@/components/theme-provider"
import { PlansPage } from "@/pages/plans-page"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background text-foreground">
        <PlansPage />
      </div>
    </ThemeProvider>
  )
}

export default App
