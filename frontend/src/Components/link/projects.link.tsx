import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"

function ProjectsLink() {
    return (
        <p className="projects-link">
            <a className="link link--internal" href={RegionsConfig.SYMTAB.href}>
                {TextConfig.PROJECTS_LINK}
            </a>
        </p>
    )
}

export default ProjectsLink
