import {useGetMovieByIdQuery} from "../../services/moviesApi.ts";
import {MovieCard} from "../ MovieCard/MovieCard.tsx";

type FavoriteMovieProps = {
    movieId: number
}
export const FavoriteMovie = (props: FavoriteMovieProps) => {
    // В favoritesSlice хранятся только ID избранных фильмов.
// По ID запрашиваем полные данные фильма через RTK Query.
    const {data, isLoading, error} = useGetMovieByIdQuery(props.movieId)
    if(isLoading) {
        return <h1>Загрузка фильмов...</h1>
    }
    if(error) {
        return <h1> Не удалось загрузить фильмы </h1>
    }
    if(!data) {
        return <div>
             Нет данных о фильме
        </div>

    }
    return (
    <>
        {/* movie — имя пропса, объявленное в MovieCardProps.
         data — значение, которое передаём в этот пропс.
         Слева — что ожидает дочерний компонент. Справа — что ему передаёт родительский.
          */}

       <MovieCard movie={data} />
    </>
    )}