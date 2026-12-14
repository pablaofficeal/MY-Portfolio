type LightboxButtonProps = {
    text: string
    onClick: () => void
}

function LightboxButton({ text, onClick }: LightboxButtonProps) {
    return (
        <button type="button" className="lightbox-button" onClick={onClick}>
            {text}
        </button>
    )
}

export default LightboxButton
