import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import AppRoutes from "./Router"
import Nav from "./Components/nav/nav"
import "./assets/css/main.css"

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <Nav />
            <AppRoutes />
        </BrowserRouter>
    </StrictMode>,
)
