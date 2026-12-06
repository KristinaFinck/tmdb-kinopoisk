import {useSearchParams} from "react-router-dom";
import {useSearchMoviesQuery} from "../../services/moviesApi.ts";

export const SearchPage = () => {
    const [searchParams] = useSearchParams()
    const movieSearchTitle = searchParams.get('query') ?? ''
    const {data} = useSearchMoviesQuery(movieSearchTitle, {
        skip: !movieSearchTitle.trim()
    })
    console.log(data)
    return <h1>Search Page</h1>
}
