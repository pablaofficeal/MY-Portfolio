import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"

function BackLink() {
    return (
        <p className="back-link">
            <a className="link link--back" href={RegionsConfig.SYMTAB.href}>
                {TextConfig.PROJECT_BACK}
            </a>
        </p>
    )
}

export default BackLink
