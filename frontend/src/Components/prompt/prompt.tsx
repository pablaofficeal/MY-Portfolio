import Cursor from "../cursor/cursor"

type PromptProps = {
    text: string
    cursor?: boolean
}

function Prompt({ text, cursor = true }: PromptProps) {
    return (
        <p className="prompt">
            {text}
            {cursor && <Cursor />}
        </p>
    )
}

export default Prompt
