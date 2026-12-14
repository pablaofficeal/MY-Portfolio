import type { LinkConfig } from "./links.configs"
import type { FigureConfig } from "./figures.configs"
import LinksConfig from "./links.configs"
import FiguresConfig from "./figures.configs"
import TextConfig from "./text.configs"

export type ProjectConfig = {
    slug: string
    addr: string
    name: string
    type: string
    lang: string
    main: boolean
    link: LinkConfig
    lines: string[]
    figures: FigureConfig[]
}

const ProjectsConfig: ProjectConfig[] = [
    {
        slug: "purec-os",
        addr: "0x00010000",
        name: "PureC OS",
        type: TextConfig.TYPE_KERNEL,
        lang: "C, x86-64 asm (NASM)",
        main: true,
        link: LinksConfig.PURECOS,
        lines: [TextConfig.KERNEL_LINE_1, TextConfig.KERNEL_LINE_2, TextConfig.KERNEL_LINE_3, TextConfig.KERNEL_LINE_4, TextConfig.KERNEL_LINE_5],
        figures: FiguresConfig.PURECOS,
    },
    {
        slug: "purec-libc",
        addr: "0x00010040",
        name: "PureC-LibC",
        type: TextConfig.TYPE_LIBC,
        lang: "C",
        main: false,
        link: LinksConfig.LIBC,
        lines: [TextConfig.LIBC_LINE_1, TextConfig.LIBC_LINE_2, TextConfig.LIBC_LINE_3],
        figures: [],
    },
    {
        slug: "libpurecrypt",
        addr: "0x00010080",
        name: "libpurecrypt",
        type: TextConfig.TYPE_CRYPTO,
        lang: "C",
        main: false,
        link: LinksConfig.CRYPT,
        lines: [TextConfig.CRYPTO_LINE_1, TextConfig.CRYPTO_LINE_2, TextConfig.CRYPTO_LINE_3],
        figures: [],
    },
    {
        slug: "pgt",
        addr: "0x000100c0",
        name: "PGT Language",
        type: TextConfig.TYPE_COMPILER,
        lang: "C++/LLVM + PGT",
        main: false,
        link: LinksConfig.PGT,
        lines: [TextConfig.COMPILER_LINE_1, TextConfig.COMPILER_LINE_2, TextConfig.COMPILER_LINE_3, TextConfig.COMPILER_LINE_4],
        figures: [],
    },
    {
        slug: "pkg",
        addr: "0x00010100",
        name: "pkg",
        type: TextConfig.TYPE_PKG,
        lang: "C",
        main: false,
        link: LinksConfig.PKG,
        lines: [TextConfig.PKG_LINE_1, TextConfig.PKG_LINE_2, TextConfig.PKG_LINE_3],
        figures: [],
    },
    {
        slug: "libgui",
        addr: "0x00010140",
        name: "PureGUI / LibGUI",
        type: TextConfig.TYPE_TOOLKIT,
        lang: "C",
        main: false,
        link: LinksConfig.LIBGUI,
        lines: [TextConfig.LIBGUI_LINE_1, TextConfig.LIBGUI_LINE_2, TextConfig.LIBGUI_LINE_3, TextConfig.LIBGUI_LINE_4],
        figures: [],
    },
]

export function findProject(slug: string | undefined): ProjectConfig | undefined {
    return ProjectsConfig.find((project) => project.slug === slug)
}

export default ProjectsConfig
