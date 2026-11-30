import type {MovieType} from "../../../schemas/movie.schema.ts";
import s from './WelcomeSection.module.css'
import {useState} from "react";
import {createSearchParams, useNavigate} from "react-router-dom";
import {PATH} from "../../../common"
type WelcomeSectionProps = {
    movies: MovieType []
}
export const WelcomeSection = ({movies}: WelcomeSectionProps) => {
    const [ randomBackdropPath] = useState(() => {
        const moviesWithBackdrop = movies.filter(movie => movie.backdrop_path !== null)
        // Math.random() returns a number from 0 (inclusive) to 1 (exclusive).
// Multiplying by length and rounding down gives an index from 0 to length - 1.
        const randomIndex = Math.floor(Math.random() * moviesWithBackdrop.length)
        return moviesWithBackdrop[randomIndex]?.backdrop_path
    } )
    const[inputValue, setInputValue] = useState('')
    const imageBaseUrl = 'https://image.tmdb.org/t/p/'
    const backdropSize = 'w500'
    const backdropUrl = randomBackdropPath
        ? `${imageBaseUrl}${backdropSize}${randomBackdropPath}`
        :  'https://placehold.co/1280x720'
const navigate = useNavigate()

    const searchParams = createSearchParams(

        {
            query: inputValue
        }
    )
    return (
         <div>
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

        <section className={s.welcomeSection} style={{backgroundImage: `url(${backdropUrl})`}}>
            <h1>Welcome</h1>
            <p>Discover millions of movies</p>

        </section>
         </div>
    )
}