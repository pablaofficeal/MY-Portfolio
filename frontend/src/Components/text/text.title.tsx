import type { LinkConfig } from "../../libs/configs/site/links.configs"
import ExternalLink from "../link/external.link"

type TextTitleProps = {
    name: string
    link: LinkConfig
}

function TextTitle({ name, link }: TextTitleProps) {
    return (
        <p className="text-title">
            <span className="text-title-name">{name}</span>
            <ExternalLink link={link} />
        </p>
    )
}

export default TextTitle
