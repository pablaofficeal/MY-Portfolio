import type { RegionConfig } from "../../libs/configs/site/regions.configs"

type NavLinkProps = {
    region: RegionConfig
}

function NavLink({ region }: NavLinkProps) {
    return (
        <a className="nav-link" href={region.href}>
            <span className="nav-addr">{region.nav}</span>
            <span className="nav-label">{region.label}</span>
        </a>
    )
}

export default NavLink
