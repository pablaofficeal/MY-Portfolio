import ProjectsConfig from "../../libs/configs/site/projects.configs"
import TextConfig from "../../libs/configs/site/text.configs"

function ProjectsSummary() {
    return (
        <p className="projects-summary">
            <span>{ProjectsConfig.length} {TextConfig.PROJECTS_SYMBOLS}</span>
            <span>{TextConfig.PROJECTS_LANGS}</span>
        </p>
    )
}

export default ProjectsSummary
