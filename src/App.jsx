import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Welcome from './components/Welcome.jsx'
import About from './components/About.jsx'
import Stats from './components/Stats.jsx'
import Products from './components/Products.jsx'
import Industries from './components/Industries.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Welcome />
        <About />
        <Stats />
        <Products />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
