import type { LinkConfig } from "./links.configs"
import LinksConfig from "./links.configs"
import TextConfig from "./text.configs"

export type ProjectConfig = {
    addr: string
    name: string
    type: string
    lang: string
    link: LinkConfig
}

const ProjectsConfig: ProjectConfig[] = [
    { addr: "0x00010000", name: "PureC OS", type: TextConfig.TYPE_KERNEL, lang: "C, x86-64 asm (NASM)", link: LinksConfig.PURECOS },
    { addr: "0x00010040", name: "PureC-LibC", type: TextConfig.TYPE_LIBC, lang: "C", link: LinksConfig.LIBC },
    { addr: "0x00010080", name: "libpurecrypt", type: TextConfig.TYPE_CRYPTO, lang: "C", link: LinksConfig.CRYPT },
    { addr: "0x000100c0", name: "PGT Language", type: TextConfig.TYPE_COMPILER, lang: "C++/LLVM + PGT", link: LinksConfig.PGT },
    { addr: "0x00010100", name: "pkg", type: TextConfig.TYPE_PKG, lang: "C", link: LinksConfig.PKG },
    { addr: "0x00010140", name: "PureGUI / LibGUI", type: TextConfig.TYPE_TOOLKIT, lang: "C", link: LinksConfig.LIBGUI },
]

export default ProjectsConfig
