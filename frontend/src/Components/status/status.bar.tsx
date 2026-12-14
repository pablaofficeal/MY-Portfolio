import type { RegionConfig } from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import { useActiveRegion } from "../../libs/hooks/useActiveRegion"
import LangCurrent from "../lang/lang.current"

type StatusBarProps = {
    regions: RegionConfig[]
}

function StatusBar({ regions }: StatusBarProps) {
    const region = useActiveRegion(regions)

    return (
        <footer className="status-bar">
            <div className="status-group status-group--live" key={region.id}>
                <span className="signal">{region.address}</span>
                <span>{region.label}</span>
                <span className="dim">{region.perms}</span>
            </div>
            <div className="status-group status-group--right">
                <span className="dim">{TextConfig.STATUS_MODE}</span>
                <span>
                    <span className="dim">{TextConfig.STATUS_LANG}</span> <LangCurrent />
                </span>
            </div>
        </footer>
    )
}

export default StatusBar
