import ProjectsConfig from "../../libs/configs/site/projects.configs"
import ProjectsHead from "./projects.head"
import ProjectsRow from "./projects.row"

function ProjectsTable() {
    return (
        <div className="projects-scroll">
            <table className="projects-table">
                <ProjectsHead />
                <tbody>
                    {ProjectsConfig.map((project) => (
                        <ProjectsRow key={project.addr} project={project} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ProjectsTable
