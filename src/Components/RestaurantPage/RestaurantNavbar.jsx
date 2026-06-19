import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function RestaurantNavbar() {
  const location = useSelector((Store) => Store.location?.data?.location)
  const navigate = useNavigate()

  return (
  <nav className='h-[80px] w-full px-[76px] shadow-[0_8px_20px_-5px_rgba(0,0,0,0.1)] fixed top-0 z-50 bg-white'>
    <div className='h-[80px] max-w-[1200px] w-full mx-auto flex items-center gap-4'>

      <img
        onClick={() => navigate("/restaurant")}
        className='h-[48px] w-[48px] cursor-pointer transition-transform duration-300 hover:scale-110'
        src="/swiggy_restaurant-logo.svg"
        alt=""
      />

      {/* location */}
      <div className="h-[30px] w-[300px] ml-[50px] flex justify-between items-center cursor-pointer ">

        <span className='flex items-center gap-3 group text-[16px] '>
          <span className="border-b-2 font-semibold group-hover:text-orange-500 ">Other</span>
          <p className=' text-gray-600 group-hover:text-[#808285]'>{location && location.slice(0, 28) + "..."}</p>
        </span>

        <i className="fa-solid fa-angle-down"></i>
      </div>

      <div className='flex gap-12'>

        <div className="flex items-center gap-12 text-[15px] font-medium">

          <div className="flex items-center gap-2 cursor-pointer group">
            <i className="fa-solid fa-bag-shopping"></i>
            <span className='group-hover:text-orange-500'>Swiggy Corporate</span>
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
            <i className="fa-solid fa-magnifying-glass"></i>
            <span>Search</span>
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
            <i className="fa-solid fa-percent"></i>
            <span>Offers</span>
            <span className="text-orange-500 text-[10px] font-bold relative -top-2">NEW</span>
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
            <i className="fa-solid fa-circle-question"></i>
            <span>Help</span>
          </div>

        </div>

        <div className="flex items-center gap-12">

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