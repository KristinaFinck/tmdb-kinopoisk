import {useGetMoviesByCategoryQuery} from "../../services/moviesApi.ts";
import {WelcomeSection} from "./WelcomeSection/WelcomeSection.tsx";
import {MovieSection} from "../../components/MovieSection/MovieSection.tsx"

export const MainPage = () => {

    const {
        data: popularMoviesData,
        isLoading: isPopularMoviesLoading,
        error: popularMoviesError
    } = useGetMoviesByCategoryQuery('popular')

    const {
        data: topRatedMoviesData,
        isLoading: isTopRatedMoviesLoading,
        error: topRatedMoviesError
    } = useGetMoviesByCategoryQuery('top_rated')

    const {
        data: upcomingMoviesData,
        isLoading: isUpcomingMoviesLading,
        error: upcomingMoviesError
    } = useGetMoviesByCategoryQuery('upcoming')

    const {
        data: nowPlayingMoviesData,
        isLoading: isNowPlayingMoviesLoading,
        error: nowPlayingMoviesError
    } = useGetMoviesByCategoryQuery('now_playing')

    if (isPopularMoviesLoading) {
        return <h1>Загрузка фильмов...</h1>
    }
    if (popularMoviesError) {
        return <h1> Не удалось загрузить фильмы </h1>
    }

    return (
        <>
            <WelcomeSection movies={popularMoviesData?.results ?? []}/>
            {/* ?? uses a default value only if the left operand is null or undefined */}
            <MovieSection movies={popularMoviesData?.results ?? []} title={"Popular Movies"} category={'popular'}/>
            <MovieSection movies={topRatedMoviesData?.results ?? []} title={"Top Rated Movies"} category={'top_rated'}/>
            <MovieSection movies={upcomingMoviesData?.results ?? []} title={"Upcoming Movies"} category={'upcoming'}/>
            <MovieSection movies={nowPlayingMoviesData?.results?? []} title={"Now Playing Movies"} category={'now_playing'}/>
        </>
    )
}