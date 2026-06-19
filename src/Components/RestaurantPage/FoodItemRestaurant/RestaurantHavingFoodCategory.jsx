import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import RestaurantNavbar from '../RestaurantNavbar'
import RestaurantCard from '../RestaurantCard'
import { addfoodRestaurantById } from '../../../Utils/CacheSlice'

function RestaurantHavingFoodCategory() {

  const {foodId}=useParams()
 
  const {lat,lon}=useSelector(store=>store.location.data)
  
  const [data,setData]=useState({})

  const foodRestaurantByIdData=useSelector(store=>store.cache[`${foodId}`])
  
  const dispatch=useDispatch()

  
  useEffect(()=>{

    if(foodRestaurantByIdData)
    {
      setData(foodRestaurantByIdData)
    }
    else{
        if(lat || lon)
    { 
      // fetch(`https://www.swiggy.com/mapi/restaurants/list/v5?lat=${lat}&lng=${lon}&collection=${id}&tags=layout_CCS_CholeBhature&sortBy=&filters=&type=rcv2&carousel=true&third_party_vendor=1`)
      
      fetch(`https://www.swiggy.com/dapi/restaurants/list/v5?lat=${lat}&lng=${lon}&collection=${foodId}&tags=layout_CCS_Rolls&sortBy=&filters=&type=rcv2&offset=0&page_type=null`)
        .then(res=>res.json())
        .then(apiData=>{
          
          const finalData={
            title:apiData.data?.cards[0]?.card?.card?.title,
            description:apiData.data?.cards[0]?.card?.card?.description,
            restaurantexplore:apiData.data?.cards[2]?.card?.card?.gridElements?.infoWithStyle?.text,
            cards:apiData.data?.cards?.slice(3)?.map(item=>{
              return item.card.card.info
            })
          }
          setData(finalData)
          dispatch(addfoodRestaurantById({foodId,data:finalData}))
          
        })
        } 
    }
 console.log(data.cards)


},[foodId,lat,lon,foodRestaurantByIdData, dispatch])

  return (
    <>
     
        <RestaurantNavbar/>

        <main className='h-fit flex flex-col items-center pt-[80px]'>

          <div className='w-[1260px] h-[146px] flex items-end p-[0px_0px_8px_16px]'>
            <div className=' w-fit h-[77px] flex flex-col gap-[8px] '>
              <h1 className=' text-[40px] font-bold leading-[48px]'>{data.title}</h1>
              <p className='w-fit  text-[18px] font-[500] text'>{data.description}</p>
            </div>
          </div>

          <div  className=' w-[1260px] h-fit font-semibold  flex flex-col items-center p-[16px] gap-1'>
            <div className=' w-full h-[44px] flex gap-3 items-center text-[14px] text-gray-900'>
              <button className='h-[36px] rounded-[16px] flex justify-center items-center px-2 gap-2 border border-[#D9DADB]'>
                <span className='h-fit w-fit'>Filter</span> 
                <img className='h-5 w-5  ' src="/icons/filter.png" alt="" />
              </button>
              <button className=' rounded-[16px] h-[36px] flex justify-center items-center px-2 gap-2 border border-[#D9DADB]'> 
                <span className='h-fit w-fit '>Sort By </span>   
                <i className="fa-solid fa-angle-down "></i>
              </button>
              <button className=' rounded-[16px] h-[36px] flex justify-center items-center px-2 gap-2 border border-[#D9DADB]'> 
                <span className='h-fit w-fit '>Veg/Non-Veg </span>  
                <i className="fa-solid fa-angle-down "></i> 
              </button>
              <button className=' rounded-[16px] h-[36px] flex justify-center items-center px-2 gap-2 border border-[#D9DADB]'> 
                <span className='h-fit w-fit '>Ratings </span>  
                <i className="fa-solid fa-angle-down "></i>  
              </button>
              <button className=' rounded-[16px] h-[36px] flex justify-center items-center px-2 gap-2 border border-[#D9DADB]'> 
                <span className='h-fit w-fit '>Delivery Time </span>  
                <i className="fa-solid fa-angle-down "></i>  
              </button>
              <button className=' rounded-[16px] h-[36px] flex justify-center items-center px-2 gap-2 border border-[#D9DADB]'> 
                <span className='h-fit w-fit '>Cost For Two </span>  
                <i className="fa-solid fa-angle-down "></i>  
              </button>
            </div>

            <div className='w-full h-[50px]'>
              <h3 className='text-[24px] font-bold'>{data.restaurantexplore}</h3>
            </div>
            
            <div className='w-full h-fit grid grid-cols-4 grid-flow-row justify-items-center gap-2'>
              
              {data?.cards?.map((item,index)=>{
                return <RestaurantCard key={index} data={item}/>
              })}

            </div>

          </div>
        </main>
    
    </>
  )
}

export default RestaurantHavingFoodCategory
