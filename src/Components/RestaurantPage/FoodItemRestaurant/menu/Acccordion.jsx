import React, { useEffect, useState } from 'react'
import AccordionCards from './AccordionCards'

function Acccordion({ data, titleFont, resId }) {
  const foodImg = import.meta.env.VITE_CDN_ACCORDION_ITEM_IMG

  const [isOpen, setIsOpen] = useState(false)
  const [accordionData, setAccordionData] = useState({})

  useEffect(() => {
    const finalData = {
      title: data.title,
      category: data.categories,
      cardsItem: data.itemCards?.map(item => item.card.info)
    }

    setAccordionData(finalData)
  }, [data])

  return (
    <div className='w-full max-w-[768px] h-fit mx-auto'>

      <div
        onClick={() => setIsOpen(!isOpen)}
        className='w-full h-fit mx-auto my-5 flex justify-between items-center cursor-pointer gap-4'
      >

        <h4
          className={`font-semibold tracking-[-1px] ${
            titleFont === "small"
              ? "text-[15px] sm:text-[16px]"
              : "text-[17px] sm:text-[18px]"
          }`}
        >
          {accordionData.title} {accordionData.cardsItem ? `(${accordionData.cardsItem?.length})` : ""}
        </h4>

        {!accordionData.category && (
          <i className="fa-solid fa-angle-down"></i>
        )}

      </div>

      {accordionData.category && accordionData.category.map((item, index) => {
        return (
          <Acccordion
            key={index}
            data={item}
            titleFont={"small"}
            resId={resId}
          />
        )
      })}

      {isOpen && accordionData.cardsItem && accordionData.cardsItem.map((item, index) => {
        return (
          <AccordionCards
            key={index}
            item={item}
            resId={resId}
            foodImg={foodImg}
          />
        )
      })}

      <hr className='w-full mx-auto border-[#c4c4c4]' />

    </div>
  )
}

export default Acccordion