import React from "react";
import { Link } from "react-router-dom";

const FavoriteList = ({ favorite }) => {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card text-center bg-light text-dark list h-100">
        <img
          src={favorite.image_url}
          className="card-img-top"
          alt={favorite.title}
          style={{ height: '300px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h6 className="card-title">{favorite.title}</h6>
        </div>
        <div className="overlay">
          <div className="text">
            <label>MAL Score :</label>
            <p>{favorite.score || 'N/A'}</p>
            <label>Type :</label>
            <p>{favorite.type}</p>
            <Link
              className="btn btn-outline-light"
              to={`/detail/${favorite.type.toLowerCase()}/${favorite.mal_id}`}
            >
              Detail
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavoriteList;