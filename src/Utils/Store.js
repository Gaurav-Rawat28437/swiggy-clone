import { configureStore } from "@reduxjs/toolkit";
import locationSliceReducer from "../Utils/LocationSlice"
import cacheSliceReducer from "../Utils/CacheSlice"
import cartSliceReducer from "./CartSlice";


const Store=configureStore({
    reducer:{
        location:locationSliceReducer,
        cache:cacheSliceReducer,
        itemcart:cartSliceReducer
    }
})

export default Store