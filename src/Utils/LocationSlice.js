import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getLocationThunk=createAsyncThunk("location-Thunk",async()=>{
    const data=await new Promise((resolve,reject)=>{
        navigator.geolocation.getCurrentPosition((position)=>{
            resolve({
                lat:position.coords.latitude,
                lon:position.coords.longitude
            })
            
        },(error)=>{
        reject(error)
    })
        
    })
    
    
    if(data.lat){
        try{
            const res=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${data.lat}&lon=${data.lon}&format=json`)
    const apiRes=await res.json()
    data.location=apiRes.display_name
    
    return data
        }
        catch (err) {
            return {
                ...data,
                location: "Error fetching location"
        }
        
        }
    }
})


const locationSlice=createSlice({
    name:"location",
    initialState:{
        loading:false,
        data:{},
        error:null
    },
    reducers:{},
    extraReducers:(buider)=>{
        buider
        .addCase(getLocationThunk.pending,(state,action)=>{
            return {
                ...state,
                loading:true
            }
        })
        .addCase(getLocationThunk.fulfilled,(state,action)=>{
            return {
                ...state,
                loading:false,
                data:action.payload
            }
        })
        .addCase(getLocationThunk.rejected,(state,action)=>{
            return {
                ...state,
                loading:false,
                error:action.payload
            }
        })
    }
})

export default locationSlice.reducer