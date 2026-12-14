type FaultAddressProps = {
    address: string
    signal: boolean
}

function FaultAddress({ address, signal }: FaultAddressProps) {
    return <span className={signal ? "signal" : "dim"}>{address}</span>
}

export default FaultAddress
