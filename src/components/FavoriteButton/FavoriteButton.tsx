import { useDispatch, useSelector } from 'react-redux'
import {addFavorite, removeFavorite} from "../../features/favorites/favoritesSlice.ts";
import type {RootState} from "../../app/store.ts";

type FavoriteButtonProps = {
    movieId: number
}

export const FavoriteButton = (props: FavoriteButtonProps) => {

    const dispatch = useDispatch()
    const favoriteIds = useSelector((state: RootState) => state.favorites.favoriteIds)
    const isFavoriteFromStore = favoriteIds.includes(props.movieId)
   const  handleFavoriteClick = () => {
        if(isFavoriteFromStore) {
            dispatch(removeFavorite(props.movieId))
        }else {
        dispatch(addFavorite(props.movieId))
    }}
    return (
        <button
        onClick={handleFavoriteClick}>
            {isFavoriteFromStore? "в избранном" :  "в избранное" }
        </button>
    )
}