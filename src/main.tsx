import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import Portal from "./Portal"
import "./index.css"
import "./responsive.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Portal Admin={App} />
  </React.StrictMode>,
)
