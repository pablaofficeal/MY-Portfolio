import type { CSSProperties } from "react"
import type { ProjectConfig } from "../../libs/configs/site/projects.configs"
import ExternalLink from "../link/external.link"
import ProjectLink from "../link/project.link"
import ProjectMain from "../project/project.main"

type ProjectsRowProps = {
    project: ProjectConfig
    index: number
}

function ProjectsRow({ project, index }: ProjectsRowProps) {
    return (
        <tr className={project.main ? "projects-row projects-row--main" : "projects-row"} style={{ "--row": index } as CSSProperties}>
            <td className="dim">{project.addr}</td>
            <td className="projects-name">
                <ProjectLink slug={project.slug} name={project.name} />
                {project.main && <ProjectMain />}
            </td>
            <td>{project.type}</td>
            <td>{project.lang}</td>
            <td>
                <ExternalLink link={project.link} />
            </td>
        </tr>
    )
}

export default ProjectsRow
