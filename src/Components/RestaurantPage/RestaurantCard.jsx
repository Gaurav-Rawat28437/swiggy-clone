import React from 'react'
import { useNavigate } from 'react-router-dom'

function RestaurantCard({data,size}) {
    const CDNRestaurantImg=import.meta.env.VITE_CDN_RESTAURENT_IMG
   
    const {cloudinaryImageId,name,avgRating,areaName,cuisines,sla}=data
    const {slaString}=sla

    const navigate=useNavigate()
   
  
  return (
    <div 
      onClick={()=>{
        const id=data.id
        navigate(`/restaurant/menu/${id}`)}}
      className={'flex  item gap-2  cursor-pointer transition-transform duration-300 hover:scale-90 '+ (size=="large"?'w-[273px] h-[286px]':size=="small"?"w-[250px] h-[286px]":"w-[273px] h-[286px]")}>
      <div className='h-fit w-full flex flex-col '>
        
                <div className='w-full h-[182px] relative  z-0 '>
                    <img className=' w-full h-full object-cover rounded-[15px] ' src={CDNRestaurantImg+cloudinaryImageId} alt="" />
                    <div className="w-full absolute z-0 h-13 bottom-0 left-0 w-[259px] pl-2 pt-2 bg-gradient-to-t from-black/100 to-transparent rounded-b-lg text-[20px] font-bold truncate text-white">
                      {[data.aggregatedDiscountInfoV3?.header,data.aggregatedDiscountInfoV3?.subHeader].filter(Boolean).join(" ")}
                    </div>
                </div>
                <div className='flex flex-col  pl-4 '>
                    <h1 className='text-[18px] font-bold truncate'>{name}</h1>
                    <div className='flex gap-1'>
                      <img className='h-[17px] w-[17px]' src="/icons/starRating.svg" alt="" />
                      <div className='flex gap-1 leading-4'>
                       <span className='text-[16px] font-semibold'>{avgRating}</span>
                       <span>&#8226;</span>
                       <span className='text-[16px] font-bold'>{slaString}</span>
                      </div> 
                    </div>
                </div>
                <div className=' truncate  pl-4 text-[#02060c99] font-semibold'>
                    <p className='truncate'>{cuisines.join(",")}</p>
                    <p>{areaName}</p>
                </div>
      </div>
    </div>
  )
}

export default RestaurantCard
