import { useEffect, useState } from "react"
import { prefersReducedMotion } from "../motion/reduced"

export function useTyping(text: string, delay = 0, speed = 38): string {
    const [length, setLength] = useState(() => (prefersReducedMotion() ? text.length : 0))

    useEffect(() => {
        if (prefersReducedMotion()) return

        let timer = 0
        const start = window.setTimeout(() => {
            timer = window.setInterval(() => {
                setLength((current) => {
                    if (current >= text.length) {
                        window.clearInterval(timer)
                        return current
                    }
                    return current + 1
                })
            }, speed)
        }, delay)

        return () => {
            window.clearTimeout(start)
            window.clearInterval(timer)
        }
    }, [text, delay, speed])

    return text.slice(0, length)
}
