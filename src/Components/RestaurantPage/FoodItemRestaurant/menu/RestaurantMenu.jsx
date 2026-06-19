import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { data, useParams } from 'react-router-dom'
import RestaurantNavbar from '../../RestaurantNavbar'
import Loader from '../../Loader'
import Acccordion from './Acccordion'


function RestaurantMenu() {
    const { menuId } = useParams()
    const { lat, lon } = useSelector(store => store.location?.data)
    const [menuData, setMenuData] = useState({})


    useEffect(() => {
        if (lat || lon || menuId) {
            fetch(`https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=${lat}&lng=${lon}&restaurantId=${menuId}&submitAction=ENTER`)
                .then(res => res.json())
                .then(data => {
                   console.log(data)

                    const infoData = data.data?.cards?.filter(item => item.card?.card?.info)[0]?.card?.card?.info
                    const length = data.data?.cards?.length
                    const regularCardsLength = data.data?.cards[length - 1]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.length
                    const finalData = {
                        title: data.data?.cards[2]?.card?.card?.info?.name,

                        info: {
                            name: infoData?.name,
                            cityName: infoData?.city,
                            cuisines: infoData?.cuisines?.join(" "),
                            avgRating: infoData?.avgRatingString,
                            areaName: infoData?.areaName,
                            totalRatings: infoData?.totalRatingsString,
                            costForTwoMessage: infoData?.costForTwoMessage,
                            minMaxDeliveryTime: infoData?.sla.slaString?.toLowerCase()
                        },
                        cards: data.data?.cards[length - 1]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.slice(1, regularCardsLength - 2)?.map(item => item.card.card)

                    }
                    
                    setMenuData(finalData)
                })
        }
    }, [lat, lon, menuId])

   
    return (<>
        <RestaurantNavbar />

        {!menuData.title ? (
            <div>
                <Loader />
            </div>
        ) : (
            <main className='h-fit w-full mt-[80px] flex justify-center'>
                <div className="h-fit w-[800px]  mt-3">
                    <div className='h-[30px] w-[700px] flex gap-1 text-[10px] font-bold text-[#5e5f61cc] items-end'>
                        <span className='hover:text-[#3E3E51] cursor-pointer'>Home</span>
                        <span>/</span>
                        <span className='hover:text-[#3E3E51] cursor-pointer'>{menuData.info.cityName}</span>
                        <span>/</span>
                        <span className='text-[#3E3E51]' >{menuData.title}</span>
                    </div>



                    <div className='mx-auto w-full h-[71px] flex items-center'>
                        <h3 className='h-[34px] ml-[15px] text-[28px] font-bold'>{menuData.info.name}</h3>
                    </div>

                    <div className='w-full h-[172px] flex mt-[8px]  bg-gradient-to-t from-[black]/30 to-transparent rounded-4xl '>
                        <div className=' bg-white border-[1px] border-[#C4C4C4]  w-[768px] h-[156px] flex  flex-col justify-center font-bold gap-[5px] ml-3  rounded-2xl -tracking-[1px]'>
                            <p className=' flex items-center gap-1 text-[16px] ml-[17px]'>
                                <img className='h-[20px] w-[20px]' src="/icons/starRating.svg" alt="" />
                                <span>{menuData.info.avgRating} ({menuData.info.totalRatings})</span>
                                <span>•</span>
                                <span>{menuData.info.costForTwoMessage}</span>
                            </p>
                            <p className=' text-[14px] underline text-orange-600 ml-[17px]'>{menuData.info.cuisines}</p>
                            <div className=' flex gap-2 text-[14px] ml-[17px]'>
                                <div className=' flex flex-col items-center justify-center'>
                                    <div className="w-[7px] h-[6px] bg-[#C4C4C4] rounded-full"></div>

                                    <div className="w-[1px] h-5 bg-[#C4C4C4]"></div>

                                    <div className="w-[7px] h-[6px] bg-[#C4C4C4] rounded-full"></div>
                                </div>
                                <div className=' flex flex-col gap-1'>
                                    <div className='flex gap-3'>
                                        <span>Outlet</span>
                                        <span className='font-semibold text-[#717477]'>{menuData.info.areaName}</span>
                                    </div>
                                    <p>{menuData.info.minMaxDeliveryTime}</p>
                                </div>

                            </div>
                            <hr className='w-full border-[#C4C4C4]' />

                        </div>

                    </div>

                    <div className='w-[768px] h-fit mx-auto mt-[16px] pt-[3px]'>
                        <h4 className='py-[16px] w-full text-[22px] font-bold'>Deals for you</h4>
                        <div className='w-full h-[76px] grid grid-flow-col grid-rows-1 overflow-x-scroll shrink-0 [scrollbar-width:none]'>

                            {Array.from({ length: 4 }).map((item, index) => {
                                return (
                                    <div key={index} className='min-w-[344px] h-[76px] shrink-0 flex items-center'>
                                        <div className='w-[328px] h-full shrink-0 font-bold text-[14px] flex items-center pl-[14px] gap-[12px] border border-[#C4C4C4] rounded-2xl'>
                                            <img className='h-[48px] w-[48px] object-contain' src="/save_X_2.png" alt="" />
                                            <div className=''>
                                                <p className='font-extrabold text-[14px]'>Extra ₹50 Off</p>
                                                <p className='font-bold text-[#717477] text-[12px] '>NO CODE REQUIRED | ABOVE ₹299</p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}

                        </div>
                    </div>

                    <div className=' h-[71px] w-full flex justify-center pt-[36px]'>
                        <img className='h-[23px] w-[30px]' src="/menu_text_sides_image.png" alt="" />
                        <h5 className='h-fit w-fit tracking-[3px] text-[12px] text-[#5D6063] font-bold'>MENU</h5>
                        <img className='h-[23px] w-[30px] scale-x-[-1]' src="/menu_text_sides_image.png" alt="" />
                    </div>

                    <div className='h-[48px] w-[768px] mx-auto flex justify-center items-center relative bg-[#DEDEE6] rounded-[10px]'>
                        <h5 className='font-semibold tracking-tight text-[#5D6063]'>Search for dishes</h5>
                        <i className="fa-solid fa-magnifying-glass absolute top-auto right-2 "></i>
                    </div>

                    <div className='w-full h-[61px] pl-[13px] mt-[20px] flex gap-1 text-[14px] font-semibold '>

                        <button className='border h-fit w-fit flex items-center justify-center gap-1 rounded-[20px] px-[13px] py-[6px] border border-[#b5b5bb]'>
                            <img className='h-[17px] w-[17px]' src="/veg_logo.png" alt="" />
                            <span className='text-[#0C7266]'>Pure Veg</span>
                        </button>
                        <button className='border h-fit w-fit rounded-[20px] px-[13px] py-[6px] border border-[#b5b5bb]'>Bestseller</button>

                    </div>

                    <hr className='w-[768px] mx-auto border-[#C4C4C4]' />


                    {/* //drop-down// */}

                    {menuData?.cards?.map((item, index) => {
                        return (
                            <div key={index} className='h-fit w-full flex flex-col justify-between'>

                                <Acccordion data={item}  titleFont={"big"} resId={menuId}/>
                                <div className='min-h-[16px] w-full bg-[#C4C4C4]'></div>

                            </div>) 
                    })}
                    








                </div>
            </main>
        )}


    </>
    )
}

export default RestaurantMenu
