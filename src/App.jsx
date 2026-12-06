import { Nav } from './sections/Nav.jsx'
import { Hero } from './sections/Hero.jsx'
import { Problem } from './sections/Problem.jsx'
import { HowItWorks } from './sections/HowItWorks.jsx'
import { Features } from './sections/Features.jsx'
import { Roadmap } from './sections/Roadmap.jsx'
import { Faq } from './sections/Faq.jsx'
import { Closing } from './sections/Closing.jsx'
import { Footer } from './sections/Footer.jsx'

/** The landing page, top to bottom: promise, problem, how, features, honesty, questions, download. */
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <Roadmap />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
