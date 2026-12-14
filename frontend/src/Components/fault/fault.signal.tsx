import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import FaultAddress from "./fault.address"

function FaultSignal() {
    return (
        <div className="fault-block">
            <p className="text-line">{TextConfig.FAULT_SIGNAL}</p>
            <p className="text-line">
                <FaultAddress address={RegionsConfig.FAULT.address} signal glitch /> {TextConfig.FAULT_UNKNOWN}
            </p>
        </div>
    )
}

export default FaultSignal
