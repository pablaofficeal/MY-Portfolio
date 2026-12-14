import { useEffect, useState } from "react"
import { prefersReducedMotion } from "../motion/reduced"

const HEX_CHARS = "0123456789abcdef"

export function scrambleText(text: string, revealed: number): string {
    return Array.from(text)
        .map((char, index) => {
            if (index < revealed || char === " ") return char
            return HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)]
        })
        .join("")
}

export function useScramble(text: string, delay = 0, step = 55): string {
    const [revealed, setRevealed] = useState(() => (prefersReducedMotion() ? text.length : 0))
    const [frame, setFrame] = useState(() => scrambleText(text, revealed))

    useEffect(() => {
        if (prefersReducedMotion()) return

        let tick = 0
        let timer = 0
        const start = window.setTimeout(() => {
            timer = window.setInterval(() => {
                tick += 1
                const next = Math.min(text.length, Math.floor(tick / 2))
                setRevealed(next)
                setFrame(scrambleText(text, next))
                if (next >= text.length) window.clearInterval(timer)
            }, step)
        }, delay)

        return () => {
            window.clearTimeout(start)
            window.clearInterval(timer)
        }
    }, [text, delay, step])

    return revealed >= text.length ? text : frame
}
