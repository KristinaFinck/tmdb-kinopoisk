import {useState} from "react";

type FavoriteButtonProps = {
    movieId: number
}

export const FavoriteButton = (props: FavoriteButtonProps) => {

    const [isFavorite, setIsFavorite] = useState(false)

   const  handleFavoriteClick = () => {
        setIsFavorite(!isFavorite)
        console.log(props.movieId)
    }
    return (
        <button
        onClick={handleFavoriteClick}>
            {isFavorite? "в избранном" :  "в избранное" }
        </button>
    )
}