import RoutesConfig from "./routes.configs"

export type RegionConfig = {
    id: string
    label: string
    nav: string
    address: string
    base: number
    range: string
    perms: string
    href: string
}

const RegionsConfig = {
    HEADER: { id: "header", label: ".header", nav: "", address: "0x00000000", base: 0x0, range: "0x00000000-0x0000000f", perms: "r--", href: "/#header" },
    ABOUT: { id: "about", label: ".about", nav: "0x0000", address: "0x00000010", base: 0x10, range: "0x00000010-0x00000fff", perms: "r--", href: "/#about" },
    KERNEL: { id: "kernel", label: ".kernel", nav: "0x1000", address: "0x00001000", base: 0x1000, range: "0x00001000-0x00001fff", perms: "r-x", href: "/#kernel" },
    COMPILER: { id: "compiler", label: ".compiler", nav: "0x2000", address: "0x00002000", base: 0x2000, range: "0x00002000-0x00002fff", perms: "r-x", href: "/#compiler" },
    CRYPTO: { id: "crypto", label: ".crypto", nav: "0x3000", address: "0x00003000", base: 0x3000, range: "0x00003000-0x00003fff", perms: "r-x", href: "/#crypto" },
    STACK: { id: "stack", label: ".stack", nav: "0x4000", address: "0x00004000", base: 0x4000, range: "0x00004000-0x00004fff", perms: "r--", href: "/#stack" },
    WORK: { id: "work", label: ".work", nav: "0x5000", address: "0x00005000", base: 0x5000, range: "0x00005000-0x00005fff", perms: "rw-", href: "/#work" },
    CONTACT: { id: "contact", label: ".contact", nav: "0x6000", address: "0x00006000", base: 0x6000, range: "0x00006000-0x00006fff", perms: "r--", href: "/#contact" },
    SYMTAB: { id: "symtab", label: ".symtab", nav: "0x10000", address: "0x00010000", base: 0x10000, range: "0x00010000-0x00010fff", perms: "r--", href: RoutesConfig.PROJECTS },
    FAULT: { id: "fault", label: ".fault", nav: "", address: "0x00000404", base: 0x404, range: "0x00000404-0x00000413", perms: "r--", href: "/" },
} satisfies Record<string, RegionConfig>

export default RegionsConfig