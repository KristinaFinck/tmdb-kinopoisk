import {favoritesReducer} from "../features/favorites/favoritesSlice.ts";
import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import {baseApi} from "./api/baseApi.ts";



export const store = configureStore({
    reducer: {
        [baseApi.reducerPath]: baseApi.reducer,
        favorites: favoritesReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(baseApi.middleware),
})

setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
