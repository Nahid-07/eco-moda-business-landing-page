import FactoryGallery from "./components/FactoryGallery"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import ImpactStats from "./components/ImpactStats"
import MarketProblem from "./components/MarketProblem"
import Navbar from "./components/Navbar"
import OurStory from "./components/OurStory"
import Products from "./components/Products"


function App() {

  return (
    <div className="min-h-screen bg-white">
     <Navbar/>
     <Hero/>
     <MarketProblem/>
     <ImpactStats/>
     <OurStory/>
     <FactoryGallery/>
     <Products/>
     <Footer/>
    </div>
  )
}

export default App
