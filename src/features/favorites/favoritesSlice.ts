import { createSlice, type PayloadAction  } from '@reduxjs/toolkit'
import type {MovieType} from "../../schemas/movie.schema.ts";
import {getFavorites} from "../../common/utils/LocalStorage.ts";

const initialState = {
     favoriteMovies: getFavorites()
}

const favoriteSlice = createSlice ({
    name: 'favorites',
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<MovieType>) => {
            const isFavorite = state.favoriteMovies.some(favorite => favorite.id === action.payload.id)
            if(!isFavorite) {
                 state.favoriteMovies.push(action.payload)
            }},
        removeFavoriteById: (state, action: PayloadAction<number>) => {
// Payload contains only the movie ID
               state.favoriteMovies =  state.favoriteMovies.filter(favorite => favorite.id !== action.payload)
            }
    }
})
export const { addFavorite, removeFavoriteById } = favoriteSlice.actions

export const  favoriteReducer = favoriteSlice.reducer

// favorite	Раздел глобального состояния Redux
// favoriteMovies	Массив избранных фильмов
// favoriteSlice	Сам слайс
// favoriteReducer	Редьюсер слайса