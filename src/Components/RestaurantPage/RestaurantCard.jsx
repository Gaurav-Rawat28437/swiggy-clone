import React from 'react'
import { useNavigate } from 'react-router-dom'

function RestaurantCard({ data, size }) {
  const CDNRestaurantImg = import.meta.env.VITE_CDN_RESTAURENT_IMG

  const {
    cloudinaryImageId,
    name,
    avgRating,
    areaName,
    cuisines,
    sla
  } = data

  const { slaString } = sla || {}

  const navigate = useNavigate()

  return (
    <div
      onClick={() => {
        const id = data.id
        navigate(`/restaurant/menu/${id}`)
      }}
      className={
        'w-full h-auto flex cursor-pointer transition-transform duration-300 hover:scale-95 ' +
        (size === "small" ? "max-w-[250px]" : "max-w-[273px]")
      }
    >
      <div className='w-full flex flex-col'>

        <div className='w-full h-[150px] sm:h-[170px] lg:h-[182px] relative z-0'>
          <img
            className='w-full h-full object-cover rounded-[15px]'
            src={CDNRestaurantImg + cloudinaryImageId}
            alt=""
          />

          <div className="w-full absolute z-0 h-13 bottom-0 left-0 pl-2 pt-2 bg-gradient-to-t from-black/100 to-transparent rounded-b-lg text-[16px] sm:text-[20px] font-bold truncate text-white">
            {[data.aggregatedDiscountInfoV3?.header, data.aggregatedDiscountInfoV3?.subHeader]
              .filter(Boolean)
              .join(" ")}
          </div>
        </div>

        <div className='flex flex-col pl-2 sm:pl-4 mt-2'>
          <h1 className='text-[16px] sm:text-[18px] font-bold truncate'>
            {name}
          </h1>

          <div className='flex gap-1 items-center'>
            <img
              className='h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]'
              src="/icons/starRating.svg"
              alt=""
            />

            <div className='flex gap-1 leading-4'>
              <span className='text-[14px] sm:text-[16px] font-semibold'>
                {avgRating}
              </span>

              <span>&#8226;</span>

              <span className='text-[14px] sm:text-[16px] font-bold'>
                {slaString}
              </span>
            </div>
          </div>
        </div>

        <div className='truncate pl-2 sm:pl-4 text-[#02060c99] font-semibold text-[14px] sm:text-[16px]'>
          <p className='truncate'>{cuisines?.join(", ")}</p>
          <p className='truncate'>{areaName}</p>
        </div>

      </div>
    </div>
  )
}

export default RestaurantCard