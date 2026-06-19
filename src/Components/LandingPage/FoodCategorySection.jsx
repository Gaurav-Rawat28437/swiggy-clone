import React, { useState } from 'react'

function FoodCategorySection() {
  const [data] = useState([...Array(21)])

  return (
    <main className='w-full flex flex-col gap-6 sm:gap-8'>

      <div className='flex justify-between items-center gap-4'>

        <h3 className='text-[20px] sm:text-[24px] font-bold'>
          Order our best food options
        </h3>

        <div className='hidden sm:flex items-center gap-2'>

          <button className='h-[34px] w-[34px] rounded-full bg-[#D9DADB]'>
            <i className='text-[14px] text-black fa-solid fa-arrow-left'></i>
          </button>

          <button className='h-[34px] w-[34px] rounded-full bg-[#D9DADB]'>
            <i className='text-[14px] text-black fa-solid fa-arrow-right'></i>
          </button>

        </div>
      </div>

      <div className='w-full grid grid-flow-col grid-rows-2 auto-cols-[130px] sm:auto-cols-[160px] lg:auto-cols-[184px] gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>

        {data.map((item, index) => {
          return (
            <div
              key={index}
              className='h-[140px] sm:h-[170px] lg:h-[180px] bg-amber-400 rounded-xl flex-shrink-0'
            >
            </div>
          )
        })}

      </div>

    </main>
  )
}

export default FoodCategorySection