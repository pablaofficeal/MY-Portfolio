import type { LinkConfig } from "../../libs/configs/site/links.configs"
import ExternalLink from "../link/external.link"
import ProjectLink from "../link/project.link"

type TextTitleProps = {
    name: string
    link: LinkConfig
    slug?: string
}

function TextTitle({ name, link, slug }: TextTitleProps) {
    return (
        <p className="text-title">
            {slug ? <ProjectLink slug={slug} name={name} /> : <span className="text-title-name">{name}</span>}
            <ExternalLink link={link} />
        </p>
    )
}

export default TextTitle
