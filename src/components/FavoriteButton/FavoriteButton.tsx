
type FavoriteButtonProps = {
    movieId: number
}

export const FavoriteButton = (props: FavoriteButtonProps) => {
   const  handleFavoriteClick = () => {
        console.log(props.movieId)
    }
    return (
        <button
        onClick={handleFavoriteClick}>
            В избранное
        </button>
    )
}