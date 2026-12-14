import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import Region from "../region/region"
import TextLine from "../text/text.line"

function WorkSection() {
    const lines = [TextConfig.WORK_LINE_1, TextConfig.WORK_LINE_2, TextConfig.WORK_LINE_3]
    const dumpText = [TextConfig.WORK_COMMENT, ...lines].join("\n")

    return (
        <Region region={RegionsConfig.WORK} dumpText={dumpText}>
            <TextLine text={TextConfig.WORK_COMMENT} />
            {lines.map((line) => (
                <TextLine key={line} text={line} />
            ))}
        </Region>
    )
}

export default WorkSection
