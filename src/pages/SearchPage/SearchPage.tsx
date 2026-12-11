import {useSearchParams} from "react-router-dom";
import {useSearchMoviesQuery} from "../../services/moviesApi.ts";
import {MovieCard} from "../../components/ MovieCard/MovieCard.tsx";
import {MovieSearchForm} from "../../components/MovieSearchForm/MovieSearchForm.tsx";

export const SearchPage = () => {
    const [searchParams] = useSearchParams()
    const movieSearchTitle = (searchParams.get('query') ?? '').trim()
    const {currentData, isSuccess} = useSearchMoviesQuery(movieSearchTitle, {
        skip: !movieSearchTitle
    })
    return (
    <>
        <MovieSearchForm />
        <h1>Search Page</h1>
        {!movieSearchTitle && <p>Enter a movie title to start searching </p>}
        {isSuccess && currentData?.results.length === 0
        && (
                <p>No matches found for "{movieSearchTitle}"</p>
            )}
        {
            currentData?.results.map(el => (
                <MovieCard key={el.id} movie={el} />
            ))

        }
    </>
    )
}
