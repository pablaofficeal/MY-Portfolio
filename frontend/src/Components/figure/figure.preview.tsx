import type { ProjectConfig } from "../../libs/configs/site/projects.configs"
import { projectHref } from "../../libs/configs/site/routes.configs"
import FigureImage from "./figure.image"
import FigureCaption from "./figure.caption"

type FigurePreviewProps = {
    project: ProjectConfig
}

function FigurePreview({ project }: FigurePreviewProps) {
    const figure = project.figures[0]
    if (!figure) return null

    return (
        <figure className="figure figure--preview">
            <a className="figure-button" href={projectHref(project.slug)} aria-label={project.name}>
                <FigureImage figure={figure} />
            </a>
            <FigureCaption index={0} caption={figure.caption} />
        </figure>
    )
}

export default FigurePreview
