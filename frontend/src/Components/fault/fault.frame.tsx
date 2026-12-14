import FaultAddress from "./fault.address"

type FaultFrameProps = {
    index: number
    address: string
    text: string
    signal: boolean
}

function FaultFrame({ index, address, text, signal }: FaultFrameProps) {
    return (
        <p className="fault-frame">
            <span className="fault-frame-index">#{index}</span>
            <FaultAddress address={address} signal={signal} /> {text}
        </p>
    )
}

export default FaultFrame
