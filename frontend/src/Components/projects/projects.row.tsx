import type { CSSProperties } from "react"
import type { ProjectConfig } from "../../libs/configs/site/projects.configs"
import ExternalLink from "../link/external.link"

type ProjectsRowProps = {
    project: ProjectConfig
    index: number
}

function ProjectsRow({ project, index }: ProjectsRowProps) {
    return (
        <tr className="projects-row" style={{ "--row": index } as CSSProperties}>
            <td className="dim">{project.addr}</td>
            <td className="projects-name">{project.name}</td>
            <td>{project.type}</td>
            <td>{project.lang}</td>
            <td>
                <ExternalLink link={project.link} />
            </td>
        </tr>
    )
}

export default ProjectsRow
