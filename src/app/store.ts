import {favoriteReducer} from "../features/favorites/favoritesSlice.ts";
import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import {baseApi} from "./api/baseApi.ts";
import {getFavorites, saveFavorites} from "../common/utils/LocalStorage.ts";



export const store = configureStore({
    reducer: {
        [baseApi.reducerPath]: baseApi.reducer,
        favorite: favoriteReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(baseApi.middleware),
})

setupListeners(store.dispatch)
let prevFavorites = store.getState().favorite.favoriteMovies
store.subscribe(() => {
    const currentFavorites = store.getState().favorite.favoriteMovies
    if(prevFavorites !== currentFavorites){
saveFavorites(currentFavorites)
        prevFavorites = currentFavorites
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
