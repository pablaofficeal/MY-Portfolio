import TextConfig from "../../libs/configs/site/text.configs"

type FigureCaptionProps = {
    index: number
    caption: string
}

function FigureCaption({ index, caption }: FigureCaptionProps) {
    return (
        <figcaption className="figure-caption">
            <span className="signal">{TextConfig.FIG_LABEL}{index}</span>
            <span>{caption}</span>
        </figcaption>
    )
}

export default FigureCaption
