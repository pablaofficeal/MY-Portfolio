import { lazy } from "react"
import { Route, Routes } from "react-router-dom"
import RegionsConfig from "./libs/configs/site/regions.configs"
import Home from "./pages/app"

const NotFound = lazy(() => import("./pages/notFound"))
const ProjectPage = lazy(() => import("./pages/project"))

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path={RegionsConfig.SYMTAB.href} element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AppRoutes
