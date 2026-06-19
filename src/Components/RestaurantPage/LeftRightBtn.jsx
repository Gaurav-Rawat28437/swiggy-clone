import React from 'react'

function LeftRightBtn() {
  return (
    <div className='flex gap-2 mr-[15px]'>
          <button className='h-[34px] w-[32px] rounded-full bg-[#D9DADB]'>
            <i className='fa-solid fa-arrow-left'></i>
          </button>

          <button className='h-[34px] w-[32px] rounded-full bg-[#D9DADB]'>
            <i className='fa-solid fa-arrow-right'></i>
          </button>
    </div>
  )
}

export default LeftRightBtn
