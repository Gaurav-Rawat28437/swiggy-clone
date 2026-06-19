import React from 'react'
import { useNavigate } from 'react-router-dom'
import RestaurantHavingFoodCategory from './FoodItemRestaurant/RestaurantHavingFoodCategory'
import LeftRightBtn from './LeftRightBtn'

function FoodSuggestionItemList({ data }) {

  const CDNimg = import.meta.env.VITE_CDN_FOOD_IMG
  const Navigate=useNavigate()


  return (
    <div className='h-[253px] max-w-[1057px] w-full flex flex-col gap-[16px] mt-[16px]'>

      <div className='h-[25px] w-full  flex justify-between items-center'>
        <h2 className='text-[21px] font-bold'>{data.title}</h2>

        <LeftRightBtn/>
      </div>

      <div className='h-[180px] min-w-full grid grid-flow-col overflow-x-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden '>
        {data?.cards?.map((item, index) => {
          
          return (
          <div 
            key={index}

            onClick={()=>{
              const Id=Number(item.entityId)?item.entityId:item.entityId.slice(36,41)
              Navigate(`/Restaurant/${Id}`)
            }}

            className='min-w-[160px] h-[180px] flex justify-center cursor-pointer'>
            <img className=' h-full w-full object-contain' src={CDNimg + item.imageId} alt="" />
          </div>
        )})}
      </div>

    </div>
  )
}

export default FoodSuggestionItemList