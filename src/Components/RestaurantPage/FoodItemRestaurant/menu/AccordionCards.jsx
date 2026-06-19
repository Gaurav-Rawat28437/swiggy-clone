import React from 'react'
import { useSelector } from 'react-redux'

function AccordionCards({ item,resId ,foodImg }) {

    const rating = Number(item.ratings.aggregatedRating.rating || 0)
    const existingId=useSelector(store=>store.itemcart.id)


    function addToCart(){
        
    }

    return (
        <div>


            <hr className=' w-full mx-auto border-[#c4c4c4]' />

            <div className='h-[172px] w-full  flex justify-between items-center my-2'>
                <div className='h-full w-[552px]  flex flex-col pt-[10px]'>
                    <div>
                        {item.isVeg ? (
                            <img className='h-[17px] w-[20px]' src="/icons/veg_icon.png" alt="" />
                        ) : (
                            <img className='h-[17px] w-[20px]' src="/icons/nonveg_icon.png" alt="" />
                        )}

                        <h4 className='text-[#3c3e3f] font-bold text-[18px]'>{item.name}</h4>
                        <p className='font-semibold'>₹{(item.price || item.defaultPrice) / 100}</p>
                        {
                            rating ? (
                                <div className={` h-fit w-fit flex items-center ${rating >= 4
                                    ? "text-[#116649]"
                                    : rating >= 3
                                        ? "text-[#E6A408]"
                                        : "text-red-500"
                                    }`}>
                                    <i
                                        className="fa fa-star text-[10px]"
                                        aria-hidden="true"
                                    ></i> <span className='text-[14px] font-bold'>{rating}</span>
                                    <span className='text-[14px] font-semibold text-[#717477]'>({item.ratings.aggregatedRating.ratingCountV2})</span>
                                </div>
                            ) : ""
                        }
                        <div className='w-full line-clamp-3'>{item.description}</div>

                    </div>
                    <p></p>
                </div>
                <div className='h-full w-fit '>

                    <div className='h-[144px] w-[156px]  relative'>

                        {
                            item.imageId ? (
                                <img
                                    className='h-full w-full object-cover'
                                    src={`${foodImg}${item.imageId}`}
                                    alt=""
                                />
                            ) : (
                                <button
                                    onClick={() => {
                                        console.log("Ok")
                                    }}
                                    className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white h-[38px] w-[120px] rounded-[10px] border border-[#717477] text-[20px] font-bold text-[#1BA672]'>
                                    ADD
                                </button>
                            )
                        }

                        {
                            item.imageId && (
                                <button
                                    onClick={() => {
                                        console.log(item)
                                        
                                          }}
                                    className='absolute bottom-0 left-1/2 -translate-x-1/2 bg-white h-[38px] w-[120px] rounded-[10px] border border-[#717477] text-[20px] font-bold text-[#1BA672]'>
                                    ADD
                                </button>
                            )
                        }

                    </div>

                </div>
            </div>
        </div>
    )
}

export default AccordionCards
