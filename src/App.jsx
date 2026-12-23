import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Festival from './components/Festival'
import Safety from './components/Safety'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Seo from './components/Seo'
import { LanguageProvider } from './config/LanguageContext'

export default function App() {
  return (
    <LanguageProvider>
    <>
      <Seo />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-plum">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Festival />
        <Safety />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
    </LanguageProvider>
  )
}
