import type {MovieType} from "../../../schemas/movie.schema.ts";
import s from './WelcomeSection.module.css'
import {useState} from "react";
import {MovieSearchForm} from "../../../components/MovieSearchForm/MovieSearchForm.tsx";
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
    const imageBaseUrl = 'https://image.tmdb.org/t/p/'
    const backdropSize = 'w500'
    const backdropUrl = randomBackdropPath
        ? `${imageBaseUrl}${backdropSize}${randomBackdropPath}`
        :  'https://placehold.co/1280x720'

    return (
         <div>
<MovieSearchForm />
        <section className={s.welcomeSection} style={{backgroundImage: `url(${backdropUrl})`}}>
            <h1>Welcome</h1>
            <p>Discover millions of movies</p>
        </section>
         </div>
    )
}