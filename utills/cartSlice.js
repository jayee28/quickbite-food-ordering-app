import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:'cart',
    initialState:{
        addedItems:["rice","dal","chicken"],
    },
    reducers:{
        addItems:(state,action)=>{
            state.addedItems.push(action.payload)
        },
        removeItems:(state,action)=>{
            state.addedItems = state.addedItems.filter((item)=>item.id !== action.payload)
        },
        clearCart:(state)=>{
            state.addedItems = []
        }
    }

})
export const {addItems,removeItems,clearCart} = cartSlice.actions;
export default cartSlice.reducer;