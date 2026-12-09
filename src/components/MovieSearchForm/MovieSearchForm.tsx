import {useState} from "react";
import {createSearchParams, useNavigate} from "react-router-dom";
import {PATH} from "../../common";

export const MovieSearchForm = () => {
    const[inputValue, setInputValue] = useState('')
    const navigate = useNavigate()
    const searchParams = createSearchParams(
        {
            query: inputValue
        }
    )
    return(
            <form onSubmit={e => {e.preventDefault()
                navigate({
                    pathname: PATH.SEARCH,
                    search: searchParams.toString()
                })
            }}>
                <input
                    value={inputValue}
                    onChange={e => setInputValue(e.currentTarget.value)}
                    type="search"
                    name="title"
                    placeholder="Enter a movie title"
                />
                <button type="submit"
                        disabled={!inputValue.trim()}>Search</button>
            </form>
    )
}