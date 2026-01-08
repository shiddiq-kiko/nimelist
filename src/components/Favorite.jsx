import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import FavoriteList from "./FavoriteList";
import Loading from "./Loading";
import { fetchFavoritesFromServer } from "../features/favorites/favoritesSlice";

const Favorite = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.favorites);
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) {
      dispatch(fetchFavoritesFromServer());
    }
  }, [dispatch, token]);

  if (loading) return <Loading />;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Favorites</h2>
      {items.length === 0 ? (
        <div className="alert alert-info">You haven't added any favorites yet.</div>
      ) : (
        <div className="row">
          {items.map((favorite) => (
            <FavoriteList favorite={favorite} key={favorite.mal_id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorite;