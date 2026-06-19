// LandingPage.jsx
import React from 'react'
import LandingPageNavbar from './LandingPageNavbar'
import HeroSection from './HeroSection'
import FoodCategorySection from './FoodCategorySection'

function LandingPage() {
  return (
    <div className='w-full overflow-hidden'>
      
      <div className='bg-[#FF5200] w-full'>
        <LandingPageNavbar />
        <HeroSection />
      </div>

      <div className='w-full py-[60px] md:py-[90px] lg:py-[120px] px-4 sm:px-6 md:px-10 lg:px-[135px]'>
        <FoodCategorySection />
      </div>

    </div>
  )
}

export default LandingPage