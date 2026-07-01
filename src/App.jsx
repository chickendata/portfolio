import { ThemeProvider } from './theme'
import { I18nProvider } from './i18n'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import Stats from './components/Stats'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

const TECH = [
  'Next.js', 'TypeScript', 'React', 'Prisma', 'Tailwind',
  'Node', 'Colyseus', 'Stripe', 'Docker', 'AI / LLM',
]

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <span id="top-anchor" />
        <Nav />
        <Hero />
        <Marquee items={TECH} />
        <Projects />
        <Marquee items={['BUILD', 'SHIP', 'LEARN', 'REPEAT']} variant="alt" />
        <Stats />
        <About />
        <Contact />
        <Footer />
        <BackToTop />
      </I18nProvider>
    </ThemeProvider>
  )
}
