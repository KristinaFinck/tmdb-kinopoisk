import { baseApi } from './../app/api/baseApi.ts'
import type {MovieType, MoviesResponseType} from "../schemas/movie.schema";
import {movieSchema, moviesResponseSchema} from "../schemas/movie.schema";

export type MoviesCategory = 'popular' | 'top_rated' | 'upcoming' | 'now_playing'

export const moviesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getMoviesByCategory: build.query<MoviesResponseType, MoviesCategory>({
            query: (category) => `/movie/${category}`,
            transformResponse: (response: unknown) => {
                return moviesResponseSchema.parse(response)
            }
        }),
        getMovieById: build.query<MovieType, number>({
            query: (movieId) => `/movie/${movieId}`,
            transformResponse: (response: unknown) => {
                return movieSchema.parse(response)
            }
        }),
        searchMovies: build.query<MoviesResponseType, string>({
            query: (movieTitle) => {
                return {
                    url: `/search/movie`,
                    params: {
                        query: movieTitle
                    }
                }
            },
            transformResponse: (response: unknown) => {
                return moviesResponseSchema.parse(response)
            }
        }),

    })
})
export const {useGetMovieByIdQuery, useSearchMoviesQuery, useGetMoviesByCategoryQuery } = moviesApi