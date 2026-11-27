import {useSelector } from 'react-redux'
import type {RootState} from "../../app/store.ts";
import {MovieCard} from "../../components/ MovieCard/MovieCard.tsx";

export const FavoritesPage = () => {

    const favoritesMovies = useSelector((state: RootState) => state.favorite.favoriteMovies)
   if(favoritesMovies.length === 0){
       return <h1> У вас пока нет избранных фильмов</h1>
   }
    return (
        <>
            { favoritesMovies.map(el => (<MovieCard key={el.id} movie={el} />))}
        </>
    )
}