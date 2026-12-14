import type { RegionConfig } from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"

type RegionHeaderProps = {
    region: RegionConfig
}

function RegionHeader({ region }: RegionHeaderProps) {
    return (
        <h2 className="region-header">
            <span className="region-title">{TextConfig.REGION} {region.label.toUpperCase()}</span>
            <span className="region-range">{region.range}</span>
            <span className="region-perms">{region.perms}</span>
        </h2>
    )
}

export default RegionHeader
