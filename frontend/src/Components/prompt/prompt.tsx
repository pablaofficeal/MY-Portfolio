import { useTyping } from "../../libs/hooks/useTyping"
import Cursor from "../cursor/cursor"

type PromptProps = {
    text: string
    cursor?: boolean
    delay?: number
}

function Prompt({ text, cursor = true, delay = 0 }: PromptProps) {
    const typed = useTyping(text, delay)
    const done = typed.length >= text.length

    return (
        <p className="prompt" aria-label={text}>
            <span aria-hidden="true">{typed}</span>
            {(cursor || !done) && <Cursor />}
        </p>
    )
}

export default Prompt
