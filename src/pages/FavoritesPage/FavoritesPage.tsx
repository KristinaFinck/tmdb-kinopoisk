import {useSelector } from 'react-redux'
import type {RootState} from "../../app/store.ts";
import {FavoriteMovie} from "../../components/FavoriteMovie/FavoriteMovie.tsx";

export const FavoritesPage = () => {

    const favoriteIds = useSelector((state: RootState) => state.favorites.favoriteIds)

    return (
        <>
            {favoriteIds.map(id => (<FavoriteMovie key={id} movieId={id} />))}
        </>
    )
}