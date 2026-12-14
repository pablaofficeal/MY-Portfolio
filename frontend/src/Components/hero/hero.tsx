import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import Prompt from "../prompt/prompt"
import Region from "../region/region"
import HeroName from "./hero.name"
import HeroSubtitle from "./hero.subtitle"

function Hero() {
    return (
        <div className="hero">
            <Prompt text={TextConfig.HOME_PROMPT} />
            <Region region={RegionsConfig.HEADER} dumpText={TextConfig.NAME} />
            <HeroName />
            <HeroSubtitle />
        </div>
    )
}

export default Hero
