import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Course from './components/Course.jsx'
import Project from './components/Project.jsx'
import { About, Contact } from './components/Sections.jsx'
import { header } from './data.js'

export default function App() {
  return (
    <>
      <a href="#asosiy" className="skip">
        {header.skip}
      </a>
      <Header />
      <main id="asosiy" tabIndex={-1}>
        <Hero />
        <Course />
        <About />
        <Project />
      </main>
      <Contact />
    </>
  )
}
