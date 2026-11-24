import { baseApi } from './../app/api/baseApi.ts'
import type {MovieType, PopularMoviesType} from "../schemas/movie.schema";
import {movieSchema, popularMoviesSchema} from "../schemas/movie.schema";

export const moviesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
   getPopularMovies: build.query<PopularMoviesType, void>({
       query: () => '/movie/popular',
       transformResponse: (response: unknown) => {
           return popularMoviesSchema.parse(response)
       }
   }),
        getMovieById: build.query<MovieType, number>({
query: (movieId) => `/movie/${movieId}`,
            transformResponse: (response: unknown) => {
                return movieSchema.parse(response)
            }
        })
    }),


})
export const { useGetPopularMoviesQuery, useGetMovieByIdQuery } = moviesApi