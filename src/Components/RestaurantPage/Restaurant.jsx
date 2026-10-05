import React, { useEffect, useState } from 'react'
import RestaurantNavbar from './RestaurantNavbar'
import FoodSuggestionItemList from './FoodSuggestionItemList'
import { useDispatch, useSelector } from 'react-redux'
import RestaurantSUggestionList from './RestaurantSUggestionList'
import Loader from './Loader'
import { addHomeCacheData } from '../../Utils/CacheSlice'

function Restaurant() {
  const location = useSelector((Store) => Store?.location)

  const [foodsuggestionData, setFoodSuggestionData] = useState({})
  const [restaurantsuggestionData, setRestaurantSuggestionData] = useState({})

  const homeCacheData = useSelector(Store => Store.cache.home)

  const dispatch = useDispatch()

  useEffect(() => {
    if (homeCacheData?.foodsuggestionData) {
      setFoodSuggestionData(homeCacheData.foodsuggestionData)
      setRestaurantSuggestionData(homeCacheData.restaurantsuggestionData)
    } else {
      if (location?.data?.lat) {
        fetch(`https://www.swiggy.com/dapi/restaurants/list/v5?lat=${location.data.lat}&lng=${location.data.lon}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`)
          .then(res => res.json())
          .then((data) => {
            
            const FoodData = {
              cards: data?.data?.cards?.[0]?.card?.card?.imageGridCards?.info || [],
              title: data?.data?.cards?.[0]?.card?.card?.header?.title || ""
            }

            setFoodSuggestionData(FoodData)

            const dataOfRestaurantSuggestionData =
              data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants?.map(item => {
                return item.info
              })

            const RestaurantData = {
              cards: dataOfRestaurantSuggestionData || [],
              title: data?.data?.cards?.[1]?.card?.card?.header?.title || ""
            }

            setRestaurantSuggestionData(RestaurantData)

            const finalHomeData = {
              foodsuggestionData: FoodData,
              restaurantsuggestionData: RestaurantData
            }
            console.log(finalHomeData)

            dispatch(addHomeCacheData(finalHomeData))
          })
      }
    }
  }, [location, homeCacheData, dispatch])

  return (
    <>
      <RestaurantNavbar />

      {foodsuggestionData?.title ? (
        <main className='w-full flex flex-col items-center gap-8 overflow-x-hidden pt-[130px] sm:pt-[120px] lg:pt-[100px]'>

          <FoodSuggestionItemList data={foodsuggestionData} />

          <hr className="max-w-[1057px] w-[calc(100%-32px)] border border-gray-300 my-2 sm:my-4" />

          <RestaurantSUggestionList Data={restaurantsuggestionData} size={"large"} />

          <hr className="max-w-[1057px] w-[calc(100%-32px)] border border-gray-300 my-2 sm:my-4" />

        </main>
      ) : (
        <Loader />
      )}
    </>
  )
}

export default Restaurant