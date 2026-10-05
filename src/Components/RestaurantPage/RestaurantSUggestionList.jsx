import React from 'react'
import RestaurantCard from './RestaurantCard'
import LeftRightBtn from './LeftRightBtn'

function RestaurantSUggestionList({ Data, size }) {
  console.log(Data)
  return (
    <div className='w-full max-w-[1057px] flex flex-col gap-4 px-4 sm:px-0'>

      <div className='w-full flex justify-between items-center gap-3'>
        <h2 className='text-[18px] sm:text-[21px] font-bold'>{Data.title}</h2>

        <LeftRightBtn />
      </div>

      <div className='w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
        <div className='grid grid-rows-1 grid-flow-col auto-cols-[230px] sm:auto-cols-[250px] lg:auto-cols-[273px] gap-x-5 lg:gap-x-[32px]'>

          {Data?.cards?.map((item, index) => {
            return <RestaurantCard data={item} size={size} key={index} />
          })}

        </div>
      </div>

    </div>
  )
}

export default RestaurantSUggestionList