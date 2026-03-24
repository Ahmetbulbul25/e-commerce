import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  productList: [],
  categories: [],
  total: 0,
  fetchState: 'NOT_FETCHED', 
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProductList: (state, action) => {
      state.productList = action.payload;
    },
    setCategories: (state, action) => {
      state.categories = action.payload;
    },
    setTotal: (state, action) => {
      state.total = action.payload;
    },
    setFetchState: (state, action) => {
      state.fetchState = action.payload;
    }
  }
});

export const { setProductList, setCategories, setTotal, setFetchState } = productSlice.actions;
export default productSlice.reducer;