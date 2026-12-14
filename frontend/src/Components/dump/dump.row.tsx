import type { CSSProperties } from "react"
import type { DumpRow as DumpRowData } from "../../libs/hex/dump"
import DumpByte from "./dump.byte"

type DumpRowProps = {
    row: DumpRowData
    index: number
}

function DumpRow({ row, index }: DumpRowProps) {
    const signal = index === 0

    return (
        <div className="dump-row" style={{ "--row": index } as CSSProperties}>
            <span className={signal ? "dump-offset dump-offset--signal" : "dump-offset"}>{row.offset}</span>
            <span className="dump-hex">
                {row.bytes.map((value, byteIndex) => (
                    <DumpByte key={byteIndex} value={value} signal={signal && byteIndex < 4} gap={byteIndex === 8} />
                ))}
            </span>
            <span className="dump-ascii">{row.ascii}</span>
        </div>
    )
}

export default DumpRow
