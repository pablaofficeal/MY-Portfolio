import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import LinksConfig from "../../libs/configs/site/links.configs"
import Region from "../region/region"
import TextLine from "../text/text.line"
import TextTitle from "../text/text.title"

function CompilerSection() {
    const lines = [TextConfig.COMPILER_LINE_1, TextConfig.COMPILER_LINE_2, TextConfig.COMPILER_LINE_3, TextConfig.COMPILER_LINE_4]
    const dumpText = [TextConfig.COMPILER_COMMENT, TextConfig.COMPILER_NAME, LinksConfig.PGT.href, ...lines].join("\n")

    return (
        <Region region={RegionsConfig.COMPILER} dumpText={dumpText}>
            <TextLine text={TextConfig.COMPILER_COMMENT} />
            <TextTitle name={TextConfig.COMPILER_NAME} link={LinksConfig.PGT} slug="pgt" />
            {lines.map((line) => (
                <TextLine key={line} text={line} />
            ))}
        </Region>
    )
}

export default CompilerSection
