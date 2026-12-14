import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import LinksConfig from "../../libs/configs/site/links.configs"
import Region from "../region/region"
import TextLine from "../text/text.line"
import ContactRow from "../contact/contact.row"

function ContactSection() {
    const dumpText = [
        TextConfig.CONTACT_COMMENT,
        `${TextConfig.CONTACT_GITHUB} ${LinksConfig.GITHUB.href}`,
        `${TextConfig.CONTACT_ORG} ${LinksConfig.ORG.href}`,
    ].join("\n")

    return (
        <Region region={RegionsConfig.CONTACT} dumpText={dumpText}>
            <TextLine text={TextConfig.CONTACT_COMMENT} />
            <ContactRow label={TextConfig.CONTACT_GITHUB} link={LinksConfig.GITHUB} />
            <ContactRow label={TextConfig.CONTACT_ORG} link={LinksConfig.ORG} />
        </Region>
    )
}

export default ContactSection
