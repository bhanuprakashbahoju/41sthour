import { Nav } from './components/Nav.jsx'
import { Hero } from './components/Hero.jsx'
import { Problem } from './components/Problem.jsx'
import { Evidence } from './components/Evidence.jsx'
import { Blueprint } from './components/Blueprint.jsx'
import { Policy } from './components/Policy.jsx'
import { Payoff } from './components/Payoff.jsx'
import { About } from './components/About.jsx'
import { Footer } from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <Problem />
        <Evidence />
        <Blueprint />
        <Policy />
        <Payoff />
        <About />
      </main>

      <Footer />
    </>
  )
}
