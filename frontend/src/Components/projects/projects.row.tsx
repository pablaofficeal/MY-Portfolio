import type { ProjectConfig } from "../../libs/configs/site/projects.configs"
import ExternalLink from "../link/external.link"

type ProjectsRowProps = {
    project: ProjectConfig
}

function ProjectsRow({ project }: ProjectsRowProps) {
    return (
        <tr>
            <td className="dim">{project.addr}</td>
            <td>{project.name}</td>
            <td>{project.type}</td>
            <td>{project.lang}</td>
            <td>
                <ExternalLink link={project.link} />
            </td>
        </tr>
    )
}

export default ProjectsRow
