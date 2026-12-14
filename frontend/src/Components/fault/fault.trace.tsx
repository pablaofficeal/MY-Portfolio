import RegionsConfig from "../../libs/configs/site/regions.configs"
import TextConfig from "../../libs/configs/site/text.configs"
import FaultFrame from "./fault.frame"

function FaultTrace() {
    return (
        <div className="fault-block">
            <p className="text-line dim">{TextConfig.FAULT_BT}</p>
            <FaultFrame index={0} address={RegionsConfig.FAULT.address} text={TextConfig.FAULT_FRAME_0} signal />
            <FaultFrame index={1} address={RegionsConfig.HEADER.address} text={TextConfig.FAULT_FRAME_1} signal={false} />
        </div>
    )
}

export default FaultTrace
