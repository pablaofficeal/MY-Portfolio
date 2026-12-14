import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import LinksConfig from "../../libs/configs/site/links.configs"
import Region from "../region/region"
import TextLine from "../text/text.line"
import TextTitle from "../text/text.title"
import FigurePreview from "../figure/figure.preview"
import { findProject } from "../../libs/configs/site/projects.configs"

function KernelSection() {
    const project = findProject("purec-os")
    const lines = [TextConfig.KERNEL_LINE_1, TextConfig.KERNEL_LINE_2, TextConfig.KERNEL_LINE_3, TextConfig.KERNEL_LINE_4, TextConfig.KERNEL_LINE_5]
    const dumpText = [TextConfig.KERNEL_COMMENT, TextConfig.KERNEL_NAME, LinksConfig.PURECOS.href, ...lines].join("\n")

    return (
        <Region region={RegionsConfig.KERNEL} dumpText={dumpText}>
            <TextLine text={TextConfig.KERNEL_COMMENT} />
            <TextTitle name={TextConfig.KERNEL_NAME} link={LinksConfig.PURECOS} slug="purec-os" />
            {lines.map((line) => (
                <TextLine key={line} text={line} />
            ))}
            {project && <FigurePreview project={project} />}
        </Region>
    )
}

export default KernelSection
