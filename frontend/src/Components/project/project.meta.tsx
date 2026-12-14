import type { ProjectConfig } from "../../libs/configs/site/projects.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import StackRow from "../stack/stack.row"

type ProjectMetaProps = {
    project: ProjectConfig
}

function ProjectMeta({ project }: ProjectMetaProps) {
    return (
        <div className="project-meta">
            <StackRow label={TextConfig.COL_ADDR} value={project.addr} />
            <StackRow label={TextConfig.COL_TYPE} value={project.type} />
            <StackRow label={TextConfig.COL_LANG} value={project.lang} />
        </div>
    )
}

export default ProjectMeta
