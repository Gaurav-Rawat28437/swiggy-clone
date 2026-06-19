import React from 'react'
import { useSelector } from 'react-redux'

function AccordionCards({ item, resId, foodImg }) {
  const rating = Number(item.ratings.aggregatedRating.rating || 0)

  const existingId = useSelector(store => store.itemcart.id)

  function addToCart() {

  }

  return (
    <div>

      <hr className='w-full mx-auto border-[#c4c4c4]' />

      <div className='min-h-[172px] w-full flex flex-col sm:flex-row justify-between gap-4 sm:gap-6 py-4'>

        <div className='w-full sm:flex-1 flex flex-col'>

          <div>

            {item.isVeg ? (
              <img className='h-[17px] w-[20px]' src="/icons/veg_icon.png" alt="" />
            ) : (
              <img className='h-[17px] w-[20px]' src="/icons/nonveg_icon.png" alt="" />
            )}

            <h4 className='text-[#3c3e3f] font-bold text-[16px] sm:text-[18px] mt-1'>
              {item.name}
            </h4>

            <p className='font-semibold text-[14px] sm:text-[16px]'>
              ₹{(item.price || item.defaultPrice) / 100}
            </p>

            {rating ? (
              <div
                className={`h-fit w-fit flex items-center ${
                  rating >= 4
                    ? "text-[#116649]"
                    : rating >= 3
                    ? "text-[#E6A408]"
                    : "text-red-500"
                }`}
              >
                <i className="fa fa-star text-[10px]" aria-hidden="true"></i>

                <span className='text-[14px] font-bold'>
                  {rating}
                </span>

                <span className='text-[14px] font-semibold text-[#717477]'>
                  ({item.ratings.aggregatedRating.ratingCountV2})
                </span>
              </div>
            ) : ""}

            <div className='w-full line-clamp-3 text-[13px] sm:text-[15px] text-gray-600 mt-1'>
              {item.description}
            </div>

          </div>

        </div>

        <div className='w-full sm:w-[156px] flex justify-center sm:block'>

          <div className='h-[144px] w-[156px] relative'>

            {item.imageId ? (
              <img
                className='h-full w-full object-cover rounded-xl'
                src={`${foodImg}${item.imageId}`}
                alt=""
              />
            ) : (
              <button
                onClick={() => {
                  console.log("Ok")
                }}
                className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white h-[38px] w-[120px] rounded-[10px] border border-[#717477] text-[20px] font-bold text-[#1BA672]'
              >
                ADD
              </button>
            )}

            {item.imageId && (
              <button
                onClick={() => {
                  console.log(item)
                }}
                className='absolute bottom-[-12px] left-1/2 -translate-x-1/2 bg-white h-[38px] w-[120px] rounded-[10px] border border-[#717477] text-[20px] font-bold text-[#1BA672]'
              >
                ADD
              </button>
            )}

          </div>

        </div>

      </div>
    </div>
  )
}

export default AccordionCards