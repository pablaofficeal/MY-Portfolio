import type { CSSProperties, ReactNode } from "react"

type StepProps = {
    index: number
    children: ReactNode
}

function Step({ index, children }: StepProps) {
    return (
        <div className="step" style={{ "--step": index } as CSSProperties}>
            {children}
        </div>
    )
}

export default Step
