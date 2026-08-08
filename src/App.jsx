import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Internship from './sections/Internship'
import Education from './sections/Education'
import Accomplishments from './sections/Accomplishments'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Internship />
        <Education />
        <Accomplishments />
        <Contact />
      </main>
      <Footer />
    </>
  )
}