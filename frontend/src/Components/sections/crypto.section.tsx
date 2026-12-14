import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import LinksConfig from "../../libs/configs/site/links.configs"
import Region from "../region/region"
import TextLine from "../text/text.line"
import TextTitle from "../text/text.title"

function CryptoSection() {
    const lines = [TextConfig.CRYPTO_LINE_1, TextConfig.CRYPTO_LINE_2, TextConfig.CRYPTO_LINE_3]
    const dumpText = [TextConfig.CRYPTO_COMMENT, TextConfig.CRYPTO_NAME, LinksConfig.CRYPT.href, ...lines].join("\n")

    return (
        <Region region={RegionsConfig.CRYPTO} dumpText={dumpText}>
            <TextLine text={TextConfig.CRYPTO_COMMENT} />
            <TextTitle name={TextConfig.CRYPTO_NAME} link={LinksConfig.CRYPT} slug="libpurecrypt" />
            {lines.map((line) => (
                <TextLine key={line} text={line} />
            ))}
        </Region>
    )
}

export default CryptoSection
