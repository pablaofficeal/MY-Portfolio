import { getCurrentLanguage, SUPPORTED_LANGUAGES } from "../../libs/i18n/i18n"

function LangCurrent() {
    const current = SUPPORTED_LANGUAGES.find((lang) => lang.code === getCurrentLanguage())
    return <span className="signal">{current?.short}</span>
}

export default LangCurrent
