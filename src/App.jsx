import React, { useEffect } from 'react'
import LandingPage from './Components/LandingPage/LandingPage'
import { Routes,Route } from 'react-router-dom'
import Restaurant from './Components/RestaurantPage/Restaurant'
import { useDispatch } from 'react-redux'
import { getLocationThunk } from './Utils/LocationSlice'
import RestaurantHavingFoodCategory from './Components/RestaurantPage/FoodItemRestaurant/RestaurantHavingFoodCategory'
import RestaurantMenu from './Components/RestaurantPage/FoodItemRestaurant/menu/RestaurantMenu'

function App() {
  const dispatch=useDispatch()

  useEffect(()=>{
    dispatch(getLocationThunk())
  },[location])
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />}></Route>
       
        <Route path="/restaurant" element={<Restaurant />} />
        <Route path="/restaurant/:foodId" element={<RestaurantHavingFoodCategory/>}></Route>
        <Route path='/restaurant/menu/:menuId' element={<RestaurantMenu />}></Route>
      </Routes>
      
    </div>
  )
}

export default App
