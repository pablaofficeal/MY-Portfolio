import "../assets/css/home.css"
import RegionsConfig from "../libs/configs/site/regions.configs"
import Hero from "../Components/hero/hero"
import AboutSection from "../Components/sections/about.section"
import KernelSection from "../Components/sections/kernel.section"
import CompilerSection from "../Components/sections/compiler.section"
import CryptoSection from "../Components/sections/crypto.section"
import StackSection from "../Components/sections/stack.section"
import WorkSection from "../Components/sections/work.section"
import ContactSection from "../Components/sections/contact.section"
import StatusBar from "../Components/status/status.bar"

const HOME_REGIONS = [
    RegionsConfig.HEADER,
    RegionsConfig.ABOUT,
    RegionsConfig.KERNEL,
    RegionsConfig.COMPILER,
    RegionsConfig.CRYPTO,
    RegionsConfig.STACK,
    RegionsConfig.WORK,
    RegionsConfig.CONTACT,
]

function App() {
    return (
        <main className="page">
            <Hero />
            <AboutSection />
            <KernelSection />
            <CompilerSection />
            <CryptoSection />
            <StackSection />
            <WorkSection />
            <ContactSection />
            <StatusBar regions={HOME_REGIONS} />
        </main>
    )
}

export default App
