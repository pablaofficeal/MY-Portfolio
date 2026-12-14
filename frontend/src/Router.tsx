import { lazy } from "react"
import { Route, Routes } from "react-router-dom"
import RoutesConfig from "./libs/configs/site/routes.configs"
import Home from "./pages/app"

const NotFound = lazy(() => import("./pages/notFound"))
const ProjectPage = lazy(() => import("./pages/project"))
const ProjectInfo = lazy(() => import("./pages/projectInfo"))

function AppRoutes() {
    return (
        <Routes>
            <Route path={RoutesConfig.HOME} element={<Home />} />
            <Route path={RoutesConfig.PROJECTS} element={<ProjectPage />} />
            <Route path={RoutesConfig.PROJECT} element={<ProjectInfo />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AppRoutes