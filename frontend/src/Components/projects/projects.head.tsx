import TextConfig from "../../libs/configs/site/text.configs"

function ProjectsHead() {
    const columns = [TextConfig.COL_ADDR, TextConfig.COL_NAME, TextConfig.COL_TYPE, TextConfig.COL_LANG, TextConfig.COL_LINK]

    return (
        <thead>
            <tr>
                {columns.map((column) => (
                    <th key={column} scope="col">{column}</th>
                ))}
            </tr>
        </thead>
    )
}

export default ProjectsHead
