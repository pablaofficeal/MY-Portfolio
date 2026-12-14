import "../assets/css/projects.css"
import RegionsConfig from "../libs/configs/site/regions.configs"
import TextConfig from "../libs/configs/site/text.configs"
import Prompt from "../Components/prompt/prompt"
import RegionHeader from "../Components/region/region.header"
import ProjectsTable from "../Components/projects/projects.table"
import ProjectsSummary from "../Components/projects/projects.summary"
import StatusBar from "../Components/status/status.bar"

function ProjectPage() {
    return (
        <main className="page">
            <Prompt text={TextConfig.PROJECTS_PROMPT} />
            <section className="region" id={RegionsConfig.SYMTAB.id}>
                <RegionHeader region={RegionsConfig.SYMTAB} />
                <ProjectsTable />
                <ProjectsSummary />
            </section>
            <StatusBar region={RegionsConfig.SYMTAB} />
        </main>
    )
}

export default ProjectPage