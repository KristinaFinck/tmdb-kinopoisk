import type {MovieType} from "../../schemas/movie.schema.ts";
import {MovieCard} from "../ MovieCard/MovieCard.tsx";
import s from "./MovieSection.module.css"
import type {MoviesCategory} from "./../../services/moviesApi.ts"
import {generatePath, Link} from "react-router-dom";
import {PATH} from "../../common";

type MovieSectionProps = {
    movies: MovieType[]
    title: string
    category: MoviesCategory
}

export const MovieSection = (props: MovieSectionProps) => {
const categoryUrl = generatePath(
    PATH.CATEGORY_MOVIES,
    {category: props.category}
)
    return (
        <section>
           <h2>{props.title}</h2>
            <div className={s.movieSectionContainer}>
            {props.movies.slice(0,6).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
            </div>
            <Link to={categoryUrl}> View More </Link>
        </section>
    )
}