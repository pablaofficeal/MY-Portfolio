import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"

function HomeLink() {
    return (
        <a className="link link--internal" href={RegionsConfig.FAULT.href}>
            {TextConfig.FAULT_RETURN}
        </a>
    )
}

export default HomeLink
