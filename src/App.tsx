import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Benefits from './components/Benefits'
import Stats from './components/Stats'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Benefits />
        <Stats />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
