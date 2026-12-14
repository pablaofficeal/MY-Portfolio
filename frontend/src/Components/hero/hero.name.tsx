import TextConfig from "../../libs/configs/site/text.configs"
import { useScramble } from "../../libs/hooks/useScramble"

function HeroName() {
    const name = useScramble(TextConfig.NAME, 700)

    return (
        <h1 className="hero-name" aria-label={TextConfig.NAME}>
            <span aria-hidden="true">{name}</span>
        </h1>
    )
}

export default HeroName
