import "../assets/css/projects.css"
import RegionsConfig from "../libs/configs/site/regions.configs"
import TextConfig from "../libs/configs/site/text.configs"
import Prompt from "../Components/prompt/prompt"
import Step from "../Components/motion/step"
import RegionHeader from "../Components/region/region.header"
import ProjectsFeatured from "../Components/projects/projects.featured"
import ProjectsTable from "../Components/projects/projects.table"
import ProjectsSummary from "../Components/projects/projects.summary"
import StatusBar from "../Components/status/status.bar"

const PROJECT_REGIONS = [RegionsConfig.SYMTAB]

function ProjectPage() {
    return (
        <main className="page">
            <Prompt text={TextConfig.PROJECTS_PROMPT} />
            <section className="region region--visible" id={RegionsConfig.SYMTAB.id}>
                <Step index={1}>
                    <RegionHeader region={RegionsConfig.SYMTAB} />
                </Step>
                <Step index={2}>
                    <ProjectsFeatured />
                </Step>
                <ProjectsTable />
                <Step index={8}>
                    <ProjectsSummary />
                </Step>
            </section>
            <StatusBar regions={PROJECT_REGIONS} />
        </main>
    )
}

export default ProjectPage