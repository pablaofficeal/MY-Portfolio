type FaultAddressProps = {
    address: string
    signal: boolean
    glitch?: boolean
}

function FaultAddress({ address, signal, glitch = false }: FaultAddressProps) {
    const classes = [signal ? "signal" : "dim", glitch ? "fault-glitch" : ""]
    return <span className={classes.join(" ").trim()} data-text={address}>{address}</span>
}

export default FaultAddress
