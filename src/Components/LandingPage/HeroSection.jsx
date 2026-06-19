// HeroSection.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

function HeroSection() {

    const Navigate = useNavigate()

    return (
        <main className='w-full min-h-screen relative flex flex-col items-center overflow-hidden px-4'>

            {/* Left image */}
            <img 
              className='hidden lg:block absolute top-0 left-0 h-[500px] w-[250px]' 
              src="/Veggies_leftside_new.avif" 
              alt="" 
            />

            {/* Content */}
            <div className='w-full max-w-[900px] flex flex-col justify-center items-center gap-6 pt-10 lg:pt-16'>

                <h1 className='text-[32px] sm:text-[40px] lg:text-[48px] text-white font-bold text-center leading-tight lg:leading-[56px] max-w-[791px]'>
                    Order food & groceries. Discover best restaurants. Swiggy it!
                </h1>

                {/* Search section */}
                <div className='w-full flex flex-col lg:flex-row gap-4 items-center justify-center'>

                    {/* Location */}
                    <div className='h-[60px] w-full lg:w-[302px] flex justify-between px-4 items-center bg-white rounded-[16px]'>
                        <i className="fa-solid fa-location-dot text-[#FF5200] text-[22px]"></i>

                        <input 
                          className='flex-1 px-3 font-semibold outline-none placeholder-[#9F9DAD] text-[14px] sm:text-[16px]' 
                          type="text" 
                          placeholder='Enter your delivery location' 
                        />

                        <i className="fa-solid fa-angle-down text-[20px] text-[#292C31]"></i>
                    </div>

                    {/* Search */}
                    <div className='h-[60px] w-full lg:w-[484px] bg-white rounded-[16px] flex justify-between items-center px-4'>
                        <input 
                          className='flex-1 text-[15px] sm:text-[17px] font-semibold outline-none' 
                          type="text" 
                          placeholder='Search for restaurant, item or more' 
                        />

                        <i className="fa-solid fa-magnifying-glass text-[16px]"></i>
                    </div>

                </div>

            </div>

            {/* Cards */}
            <div className='w-full flex justify-center mt-10 pb-10'>
                
                <div className='w-full max-w-[1068px] flex gap-4 overflow-x-auto scrollbar-hide px-2'>

                    <img 
                      onClick={() => { Navigate("/restaurant") }}
                      className='min-w-[260px] sm:min-w-[300px] lg:w-[350px] h-[250px] sm:h-[300px] lg:h-[320px] object-cover cursor-pointer rounded-xl'
                      src="/heroSectionImg_food_Delivery.avif" 
                      alt="food_delivery-img" 
                    />

                    <img 
                      onClick={() => { Navigate("/") }}
                      className='min-w-[260px] sm:min-w-[300px] lg:w-[350px] h-[250px] sm:h-[300px] lg:h-[320px] object-cover cursor-pointer rounded-xl'
                      src="/heroSectionImg_Instamart.avif" 
                      alt="instamart-img" 
                    />

                    <img 
                      onClick={() => { Navigate("/") }}
                      className='min-w-[260px] sm:min-w-[300px] lg:w-[350px] h-[250px] sm:h-[300px] lg:h-[320px] object-cover cursor-pointer rounded-xl'
                      src="/heroSectionImg_Dineout.avif" 
                      alt="dineout_img" 
                    />

                </div>

            </div>

            {/* Right image */}
            <img 
              className='hidden lg:block absolute top-0 right-0 w-[250px] h-[500px]' 
              src="Sushi_rightside_replace.avif" 
              alt="" 
            />

        </main>
    )
}

export default HeroSection