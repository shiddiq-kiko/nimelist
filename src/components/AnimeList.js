import React from "react";
import { Link } from "react-router-dom";

const AnimeList = ({ anime }) => {
  // Support both Jikan v3 (image_url) and v4 (images.jpg.image_url)
  const imageUrl = anime.images ? anime.images.jpg.image_url : anime.image_url;

  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card text-center bg-light text-dark list h-100">
        <img
          src={imageUrl}
          className="card-img-top"
          alt={anime.title}
          style={{ height: '300px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h6 className="card-title">{anime.title}</h6>
        </div>
        <div className="overlay">
          <div className="text">
            <label>MAL Score :</label>
            <p>{anime.score || 'N/A'}</p>
            <label>Type :</label>
            <p>{anime.type}</p>
            <Link
              className="btn btn-outline-light"
              to={`/detail/anime/${anime.mal_id}`}
            >
              Detail
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeList;