import "../assets/css/404.css"
import RegionsConfig from "../libs/configs/site/regions.configs"
import TextConfig from "../libs/configs/site/text.configs"
import Prompt from "../Components/prompt/prompt"
import Step from "../Components/motion/step"
import Region from "../Components/region/region"
import FaultSignal from "../Components/fault/fault.signal"
import FaultTrace from "../Components/fault/fault.trace"
import HomeLink from "../Components/link/home.link"
import StatusBar from "../Components/status/status.bar"

const FAULT_REGIONS = [RegionsConfig.FAULT]

function NotFound() {
    return (
        <main className="page">
            <Prompt text={TextConfig.FAULT_RUN} cursor={false} />
            <Step index={1}>
                <FaultSignal />
            </Step>
            <Step index={3}>
                <FaultTrace />
            </Step>
            <Step index={5}>
                <Region region={RegionsConfig.FAULT} dumpText={TextConfig.FAULT_DUMP} />
            </Step>
            <Step index={7}>
                <p className="fault-return">
                    <HomeLink />
                </p>
            </Step>
            <Prompt text={TextConfig.FAULT_PROMPT} delay={2200} />
            <StatusBar regions={FAULT_REGIONS} />
        </main>
    )
}

export default NotFound
