import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:"mycart",
    initialState:{
        cart:[],
    },
    reducers:{
        addTocart:(state,action)=>{
            state.cart.push(action.payload);
        },
        clearCart:(state)=>{
            state.cart=[];
        }
    }
});

export const{addTocart,clearCart} = cartSlice.actions;
export default cartSlice.reducer;