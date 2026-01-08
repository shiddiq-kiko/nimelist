import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavoriteToServer, removeFavoriteFromServer } from "../../features/favorites/favoritesSlice";
import { useHistory } from "react-router-dom";

const FavoriteButton = ({ el }) => {
  const dispatch = useDispatch();
  const history = useHistory();
  const { items } = useSelector((state) => state.favorites);
  const { token } = useSelector((state) => state.auth);

  const isFavorite = items.some((item) => item.mal_id === el.mal_id);

  const handleToggleFavorite = () => {
    if (!token) {
      history.push("/login");
      return;
    }

    if (isFavorite) {
      dispatch(removeFavoriteFromServer(el.mal_id));
    } else {
      const favoriteData = {
        mal_id: el.mal_id,
        title: el.title,
        url: el.url,
        image_url: el.images ? el.images.jpg.image_url : el.image_url,
        trailer_url: el.trailer ? el.trailer.url : el.trailer_url,
        type: el.type,
        score: el.score,
        synopsis: el.synopsis,
      };
      dispatch(addFavoriteToServer(favoriteData));
    }
  };

  return (
    <button
      onClick={handleToggleFavorite}
      className={`btn btn-block ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
    >
      <i className={`${isFavorite ? "fas" : "far"} fa-heart`}></i>{" "}
      {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
    </button>
  );
};

export default FavoriteButton;