import type { CSSProperties } from "react"
import type { FigureConfig } from "../../libs/configs/site/figures.configs"
import FigureImage from "./figure.image"
import FigureCaption from "./figure.caption"

type FigureProps = {
    figure: FigureConfig
    index: number
    onOpen: (index: number) => void
}

function Figure({ figure, index, onOpen }: FigureProps) {
    return (
        <figure className="figure" style={{ "--row": index } as CSSProperties}>
            <button type="button" className="figure-button" aria-label={figure.caption} onClick={() => onOpen(index)}>
                <FigureImage figure={figure} />
            </button>
            <FigureCaption index={index} caption={figure.caption} />
        </figure>
    )
}

export default Figure
