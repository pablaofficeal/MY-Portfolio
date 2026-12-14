const RoutesConfig = {
    HOME: "/",
    PROJECTS: "/get/all/projects",
    PROJECT: "/get/project/:name",
    PROJECT_BASE: "/get/project/",
}

export function projectHref(slug: string): string {
    return `${RoutesConfig.PROJECT_BASE}${slug}`
}

export default RoutesConfig
