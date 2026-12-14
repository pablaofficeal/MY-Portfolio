import AboutLinks from "./links/about.links"
import KernelLinks from "./links/kernel.links"
import CompilerLinks from "./links/compiler.links"
import CryptoLinks from "./links/crypto.links"
import ContactLinks from "./links/contact.links"
import SymtabLinks from "./links/symtab.links"
import LangSwitch from "../lang/lang.switch"

function Nav() {
    return (
        <nav className="nav">
            <div className="nav-links">
                <AboutLinks />
                <KernelLinks />
                <CompilerLinks />
                <CryptoLinks />
                <ContactLinks />
                <SymtabLinks />
            </div>
            <LangSwitch />
        </nav>
    )
}

export default Nav
