import { createSlice, type PayloadAction  } from '@reduxjs/toolkit'
import type {MovieType} from "../../schemas/movie.schema.ts";

const initialState = {
    favorites: [] as MovieType []
}

const favoriteSlice = createSlice ({
    name: 'favorites',
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<MovieType>) => {
            const isFavorite = state.favorites.some(favorite => favorite.id === action.payload.id)
            if(!isFavorite) {
                 state.favorites.push(action.payload)
            }},
        removeFavoriteById: (state, action: PayloadAction<number>) => {
// Payload contains only the movie ID
               state.favorites =  state.favorites.filter(favorite => favorite.id !== action.payload)
            }
    }
})
export const { addFavorite, removeFavoriteById } = favoriteSlice.actions

export const  favoritesReducer = favoriteSlice.reducer