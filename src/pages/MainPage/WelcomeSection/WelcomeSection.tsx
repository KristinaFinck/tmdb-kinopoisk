import type {MovieType} from "../../../schemas/movie.schema.ts";

type WelcomeSectionProps = {
    movies: MovieType []
}
export const WelcomeSection = ({movies}: WelcomeSectionProps) => {
    const moviesWithBackdrop = movies.filter(movie => movie.backdrop_path !== null)
    const randomIndex = Math.floor(Math.random() * moviesWithBackdrop.length)
    // Math.random() returns a number from 0 (inclusive) to 1 (exclusive).
// Multiplying by length and rounding down gives an index from 0 to length - 1.
    const randomBackdropPath = moviesWithBackdrop[randomIndex]?.backdrop_path
    return (
        <section>
            <h1>Welcome</h1>
            <p>Discover millions of movies</p>
        </section>
    )
}