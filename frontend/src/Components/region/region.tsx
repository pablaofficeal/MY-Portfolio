import type { ReactNode } from "react"
import type { RegionConfig } from "../../libs/configs/site/regions.configs"
import RegionHeader from "./region.header"
import Dump from "../dump/dump"

type RegionProps = {
    region: RegionConfig
    dumpText: string
    children?: ReactNode
}

function Region({ region, dumpText, children }: RegionProps) {
    return (
        <section className="region" id={region.id}>
            <RegionHeader region={region} />
            <div className={children ? "region-body" : "region-body region-body--dump"}>
                <Dump text={dumpText} base={region.base} />
                {children && <div className="region-content">{children}</div>}
            </div>
        </section>
    )
}

export default Region
