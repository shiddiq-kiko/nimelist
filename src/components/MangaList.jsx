import React from "react";
import { Link } from "react-router-dom";

const MangaList = ({ manga }) => {
  const imageUrl = manga.images ? manga.images.jpg.image_url : manga.image_url;
  const genres = manga.genres || [];

  const shortSynopsis = manga.synopsis 
    ? (manga.synopsis.length > 100 ? manga.synopsis.substring(0, 100) + '...' : manga.synopsis)
    : 'No synopsis available.';

  return (
    <div className="card text-center bg-light text-dark list h-100 shadow-sm" aria-label={`Manga: ${manga.title}`}>
      <img
        src={imageUrl}
        className="card-img-top"
        alt={manga.title}
        style={{ height: '300px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title text-truncate" title={manga.title}>{manga.title}</h6>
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
                  {manga.score || 'N/A'}
              </p>
              <small className="d-block text-muted mb-2" style={{ fontSize: '0.7rem' }}>
                  {manga.status} • {manga.type}
              </small>
          </div>
          
          <div className="mb-3">
              <label className="mb-1">Synopsis</label>
              <p className="small mb-0 text-left" style={{ fontSize: '0.75rem', lineHeight: '1.4' }}>
                  {shortSynopsis}
              </p>
          </div>

          <Link
            className="btn btn-primary btn-sm btn-block mt-auto"
            to={`/detail/manga/${manga.mal_id}`}
            aria-label={`View details for ${manga.title}`}
          >
            <i className="fas fa-info-circle mr-1"></i>Detail
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MangaList;
