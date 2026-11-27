import type {MovieType} from "../../schemas/movie.schema.ts";


export const saveFavorites = (favorites: MovieType[]) => {
    localStorage.setItem("favorites", JSON.stringify(favorites))
}

export const getFavorites = ():MovieType[] => {
    const data = localStorage.getItem("favorites")
    return data ? JSON.parse(data) : []
}