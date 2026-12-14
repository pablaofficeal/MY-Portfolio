import { useEffect, useState } from "react"
import type { RegionConfig } from "../configs/site/regions.configs"

export function useActiveRegion(regions: RegionConfig[]): RegionConfig {
    const [active, setActive] = useState(regions[0])

    useEffect(() => {
        if (regions.length < 2 || typeof IntersectionObserver === "undefined") return

        const observer = new IntersectionObserver((entries) => {
            const hit = entries.find((entry) => entry.isIntersecting)
            const region = regions.find((item) => item.id === hit?.target.id)
            if (region) setActive(region)
        }, { rootMargin: "-40% 0px -55% 0px" })

        regions.forEach((region) => {
            const node = document.getElementById(region.id)
            if (node) observer.observe(node)
        })

        return () => observer.disconnect()
    }, [regions])

    return active
}
