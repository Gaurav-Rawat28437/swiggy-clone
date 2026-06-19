import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState:{ id:"", item:[] },
    reducers: {
        addToCart: (state, action) => {

            let itemId = action.payload.foodItem.itemId
            let existingId = state.cart.find((i) => {
                return i.itemId == itemId
            })

            if (existingId) {
                let newData = state.item.map((d) => {

                    if (d.itemId == itemId) {
                        return { ...d, quantity: d.quantity + 1 }
                    }
                    else {
                        return d
                    }
                })

                return {
                    id : action.payload.id,
                    item : newData
                }

            }
            else {

                return {
                    id: action.payload.id,
                    item: [...state, { ...action.payload.foodItem, quantity: 1 }]
                }
            }
        }



    }

})

export default cartSlice.reducer
export const{ clearCart, addToCart} = cartSlice.actions