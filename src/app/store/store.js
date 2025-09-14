import { configureStore } from '@reduxjs/toolkit'
import { authApi } from '../pages/auth/authApi'
import { productApi } from '../services/userApi'

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, productApi.middleware),
})
