import type { FigureConfig } from "../../libs/configs/site/figures.configs"

type FigureImageProps = {
    figure: FigureConfig
}

function FigureImage({ figure }: FigureImageProps) {
    return (
        <img
            className="figure-image"
            src={figure.src}
            alt={figure.caption}
            width={figure.width}
            height={figure.height}
            loading="lazy"
            decoding="async"
        />
    )
}

export default FigureImage
