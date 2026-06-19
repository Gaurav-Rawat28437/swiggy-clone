import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function RestaurantNavbar() {
  const location = useSelector((Store) => Store.location?.data?.location)
  const navigate = useNavigate()

  return (
    <nav className='w-full min-h-[72px] lg:h-[80px] px-4 sm:px-6 lg:px-[76px] shadow-[0_8px_20px_-5px_rgba(0,0,0,0.1)] fixed top-0 z-50 bg-white'>

      <div className='min-h-[72px] lg:h-[80px] max-w-[1200px] w-full mx-auto flex flex-wrap lg:flex-nowrap items-center gap-3 lg:gap-4 py-3 lg:py-0'>

        <img
          onClick={() => navigate("/restaurant")}
          className='h-[42px] w-[42px] lg:h-[48px] lg:w-[48px] cursor-pointer transition-transform duration-300 hover:scale-110'
          src="/swiggy_restaurant-logo.svg"
          alt="logo"
        />

        <div className="order-3 lg:order-none w-full sm:w-auto lg:w-[300px] lg:ml-[50px] flex justify-between items-center cursor-pointer">
          <span className='flex items-center gap-2 group text-[14px] sm:text-[16px] min-w-0'>
            <span className="border-b-2 font-semibold group-hover:text-orange-500 shrink-0">
              Other
            </span>

            <p className='text-gray-600 group-hover:text-[#808285] truncate'>
              {location ? location.slice(0, 28) + "..." : "Select location"}
            </p>
          </span>

          <i className="fa-solid fa-angle-down shrink-0"></i>
        </div>

        <div className='order-2 lg:order-none ml-auto w-auto lg:flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
          <div className='flex items-center gap-5 sm:gap-8 lg:gap-12 whitespace-nowrap text-[14px] sm:text-[15px] font-medium'>

            <div className="hidden md:flex items-center gap-2 cursor-pointer group">
              <i className="fa-solid fa-bag-shopping"></i>
              <span className='group-hover:text-orange-500'>Swiggy Corporate</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
              <i className="fa-solid fa-magnifying-glass"></i>
              <span>Search</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 cursor-pointer hover:text-orange-500">
              <i className="fa-solid fa-percent"></i>
              <span>Offers</span>
              <span className="text-orange-500 text-[10px] font-bold relative -top-2">
                NEW
              </span>
            </div>

            <div className="hidden md:flex items-center gap-2 cursor-pointer hover:text-orange-500">
              <i className="fa-solid fa-circle-question"></i>
              <span>Help</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
              <i className="fa-regular fa-user"></i>
              <span>Sign In</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
              <i className="fa-solid fa-cart-shopping"></i>
              <span>Cart</span>
            </div>

          </div>
        </div>

      </div>
    </nav>
  )
}

export default RestaurantNavbar