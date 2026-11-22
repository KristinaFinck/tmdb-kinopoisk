import { createSlice, type PayloadAction  } from '@reduxjs/toolkit'

const initialState = {
    favoriteIds: [] as number []
}

const favoriteSlice = createSlice ({
    name: 'favorites',
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<number>) => {
       if(!state.favoriteIds.includes(action.payload)){
            state.favoriteIds.push(action.payload)
        }},
        removeFavorite: (state, action: PayloadAction<number>) => {

               state.favoriteIds =  state.favoriteIds.filter(id => id !== action.payload)
            }
    }
})
export const { addFavorite, removeFavorite } = favoriteSlice.actions

export const  favoritesReducer = favoriteSlice.reducer