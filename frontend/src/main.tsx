import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import { PlansProvider } from "./context/plans-context"
import "./index.css"

const rootElement = document.getElementById("root")

if (!rootElement) {
  throw new Error("Root element not found")
}

createRoot(rootElement).render(
  <StrictMode>
    <PlansProvider>
      <App />
    </PlansProvider>
  </StrictMode>,
)
