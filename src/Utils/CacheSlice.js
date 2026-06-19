import { createSlice } from "@reduxjs/toolkit";

const cacheSlice=createSlice({
    name:"cache",
    initialState:{},
    reducers:{
        addHomeCacheData:(state,action)=>{
            return {
                ...state,
                home:action.payload
            }
        },
        addfoodRestaurantById:(state,action)=>{
            return{
                ...state,
                [`${action.payload.id}`]:action.payload.data
            }
        }
    }
})

export default cacheSlice.reducer
export const{addHomeCacheData,addfoodRestaurantById}=cacheSlice.actions