import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Hardware from './components/Hardware'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

export type Language = 'en' | 'pt'

function App() {
  const [language, setLanguage] = useState<Language>('pt')

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  function toggleLanguage() {
    setLanguage(language === 'en' ? 'pt' : 'en')
  }

  return (
    <main className="portfolio">
      <Navbar language={language} toggleLanguage={toggleLanguage} />
      <Hero language={language} />
      <About language={language} />
      <Timeline language={language} />
      <Projects language={language} />
      <Hardware language={language} />
      <Skills language={language} />
      <Contact language={language} />
      <Footer language={language} />
    </main>
  )
}

export default App
