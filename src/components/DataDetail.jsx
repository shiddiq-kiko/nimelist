import React from "react";
import FavoriteButton from "./favoriteButton/FavoriteButton.jsx";

const DataDetail = ({ el }) => {
  const imageUrl = el.images ? el.images.jpg.large_image_url : el.image_url;
  const trailerUrl = el.trailer ? el.trailer.url : el.trailer_url;

  return (
    <div className="card detail text-justify bg-light mt-4">
      <div className="card-body">
        <div className="row">
          <div className="col-md-4 text-center">
            <img
              className="img-fluid rounded shadow"
              src={imageUrl}
              alt={el.title}
            />
            <div className="mt-3">
              {trailerUrl && (
                <a
                  href={trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-danger btn-block mb-2"
                >
                  <i className="fas fa-play"></i> Watch Trailer
                </a>
              )}
              <a
                href={el.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary btn-block mb-2"
              >
                <i className="fas fa-external-link-alt"></i> View on MyAnimeList
              </a>
              <FavoriteButton el={el} />
            </div>
          </div>
          <div className="col-md-8 text-dark">
            <h2>{el.title}</h2>
            <hr />
            <p><strong>Score:</strong> {el.score || 'N/A'}</p>
            <p><strong>Type:</strong> {el.type}</p>
            <p><strong>Status:</strong> {el.status}</p>
            <p><strong>Episodes/Chapters:</strong> {el.episodes || el.chapters || 'N/A'}</p>
            <hr />
            <h5>Synopsis</h5>
            <p style={{ whiteSpace: 'pre-line' }}>{el.synopsis}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataDetail;