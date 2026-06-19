import React from 'react'
import { Link } from 'react-router-dom'

function LandingPageNavbar() {
  return (
    <nav className='w-full min-h-[90px] lg:h-[118px] flex flex-col md:flex-row justify-between items-center gap-5 px-4 sm:px-6 md:px-10 lg:px-[135px] py-4 text-white'>

      <img
        className='h-[40px] sm:h-[48px] w-[130px] sm:w-[160px] cursor-pointer object-contain'
        src="/swiggy_logo_white.avif"
        alt="logo"
      />

      <div className='w-full md:w-auto flex flex-wrap justify-center md:justify-end items-center gap-4 sm:gap-6 lg:gap-[32px] text-[13px] sm:text-[16px] font-[600]'>

        <Link className='hidden sm:block' to="">
          Swiggy Corporate
        </Link>

        <Link className='hidden sm:block' to="">
          Partner with us
        </Link>

        <button className='h-[42px] sm:h-[54px] px-4 sm:px-[16px] border border-white rounded-[12px] cursor-pointer'>
          Get the App
        </button>

        <button className='h-[42px] sm:h-[54px] w-[100px] sm:w-[135px] bg-black rounded-[16px] cursor-pointer'>
          Sign in
        </button>

      </div>

    </nav>
  )
}

export default LandingPageNavbar