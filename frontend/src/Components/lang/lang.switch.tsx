import { SUPPORTED_LANGUAGES } from "../../libs/i18n/i18n"
import LangButton from "./lang.button"

function LangSwitch() {
    return (
        <div className="lang-switch">
            {SUPPORTED_LANGUAGES.map((lang) => (
                <LangButton key={lang.code} code={lang.code} short={lang.short} />
            ))}
        </div>
    )
}

export default LangSwitch
