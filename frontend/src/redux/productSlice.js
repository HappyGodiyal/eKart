import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: 'product',
    initialState: {
        products: []
    },
    reducers: {
        //actions
        setProducts: (state, action) => {
            state.products = action.payload
        },
        setCart: (state, action) => {
            state.products = action.payload
        }
    }
})

export const { setProducts, setCart } = productSlice.actions
export default productSlice.reducer