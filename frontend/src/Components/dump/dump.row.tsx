import type { DumpRow as DumpRowData } from "../../libs/hex/dump"
import DumpByte from "./dump.byte"

type DumpRowProps = {
    row: DumpRowData
    signal: boolean
}

function DumpRow({ row, signal }: DumpRowProps) {
    return (
        <div className="dump-row">
            <span className={signal ? "dump-offset dump-offset--signal" : "dump-offset"}>{row.offset}</span>
            <span className="dump-hex">
                {row.bytes.map((value, index) => (
                    <DumpByte key={index} value={value} signal={signal && index < 4} gap={index === 8} />
                ))}
            </span>
            <span className="dump-ascii">{row.ascii}</span>
        </div>
    )
}

export default DumpRow
