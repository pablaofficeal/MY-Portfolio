import "../assets/css/projectInfo.css"
import { useMemo } from "react"
import { useParams } from "react-router-dom"
import { findProject } from "../libs/configs/site/projects.configs"
import { makeFiguresRegion, makeProjectRegion } from "../libs/configs/site/project.regions"
import TextConfig from "../libs/configs/site/text.configs"
import Prompt from "../Components/prompt/prompt"
import Region from "../Components/region/region"
import TextLine from "../Components/text/text.line"
import TextTitle from "../Components/text/text.title"
import ProjectMeta from "../Components/project/project.meta"
import ProjectMain from "../Components/project/project.main"
import FigureRegion from "../Components/figure/figure.region"
import BackLink from "../Components/link/back.link"
import StatusBar from "../Components/status/status.bar"
import NotFound from "./notFound"

function ProjectInfo() {
    const { name } = useParams()
    const project = findProject(name)
    const regions = useMemo(() => (project ? [makeProjectRegion(project), makeFiguresRegion(project)] : []), [project])

    if (!project) return <NotFound />

    const [region, figuresRegion] = regions
    const dumpText = [project.name, project.link.href, ...project.lines].join("\n")

    return (
        <main className="page">
            <Prompt text={`${TextConfig.PROJECT_PROMPT} ${project.slug}`} />
            <Region region={region} dumpText={dumpText}>
                <TextTitle name={project.name} link={project.link} />
                {project.main && <ProjectMain />}
                <ProjectMeta project={project} />
                {project.lines.map((line) => (
                    <TextLine key={line} text={line} />
                ))}
            </Region>
            {project.figures.length > 0 && <FigureRegion region={figuresRegion} figures={project.figures} />}
            <BackLink />
            <StatusBar regions={project.figures.length > 0 ? regions : [region]} />
        </main>
    )
}

export default ProjectInfo