import React from 'react'
import { useNavigate } from 'react-router-dom'
import LeftRightBtn from './LeftRightBtn'

function FoodSuggestionItemList({ data }) {
  const CDNimg = import.meta.env.VITE_CDN_FOOD_IMG
  const navigate = useNavigate()

  return (
    <div className='w-full max-w-[1057px] flex flex-col gap-4 mt-4 px-4 sm:px-0'>

      <div className='w-full flex justify-between items-center gap-3'>
        <h2 className='text-[18px] sm:text-[21px] font-bold'>{data.title}</h2>

        <LeftRightBtn />
      </div>

      <div className='w-full grid grid-flow-col auto-cols-[130px] sm:auto-cols-[150px] md:auto-cols-[160px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>

        {data?.cards?.map((item, index) => {
          return (
            <div
              key={index}
              onClick={() => {
                const Id = Number(item.entityId)
                  ? item.entityId
                  : item.entityId.slice(36, 41)

                navigate(`/Restaurant/${Id}`)
              }}
              className='h-[150px] sm:h-[180px] flex justify-center cursor-pointer'
            >
              <img
                className='h-full w-full object-contain'
                src={CDNimg + item.imageId}
                alt=""
              />
            </div>
          )
        })}

      </div>

    </div>
  )
}

export default FoodSuggestionItemList