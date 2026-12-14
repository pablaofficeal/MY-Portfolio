import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import Region from "../region/region"
import TextLine from "../text/text.line"
import StackRow from "../stack/stack.row"

function StackSection() {
    const rows = [
        { label: TextConfig.STACK_LANG_LABEL, value: TextConfig.STACK_LANG },
        { label: TextConfig.STACK_BUILD_LABEL, value: TextConfig.STACK_BUILD },
        { label: TextConfig.STACK_DB_LABEL, value: TextConfig.STACK_DB },
        { label: TextConfig.STACK_SERVICES_LABEL, value: TextConfig.STACK_SERVICES },
        { label: TextConfig.STACK_INFRA_LABEL, value: TextConfig.STACK_INFRA },
    ]
    const dumpText = [TextConfig.STACK_COMMENT, ...rows.map((row) => `${row.label} ${row.value}`)].join("\n")

    return (
        <Region region={RegionsConfig.STACK} dumpText={dumpText}>
            <TextLine text={TextConfig.STACK_COMMENT} />
            {rows.map((row) => (
                <StackRow key={row.label} label={row.label} value={row.value} />
            ))}
        </Region>
    )
}

export default StackSection
