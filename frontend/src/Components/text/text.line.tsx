type TextLineProps = {
    text: string
}

function TextLine({ text }: TextLineProps) {
    return <p className="text-line">{text}</p>
}

export default TextLine
