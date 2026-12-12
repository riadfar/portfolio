import { domAnimation, LazyMotion } from 'motion/react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useLens } from './lib/useLens'
import { About } from './sections/About'
import { Apps } from './sections/Apps'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { HowIWork } from './sections/HowIWork'
import { MenuTek } from './sections/MenuTek'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  const [lens, setLens] = useLens()
  return (
    // strict: components must use the light `m.*`, not `motion.*`, which would pull in every feature.
    <LazyMotion features={domAnimation} strict>
      <a
        href="#main"
        className="sr-only rounded-md bg-fg px-3 py-2 text-sm font-medium text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
      >
        Skip to content
      </a>
      <Header lens={lens} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero lens={lens} onLensChange={setLens} />
        <MenuTek />
        <Apps />
        <HowIWork lens={lens} />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Contact lens={lens} />
      </main>
      <Footer />
    </LazyMotion>
  )
}
