import React from 'react'
import Hero from '../Components/Hero'
import AboutSection from '../Components/About'
import ExpertiseSection from '../Components/Expertise'
import ServicesSection from '../Components/ServicesSection'
import CTASection from '../Components/CTASection'
import AdditionalSections from '../Components/Additional'

const Home = () => {
  return (
    <div>
        <Hero/>
        <AboutSection/>
        <ExpertiseSection/>
        <ServicesSection/>
        <AdditionalSections/>
        <CTASection/>
        
    </div>
  )
}

export default Home