import useLenis from './hooks/useLenis'
import Header     from './components/Header'
import Timeline   from './components/Timeline'
import Hero       from './sections/Hero'
import Projects   from './sections/Projects'
import Experience from './sections/Experience'
import Skills     from './sections/Skills'
import Contact    from './sections/Contact'

export default function App() {
  useLenis()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Timeline />
    </>
  )
}
