import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import RestaurantNavbar from '../RestaurantNavbar'
import RestaurantCard from '../RestaurantCard'
import { addfoodRestaurantById } from '../../../Utils/CacheSlice'

function RestaurantHavingFoodCategory() {
  const { foodId } = useParams()

  const { lat, lon } = useSelector(store => store.location.data)

  const [data, setData] = useState({})

  const foodRestaurantByIdData = useSelector(store => store.cache[`${foodId}`])

  const dispatch = useDispatch()

  useEffect(() => {
    if (foodRestaurantByIdData) {
      setData(foodRestaurantByIdData)
    } else {
      if (lat || lon) {
        fetch(`https://www.swiggy.com/dapi/restaurants/list/v5?lat=${lat}&lng=${lon}&collection=${foodId}&tags=layout_CCS_Rolls&sortBy=&filters=&type=rcv2&offset=0&page_type=null`)
          .then(res => res.json())
          .then(apiData => {

            const finalData = {
              title: apiData.data?.cards[0]?.card?.card?.title,
              description: apiData.data?.cards[0]?.card?.card?.description,
              restaurantexplore: apiData.data?.cards[2]?.card?.card?.gridElements?.infoWithStyle?.text,
              cards: apiData.data?.cards?.slice(3)?.map(item => {
                return item.card.card.info
              })
            }

            setData(finalData)
            console.log(finalData,foodId)
            dispatch(addfoodRestaurantById({ foodId, data: finalData }))
          })
      }
    }
  }, [foodId, lat, lon, foodRestaurantByIdData, dispatch])

  return (
    <>
      <RestaurantNavbar />

      <main className='h-fit flex flex-col items-center pt-[130px] sm:pt-[120px] lg:pt-[80px] px-4'>

        <div className='w-full max-w-[1260px] h-auto min-h-[120px] sm:min-h-[146px] flex items-end pb-4'>
          <div className='w-full h-fit flex flex-col gap-2'>
            <h1 className='text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-tight'>
              {data.title}
            </h1>

            <p className='text-[15px] sm:text-[18px] font-medium text-gray-700'>
              {data.description}
            </p>
          </div>
        </div>

        <div className='w-full max-w-[1260px] h-fit font-semibold flex flex-col items-center py-4 gap-3'>

          <div className='w-full h-auto flex gap-3 items-center text-[14px] text-gray-900 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-2'>

            <button className='h-[36px] shrink-0 rounded-[16px] flex justify-center items-center px-3 gap-2 border border-[#D9DADB]'>
              <span>Filter</span>
              <img className='h-5 w-5' src="/icons/filter.png" alt="" />
            </button>

            <button className='h-[36px] shrink-0 rounded-[16px] flex justify-center items-center px-3 gap-2 border border-[#D9DADB]'>
              <span>Sort By</span>
              <i className="fa-solid fa-angle-down"></i>
            </button>

            <button className='h-[36px] shrink-0 rounded-[16px] flex justify-center items-center px-3 gap-2 border border-[#D9DADB]'>
              <span>Veg/Non-Veg</span>
              <i className="fa-solid fa-angle-down"></i>
            </button>

            <button className='h-[36px] shrink-0 rounded-[16px] flex justify-center items-center px-3 gap-2 border border-[#D9DADB]'>
              <span>Ratings</span>
              <i className="fa-solid fa-angle-down"></i>
            </button>

            <button className='h-[36px] shrink-0 rounded-[16px] flex justify-center items-center px-3 gap-2 border border-[#D9DADB]'>
              <span>Delivery Time</span>
              <i className="fa-solid fa-angle-down"></i>
            </button>

            <button className='h-[36px] shrink-0 rounded-[16px] flex justify-center items-center px-3 gap-2 border border-[#D9DADB]'>
              <span>Cost For Two</span>
              <i className="fa-solid fa-angle-down"></i>
            </button>

          </div>

          <div className='w-full h-auto'>
            <h3 className='text-[20px] sm:text-[24px] font-bold'>
              {data.restaurantexplore}
            </h3>
          </div>

          <div className='w-full h-fit grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center gap-6'>
            {data?.cards?.map((item, index) => {
              return <RestaurantCard key={index} data={item} />
            })}
          </div>

        </div>
      </main>
    </>
  )
}

export default RestaurantHavingFoodCategory