import { configureStore } from '@reduxjs/toolkit';
import globalReducer from './reducers/globalReducer';
import productReducer from './reducers/productReducer';
import shoppingCartReducer from './reducers/shoppingCartReducer';

export const store = configureStore({
  reducer: {
    global: globalReducer,
    product: productReducer, 
    shoppingCart: shoppingCartReducer
  }
});