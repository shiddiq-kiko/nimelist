import React from "react";
import { Link } from "react-router-dom";

const AnimeList = ({ anime }) => {
  const imageUrl = anime.images ? anime.images.jpg.image_url : anime.image_url;
  const genres = anime.genres || [];
  
  const shortSynopsis = anime.synopsis 
    ? (anime.synopsis.length > 100 ? anime.synopsis.substring(0, 100) + '...' : anime.synopsis)
    : 'No synopsis available.';

  return (
    <div className="card text-center bg-light text-dark list h-100 shadow-sm" aria-label={`Anime: ${anime.title}`}>
      <img
        src={imageUrl}
        className="card-img-top"
        alt={anime.title}
        style={{ height: '300px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title text-truncate" title={anime.title}>{anime.title}</h6>
        <div className="mt-auto">
          <div className="genres-list mb-2">
            {genres.slice(0, 2).map(genre => (
              <span key={genre.mal_id} className="badge badge-genre">
                {genre.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="overlay" aria-hidden="true">
        <div className="text px-3 d-flex flex-column h-100 justify-content-center">
          <div className="mb-2">
              <label className="mb-0">User Rating</label>
              <p className="font-weight-bold mb-1">
                  <i className="fas fa-star text-warning mr-1"></i>
                  {anime.score || 'N/A'}
              </p>
              {anime.rating && (
                  <small className="d-block text-muted mb-2" style={{ fontSize: '0.7rem' }}>{anime.rating}</small>
              )}
          </div>
          
          <div className="mb-3">
              <label className="mb-1">Synopsis</label>
              <p className="small mb-0 text-left" style={{ fontSize: '0.75rem', lineHeight: '1.4' }}>
                  {shortSynopsis}
              </p>
          </div>

          <Link
            className="btn btn-primary btn-sm btn-block mt-auto"
            to={`/detail/anime/${anime.mal_id}`}
            aria-label={`View details for ${anime.title}`}
          >
            <i className="fas fa-info-circle mr-1"></i>Detail
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AnimeList;
