import { changeLanguage, getCurrentLanguage } from "../../libs/i18n/i18n"
import type { SupportedLangCode } from "../../libs/i18n/i18n"

type LangButtonProps = {
    code: SupportedLangCode
    short: string
}

function LangButton({ code, short }: LangButtonProps) {
    const active = getCurrentLanguage() === code

    return (
        <button
            type="button"
            className={active ? "lang-button lang-button--active" : "lang-button"}
            aria-pressed={active}
            onClick={() => changeLanguage(code)}
        >
            {short}
        </button>
    )
}

export default LangButton
