import type { ProjectConfig } from "./projects.configs"
import type { RegionConfig } from "./regions.configs"
import { projectHref } from "./routes.configs"
import { toHex } from "../../hex/dump"

export function makeProjectRegion(project: ProjectConfig): RegionConfig {
    const base = parseInt(project.addr, 16)
    return {
        id: "project",
        label: `.${project.slug}`,
        nav: "",
        address: project.addr,
        base,
        range: `${project.addr}-0x${toHex(base + 0x3f, 8)}`,
        perms: "r-x",
        href: projectHref(project.slug),
    }
}

export function makeFiguresRegion(project: ProjectConfig): RegionConfig {
    const base = parseInt(project.addr, 16) + 0x10000
    return {
        id: "figures",
        label: ".figures",
        nav: "",
        address: `0x${toHex(base, 8)}`,
        base,
        range: `0x${toHex(base, 8)}-0x${toHex(base + 0xfff, 8)}`,
        perms: "r--",
        href: `${projectHref(project.slug)}#figures`,
    }
}
