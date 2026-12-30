import {useGetMoviesByCategoryQuery} from "../../services/moviesApi.ts";
import {WelcomeSection} from "./WelcomeSection/WelcomeSection.tsx";
import {MovieSection} from "../../components/MovieSection/MovieSection.tsx"

export const MainPage = () => {

    const {
        data: popularsMoviesData,
        isLoading: isPopularMoviesLoading,
        error: popularMoviesError
    } = useGetMoviesByCategoryQuery('popular')

    const {
        data: upcomingMoviesData,
        isLoading: upcomingMoviesoading,
        error: upcomingMoviesError
    } = useGetMoviesByCategoryQuery('upcoming')

    const {
        data:
            topRatedMoviesData,
        isLoading: isTopRatedMoviesLoading,
        error: topRatedMoviesError
    } = useGetMoviesByCategoryQuery('top_rated')

    if (isPopularMoviesLoading) {
        return <h1>Загрузка фильмов...</h1>
    }
    if (popularMoviesError) {
        return <h1> Не удалось загрузить фильмы </h1>
    }

    return (
        <>
            <WelcomeSection movies={popularsMoviesData?.results ?? []}/>
            {/* ?? uses a default value only if the left operand is null or undefined */}
            <h1> Фильмы: </h1>
            {/*{data?.results.map((movie) => (*/}
            {/*    <MovieCard key={movie.id} movie={movie} />*/}
            {/*    ))}*/}
            <MovieSection movies={popularsMoviesData?.results ?? []} title={"Popular Movies"}/>
            <MovieSection movies={topRatedMoviesData?.results ?? []} title={"Top Rated Movies"}/>
            <MovieSection movies={upcomingMoviesData?.results ?? []} title={"Upcoming Movies"}/>
        </>
    )
}