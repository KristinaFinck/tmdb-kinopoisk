import { useDispatch, useSelector } from 'react-redux'
import {addFavorite, removeFavoriteById} from "../../features/favorites/favoritesSlice.ts";
import type {RootState} from "../../app/store.ts";
import type {MovieType} from "../../schemas/movie.schema.ts";

type FavoriteButtonProps = {
    movie: MovieType
}

export const FavoriteButton = (props: FavoriteButtonProps) => {

    const dispatch = useDispatch()
    const favorites = useSelector((state: RootState) => state.favorite.favoriteMovies)
    // First favorites is the Redux slice key,
// second favorites is the array of favorite movies
    const isMovieInFavorites = favorites.some( favorite => props.movie.id === favorite.id )
    // Check if the current movie is already in favorites by comparing IDs
   const  handleFavoriteClick = () => {
        if(isMovieInFavorites) {
            dispatch(removeFavoriteById(props.movie.id))
        }else {
        dispatch(addFavorite(props.movie))
    }}
    return (
        <button
        onClick={handleFavoriteClick}>
            {isMovieInFavorites? "в избранном" :  "в избранное" }
        </button>
    )
}