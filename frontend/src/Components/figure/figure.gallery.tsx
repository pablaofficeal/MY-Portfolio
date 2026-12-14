import { useState } from "react"
import type { FigureConfig } from "../../libs/configs/site/figures.configs"
import Figure from "./figure"
import Lightbox from "./lightbox"

type FigureGalleryProps = {
    figures: FigureConfig[]
}

function FigureGallery({ figures }: FigureGalleryProps) {
    const [open, setOpen] = useState<number | null>(null)
    const count = figures.length

    return (
        <div className="figure-gallery">
            {figures.map((figure, index) => (
                <Figure key={figure.src} figure={figure} index={index} onOpen={setOpen} />
            ))}
            {open !== null && (
                <Lightbox
                    figures={figures}
                    index={open}
                    onClose={() => setOpen(null)}
                    onPrev={() => setOpen((open + count - 1) % count)}
                    onNext={() => setOpen((open + 1) % count)}
                />
            )}
        </div>
    )
}

export default FigureGallery
