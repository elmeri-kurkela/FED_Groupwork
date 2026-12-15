import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App.tsx"
import { Provider } from "./components/ui/provider.tsx"
import ErrorBoundary from "./components/ui/ErrorBoundary"
import { AppProvider } from "./context/AppProvider"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider>
        <ErrorBoundary>
          <AppProvider>
            <App />
          </AppProvider>
        </ErrorBoundary>
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
