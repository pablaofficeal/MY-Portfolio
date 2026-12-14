import { useEffect } from "react"

type LightboxKeys = {
    onClose: () => void
    onPrev: () => void
    onNext: () => void
}

export function useLightbox({ onClose, onPrev, onNext }: LightboxKeys) {
    useEffect(() => {
        const previous = document.body.style.overflow
        document.body.style.overflow = "hidden"

        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose()
            if (event.key === "ArrowLeft") onPrev()
            if (event.key === "ArrowRight") onNext()
        }

        window.addEventListener("keydown", onKey)
        return () => {
            window.removeEventListener("keydown", onKey)
            document.body.style.overflow = previous
        }
    }, [onClose, onPrev, onNext])
}
