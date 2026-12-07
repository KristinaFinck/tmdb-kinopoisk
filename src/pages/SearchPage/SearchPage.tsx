import {useSearchParams} from "react-router-dom";
import {useSearchMoviesQuery} from "../../services/moviesApi.ts";
import {MovieCard} from "../../components/ MovieCard/MovieCard.tsx";

export const SearchPage = () => {
    const [searchParams] = useSearchParams()
    const movieSearchTitle = searchParams.get('query') ?? ''
    const {data} = useSearchMoviesQuery(movieSearchTitle, {
        skip: !movieSearchTitle.trim()
    })
    return (
    <>
        <h1>Search Page</h1>
        {
            data?.results.map(el => (
                <MovieCard key={el.id} movie={el} />
            ))
        }
    </>
    )
}
