import type {MovieType} from "../../schemas/movie.schema.ts";
import {FavoriteButton} from "../FavoriteButton/FavoriteButton.tsx";
import s from "./MovieCard.module.css"
type MovieCardProps = {
    movie: MovieType
 }

 export const MovieCard = (props: MovieCardProps) => {
     const imageBaseUrl = 'https://image.tmdb.org/t/p/'
     const posterSize = 'w342'
    return (
        <div className={s.movieCard}>
            {props.movie.title}
            {props.movie.vote_average.toFixed(1)}
            {/* Если у фильма нет постера, показываем заглушку */}
            <img
                className={s.poster}
                src={  props.movie.poster_path
                    ? `${imageBaseUrl}${posterSize}${props.movie.poster_path}`
                 : 'https://placehold.co/500x750'
                }
                alt={props.movie.title}
            />
            <FavoriteButton
             movie = {props.movie}
            />
        </div>
    )
 }