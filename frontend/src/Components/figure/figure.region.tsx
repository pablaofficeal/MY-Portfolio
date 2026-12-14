import type { FigureConfig } from "../../libs/configs/site/figures.configs"
import type { RegionConfig } from "../../libs/configs/site/regions.configs"
import { useReveal } from "../../libs/hooks/useReveal"
import RegionHeader from "../region/region.header"
import FigureGallery from "./figure.gallery"

type FigureRegionProps = {
    region: RegionConfig
    figures: FigureConfig[]
}

function FigureRegion({ region, figures }: FigureRegionProps) {
    const { ref, visible } = useReveal<HTMLElement>()

    return (
        <section className={visible ? "region region--visible" : "region"} id={region.id} ref={ref}>
            <RegionHeader region={region} />
            <FigureGallery figures={figures} />
        </section>
    )
}

export default FigureRegion
