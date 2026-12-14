type DumpEndProps = {
    offset: string
    skipped: boolean
}

function DumpEnd({ offset, skipped }: DumpEndProps) {
    return (
        <>
            {skipped && <div className="dump-skip" aria-hidden="true" />}
            <div className="dump-offset">{offset}</div>
        </>
    )
}

export default DumpEnd
