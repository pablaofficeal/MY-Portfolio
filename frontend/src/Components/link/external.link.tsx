import type { LinkConfig } from "../../libs/configs/site/links.configs"

type ExternalLinkProps = {
    link: LinkConfig
}

function ExternalLink({ link }: ExternalLinkProps) {
    return (
        <a className="link link--external" href={link.href} target="_blank" rel="noreferrer">
            {link.label}
        </a>
    )
}

export default ExternalLink
