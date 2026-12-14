import { dumpEnd, makeDump } from "../../libs/hex/dump"
import DumpEnd from "./dump.end"
import DumpRow from "./dump.row"

type DumpProps = {
    text: string
    base: number
    maxRows?: number
}

function Dump({ text, base, maxRows = 8 }: DumpProps) {
    const rows = makeDump(text, base)
    const visible = rows.slice(0, maxRows)

    return (
        <div className="dump" aria-hidden="true">
            {visible.map((row, index) => (
                <DumpRow key={row.offset} row={row} signal={index === 0} />
            ))}
            <DumpEnd offset={dumpEnd(text, base)} skipped={rows.length > maxRows} />
        </div>
    )
}

export default Dump
