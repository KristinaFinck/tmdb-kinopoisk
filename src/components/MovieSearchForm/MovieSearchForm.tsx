import {useEffect, useState} from "react";
import {createSearchParams, useNavigate} from "react-router-dom";
import {PATH} from "../../common";
import {useSearchParams} from "react-router-dom";

export const MovieSearchForm = () => {

const [searchParams, setSearchParams]  = useSearchParams()
    const movieSearchTitle = (searchParams.get('query') ?? '').trim()
    const[inputValue, setInputValue] = useState(movieSearchTitle)
    const navigate = useNavigate()
    const searchParamsFromURL = createSearchParams(
        {
            query: inputValue
        }
    )

    useEffect(() => {
        setInputValue(movieSearchTitle)
    }, [movieSearchTitle])

    return(
            <form onSubmit={e => {e.preventDefault()
                navigate({
                    pathname: PATH.SEARCH,
                    search: searchParamsFromURL.toString()
                })
            }}>
                <input
                    value={inputValue}
                    onChange={e => {
                        const value = e.currentTarget.value
                             setInputValue(value)
                        if(!value) {
                            setSearchParams({})}
                    }}
                    type="search"
                    name="title"
                    placeholder="Enter a movie title"
                />
                <button type="submit"
                        disabled={!inputValue.trim()}>Search</button>

            </form>
    )
}