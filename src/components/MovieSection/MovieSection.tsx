import type {MovieType} from "../../schemas/movie.schema.ts";
import {MovieCard} from "../ MovieCard/MovieCard.tsx";

type MovieSectionProps = {
    movies: MovieType[]
    title: string
}

export const MovieSection = (props: MovieSectionProps) => {

    return (
        <>
           <h2>{props.title}</h2>
            {props.movies.slice(0,6).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </>
    )
}