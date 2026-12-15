import type {MovieType} from "../../schemas/movie.schema.ts";
import {MovieCard} from "../ MovieCard/MovieCard.tsx";
import s from "./MovieSection.module.css"

type MovieSectionProps = {
    movies: MovieType[]
    title: string
}

export const MovieSection = (props: MovieSectionProps) => {

    return (
        <section>
           <h2>{props.title}</h2>
            <div className={s.movieSectionContainer}>
            {props.movies.slice(0,6).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
            </div>
        </section>
    )
}