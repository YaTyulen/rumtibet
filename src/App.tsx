import './App.css'
import About from './components/About/About'
import Blog from './components/Blog/Blog'
import Footer from './components/Footer/Footer'
import Gallery from './components/Gallery/Gallery'
import Hero from './components/Hero/Hero'
import Offer from './components/Offer/Offer'
import Popular from './components/Popular/Popular'
import Relevance from './components/Relevance/Relevance'
import Topbar from './components/Topbar/Topbar'

function App() {


  return (
    <>
      <Topbar/>
      <Hero/>
      <About/>
      <Offer/>
      <Popular/>
      <Blog/>
      <Gallery/>
      <Relevance/>
      <Footer/>
    </>
  )
}

export default App
