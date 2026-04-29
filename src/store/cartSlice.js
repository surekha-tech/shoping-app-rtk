import { createSlice } from "@reduxjs/toolkit";

const initialState={
    cartData:[]
}

const cartSlice= createSlice({
    name:'cart',
    initialState: initialState,
    reducers:{
        add:(state, action)=>{
            state.cartData.push(action.payload)
        },
        deleteProduct:(state, action)=>{
            const id = action.payload;
            state.cartData = state.cartData.filter((product)=> product.id != id )
        }
    }
})
export const {add, deleteProduct } = cartSlice.actions;
export default cartSlice.reducer;
