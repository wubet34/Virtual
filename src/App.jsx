import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeatureSection from './components/FeatureSection'
import WorkFlows from './components/WorkFlows'
import Pricing from './components/Pricing'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
     <Navbar/>
     <div className="max-w-7xl mx-auto pt-20 px-6">
      <HeroSection/>
     </div>
    <FeatureSection/>
    <WorkFlows/>
    <Pricing/>
    <Testimonial/>
    <Footer/>
    </div>
  )
}

export default App
