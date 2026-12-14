import type { LinkConfig } from "../../libs/configs/site/links.configs"
import ExternalLink from "../link/external.link"

type ContactRowProps = {
    label: string
    link: LinkConfig
}

function ContactRow({ label, link }: ContactRowProps) {
    return (
        <p className="contact-row">
            <span className="contact-label">{label}</span>
            <ExternalLink link={link} />
        </p>
    )
}

export default ContactRow
