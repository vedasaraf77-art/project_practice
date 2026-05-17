import { configureStore } from '@reduxjs/toolkit';
import { registerApi } from '../api/registerApi';

export const store = configureStore({
  reducer: {
   
    [registerApi.reducerPath]: registerApi.reducer,
  },

  
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(registerApi.middleware),
});

export default store;