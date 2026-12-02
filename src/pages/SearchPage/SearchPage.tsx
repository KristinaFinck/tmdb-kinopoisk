import {useSearchParams} from "react-router-dom";

export const SearchPage = () => {
    const [searchParams] = useSearchParams()
    const movieSearchTitle = searchParams.get('query')
    return <h1>Search Page</h1>
}
