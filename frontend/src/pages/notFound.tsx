import "../assets/css/404.css"
import RegionsConfig from "../libs/configs/site/regions.configs"
import TextConfig from "../libs/configs/site/text.configs"
import Prompt from "../Components/prompt/prompt"
import Region from "../Components/region/region"
import FaultSignal from "../Components/fault/fault.signal"
import FaultTrace from "../Components/fault/fault.trace"
import HomeLink from "../Components/link/home.link"
import StatusBar from "../Components/status/status.bar"

function NotFound() {
    return (
        <main className="page">
            <Prompt text={TextConfig.FAULT_RUN} cursor={false} />
            <FaultSignal />
            <FaultTrace />
            <Region region={RegionsConfig.FAULT} dumpText={TextConfig.FAULT_DUMP} />
            <p className="fault-return">
                <HomeLink />
            </p>
            <Prompt text={TextConfig.FAULT_PROMPT} />
            <StatusBar region={RegionsConfig.FAULT} />
        </main>
    )
}

export default NotFound