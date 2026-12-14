import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import Region from "../region/region"
import TextLine from "../text/text.line"
import ProjectsLink from "../link/projects.link"

function AboutSection() {
    const lines = [TextConfig.ABOUT_LINE_1, TextConfig.ABOUT_LINE_2, TextConfig.ABOUT_LINE_3, TextConfig.ABOUT_LINE_4]

    return (
        <Region region={RegionsConfig.ABOUT} dumpText={lines.join("\n")}>
            {lines.map((line) => (
                <TextLine key={line} text={line} />
            ))}
            <ProjectsLink />
        </Region>
    )
}

export default AboutSection
