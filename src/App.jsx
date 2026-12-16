import Contact from './components/Contact'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import About from './components/About'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Skills from './components/Skills'
import LenisScroll from './components/LenisScroll'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
    return (
        <>
            <ScrollProgress />
            <LenisScroll />
            <Navbar />
            <Header />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Contact />
        </>
    )
}
