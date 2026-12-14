import "../assets/css/home.css"
import RegionsConfig from "../libs/configs/site/regions.configs"
import Hero from "../Components/hero/hero"
import AboutSection from "../Components/sections/about.section"
import KernelSection from "../Components/sections/kernel.section"
import CompilerSection from "../Components/sections/compiler.section"
import CryptoSection from "../Components/sections/crypto.section"
import ContactSection from "../Components/sections/contact.section"
import StatusBar from "../Components/status/status.bar"

function App() {
    return (
        <main className="page">
            <Hero />
            <AboutSection />
            <KernelSection />
            <CompilerSection />
            <CryptoSection />
            <ContactSection />
            <StatusBar region={RegionsConfig.HEADER} />
        </main>
    )
}

export default App