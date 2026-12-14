import type { FigureConfig } from "../../libs/configs/site/figures.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import { useLightbox } from "../../libs/hooks/useLightbox"
import FigureCaption from "./figure.caption"
import LightboxButton from "./lightbox.button"

type LightboxProps = {
    figures: FigureConfig[]
    index: number
    onClose: () => void
    onPrev: () => void
    onNext: () => void
}

function Lightbox({ figures, index, onClose, onPrev, onNext }: LightboxProps) {
    const figure = figures[index]
    useLightbox({ onClose, onPrev, onNext })

    return (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={figure.caption} onClick={onClose}>
            <div className="lightbox-frame" key={index} onClick={(event) => event.stopPropagation()}>
                <img className="lightbox-image" src={figure.src} alt={figure.caption} width={figure.width} height={figure.height} />
                <div className="lightbox-bar">
                    <FigureCaption index={index} caption={figure.caption} />
                    <div className="lightbox-controls">
                        <LightboxButton text={TextConfig.LIGHTBOX_PREV} onClick={onPrev} />
                        <LightboxButton text={TextConfig.LIGHTBOX_NEXT} onClick={onNext} />
                        <LightboxButton text={TextConfig.LIGHTBOX_CLOSE} onClick={onClose} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Lightbox
