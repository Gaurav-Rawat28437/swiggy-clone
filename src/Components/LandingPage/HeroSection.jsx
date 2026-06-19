import React from 'react'
import { useNavigate } from 'react-router-dom'

function HeroSection() {
  const navigate = useNavigate()

  return (
    <main className='w-full min-h-screen relative flex flex-col items-center overflow-hidden px-4'>

      <img
        className='hidden lg:block absolute top-0 left-0 h-[500px] w-[250px] object-contain'
        src="/Veggies_leftside_new.avif"
        alt=""
      />

      <div className='w-full max-w-[900px] flex flex-col justify-center items-center gap-6 pt-8 sm:pt-10 lg:pt-16 relative z-10'>

        <h1 className='text-[30px] sm:text-[40px] lg:text-[48px] text-white font-bold text-center leading-tight lg:leading-[56px] max-w-[791px]'>
          Order food & groceries. Discover best restaurants. Swiggy it!
        </h1>

        <div className='w-full flex flex-col lg:flex-row gap-4 items-center justify-center'>

          <div className='h-[58px] sm:h-[60px] w-full lg:w-[302px] flex justify-between px-4 items-center bg-white rounded-[16px]'>
            <i className="fa-solid fa-location-dot text-[#FF5200] text-[20px] sm:text-[22px]"></i>

            <input
              className='flex-1 px-3 font-semibold outline-none placeholder-[#9F9DAD] text-[14px] sm:text-[16px] min-w-0'
              type="text"
              placeholder='Enter your delivery location'
            />

            <i className="fa-solid fa-angle-down text-[18px] sm:text-[20px] text-[#292C31]"></i>
          </div>

          <div className='h-[58px] sm:h-[60px] w-full lg:w-[484px] bg-white rounded-[16px] flex justify-between items-center px-4'>
            <input
              className='flex-1 text-[14px] sm:text-[17px] font-semibold outline-none min-w-0'
              type="text"
              placeholder='Search for restaurant, item or more'
            />

            <i className="fa-solid fa-magnifying-glass text-[16px]"></i>
          </div>

        </div>

      </div>

      <div className='w-full flex justify-center mt-8 sm:mt-10 pb-10 relative z-10'>

        <div className='w-full max-w-[1068px] flex gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-2'>

          <img
            onClick={() => navigate("/restaurant")}
            className='min-w-[250px] sm:min-w-[300px] lg:min-w-[350px] h-[240px] sm:h-[300px] lg:h-[320px] object-cover cursor-pointer rounded-xl'
            src="/heroSectionImg_food_Delivery.avif"
            alt="food_delivery-img"
          />

          <img
            onClick={() => navigate("/")}
            className='min-w-[250px] sm:min-w-[300px] lg:min-w-[350px] h-[240px] sm:h-[300px] lg:h-[320px] object-cover cursor-pointer rounded-xl'
            src="/heroSectionImg_Instamart.avif"
            alt="instamart-img"
          />

          <img
            onClick={() => navigate("/")}
            className='min-w-[250px] sm:min-w-[300px] lg:min-w-[350px] h-[240px] sm:h-[300px] lg:h-[320px] object-cover cursor-pointer rounded-xl'
            src="/heroSectionImg_Dineout.avif"
            alt="dineout_img"
          />

        </div>

      </div>

      <img
        className='hidden lg:block absolute top-0 right-0 w-[250px] h-[500px] object-contain'
        src="/Sushi_rightside_replace.avif"
        alt=""
      />

    </main>
  )
}

export default HeroSection