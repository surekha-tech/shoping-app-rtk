const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

const initialState = {
    productList:[],
    status:'idle',
    error:''
}

const productSlice = createSlice({
    name: 'product',
    initialState: initialState,
    // reducers: {
    //     fetchProducts : (state, action)=>{
    //         state.productList=action.payload
    //     }
    // }
    extraReducers: (builder) =>{
        builder.addCase(getProducts.pending, (state, action)=>{
            state.status='Loading'
        })
        .addCase(getProducts.fulfilled, (state, action)=>{
            state.productList = action.payload;
            state.status = 'idle'
        })
        .addCase(getProducts.rejected, (state, action)=>{
            state.status='error'
        })
    }
});

export const {fetchProducts} = productSlice.actions;
export default productSlice.reducer;


export const getProducts = createAsyncThunk('product/get', async() =>{
    const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        return data;
})
