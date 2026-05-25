import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import itemsReducer from './itemsSlice'
import uiReducer from './uiSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    items: itemsReducer,
    ui: uiReducer,
  },
})

export default store
