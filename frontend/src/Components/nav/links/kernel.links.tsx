import RegionsConfig from "../../../libs/configs/site/regions.configs"
import NavLink from "../nav.link"

function KernelLinks() {
    return <NavLink region={RegionsConfig.KERNEL} />
}

export default KernelLinks
