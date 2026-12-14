type StackRowProps = {
    label: string
    value: string
}

function StackRow({ label, value }: StackRowProps) {
    return (
        <p className="stack-row">
            <span className="stack-label">{label}</span>
            <span className="stack-value">{value}</span>
        </p>
    )
}

export default StackRow
