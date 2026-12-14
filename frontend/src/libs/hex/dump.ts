export type DumpRow = {
    offset: string
    bytes: string[]
    ascii: string
}

export const DUMP_ROW_SIZE = 16

export function toHex(value: number, width: number): string {
    return value.toString(16).padStart(width, "0")
}

export function toAscii(byte: number): string {
    return byte >= 0x20 && byte < 0x7f ? String.fromCharCode(byte) : "."
}

export function makeDump(text: string, base: number): DumpRow[] {
    const data = Array.from(new TextEncoder().encode(text))
    const rows: DumpRow[] = []

    for (let index = 0; index < data.length; index += DUMP_ROW_SIZE) {
        const chunk = data.slice(index, index + DUMP_ROW_SIZE)
        rows.push({
            offset: toHex(base + index, 8),
            bytes: chunk.map((byte) => toHex(byte, 2)),
            ascii: chunk.map(toAscii).join(""),
        })
    }

    return rows
}

export function dumpEnd(text: string, base: number): string {
    return toHex(base + new TextEncoder().encode(text).length, 8)
}
