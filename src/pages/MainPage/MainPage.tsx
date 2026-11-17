import {useGetPopularMoviesQuery} from "../../services/moviesApi.ts";
import {MovieCard} from "../../components/ MovieCard/MovieCard.tsx";

export const MainPage = () => {

    const {data, isLoading, error} = useGetPopularMoviesQuery()
    if (isLoading) {
        return <h1>Загрузка фильмов...</h1>
    }
    if(error) {
        return <h1> Не удалось загрузить фильмы </h1>
    }

    return (
        <>
       <h1> Фильмы: </h1>
            {data?.results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
                ))}
        </>
    )
}