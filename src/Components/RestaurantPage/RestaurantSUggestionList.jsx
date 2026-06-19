import React from 'react'
import { data } from 'react-router-dom'
import RestaurantCard from './RestaurantCard'
import LeftRightBtn from './LeftRightBtn'

function RestaurantSUggestionList({Data,size}) {

  
 
  return (
    <div className='max-w-[1057px] w-full flex flex-col gap-4'>
      <div className='h-[25px] w-full flex justify-between items-center'>
        <h2 className='text-[21px] font-bold'>{Data.title}</h2>
        <LeftRightBtn/>
      </div>

      <div className='w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
        <div className='grid grid-rows-1 grid-flow-col gap-x-[32px] '>
          {Data?.cards?.map((item, index) => {
            return <RestaurantCard data={item} size={size} key={index} />
          })}
        </div>
      </div>

    </div>
  )
}

export default RestaurantSUggestionList