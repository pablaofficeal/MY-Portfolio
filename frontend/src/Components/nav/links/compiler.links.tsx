import RegionsConfig from "../../../libs/configs/site/regions.configs"
import NavLink from "../nav.link"

function CompilerLinks() {
    return <NavLink region={RegionsConfig.COMPILER} />
}

export default CompilerLinks
