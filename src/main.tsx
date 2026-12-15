import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import Portal from "./Portal"
import DemoProvider from "./DemoContext"
import "./index.css"
import "./responsive.css"
import "./prototype.css"
import "./ptik-theme.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DemoProvider>
      <Portal Admin={App} />
    </DemoProvider>
  </React.StrictMode>,
)
