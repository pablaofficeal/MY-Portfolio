import loginImage from "../../../assets/img/image copy 2.png"
import aboutImage from "../../../assets/img/2026-12-09-224735_hyprshot.png"
import desktopImage from "../../../assets/img/image.png"
import toolchainImage from "../../../assets/img/image copy.png"
import networkImage from "../../../assets/img/image copy 3.png"
import browserImage from "../../../assets/img/image copy 4.png"
import TextConfig from "./text.configs"

export type FigureConfig = {
    src: string
    caption: string
    width: number
    height: number
}

const FiguresConfig = {
    PURECOS: [
        { src: desktopImage, caption: TextConfig.FIG_DESKTOP, width: 1888, height: 1018 },
        { src: aboutImage, caption: TextConfig.FIG_ABOUT, width: 1562, height: 1006 },
        { src: toolchainImage, caption: TextConfig.FIG_TOOLCHAIN, width: 1897, height: 1024 },
        { src: browserImage, caption: TextConfig.FIG_BROWSER, width: 1905, height: 1016 },
        { src: loginImage, caption: TextConfig.FIG_LOGIN, width: 1025, height: 774 },
        { src: networkImage, caption: TextConfig.FIG_NETWORK, width: 923, height: 856 },
    ],
} satisfies Record<string, FigureConfig[]>

export default FiguresConfig
