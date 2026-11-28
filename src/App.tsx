import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import { ScrollTrigger, SplitText } from 'gsap/all'
import gsap from 'gsap'
import Showcase from './components/Showcase'
import Performance from './components/Performance'
import Highlight from './components/Highlight'
import Features from './components/Features'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main>
        <Navbar />
        <Hero />
        <ProductViewer />
        <Showcase />
        <Performance />
        <Features />
        <Highlight />
        <Footer />
    </main>
  )
}

export default App