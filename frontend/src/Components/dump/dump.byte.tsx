type DumpByteProps = {
    value: string
    signal: boolean
    gap: boolean
}

function DumpByte({ value, signal, gap }: DumpByteProps) {
    const classes = ["dump-byte", signal ? "dump-byte--signal" : "", gap ? "dump-byte--gap" : ""]
    return <span className={classes.join(" ").trim()}>{value}</span>
}

export default DumpByte
