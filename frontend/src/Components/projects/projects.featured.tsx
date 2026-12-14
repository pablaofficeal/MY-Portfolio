import ProjectsConfig from "../../libs/configs/site/projects.configs"
import TextTitle from "../text/text.title"
import TextLine from "../text/text.line"
import ProjectMain from "../project/project.main"
import FigurePreview from "../figure/figure.preview"

function ProjectsFeatured() {
    const project = ProjectsConfig.find((item) => item.main)
    if (!project) return null

    return (
        <div className="projects-featured">
            <div className="projects-featured-text">
                <ProjectMain />
                <TextTitle name={project.name} link={project.link} slug={project.slug} />
                <TextLine text={project.lines[0]} />
            </div>
            <FigurePreview project={project} />
        </div>
    )
}

export default ProjectsFeatured