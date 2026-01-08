import React from "react";
import { Link } from "react-router-dom";

const MangaList = ({ manga }) => {
  const imageUrl = manga.images ? manga.images.jpg.image_url : manga.image_url;

  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card text-center bg-light text-dark list h-100">
        <img
          src={imageUrl}
          className="card-img-top"
          alt={manga.title}
          style={{ height: '300px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h6 className="card-title">{manga.title}</h6>
        </div>
        <div className="overlay">
          <div className="text">
            <label>MAL Score :</label>
            <p>{manga.score || 'N/A'}</p>
            <label>Type :</label>
            <p>{manga.type}</p>
            <Link
              className="btn btn-outline-light"
              to={`/detail/manga/${manga.mal_id}`}
            >
              Detail
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MangaList;