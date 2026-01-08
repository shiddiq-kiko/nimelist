import React, { useState } from "react";
import { Link } from "react-router-dom";

const DataDetail = ({ el, characters = [], news = [], type }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const imageUrl = el.images ? el.images.jpg.large_image_url : el.image_url;
  const trailerEmbedUrl = el.trailer ? el.trailer.embed_url : null;
  const trailerUrl = el.trailer ? el.trailer.url : el.trailer_url;

  // Extracting additional details
  const studios = el.studios ? el.studios.map(s => s.name).join(', ') : null;
  const authors = el.authors ? el.authors.map(a => a.name).join(', ') : null;
  const publishers = el.publishers ? el.publishers.map(p => p.name).join(', ') : null;
  const producers = el.producers ? el.producers.map(p => p.name).join(', ') : null;
  const genres = el.genres ? el.genres.map(g => g.name).join(', ') : null;

  // Filter main cast or take top 10
  const cast = characters.slice(0, 10);
  // Filter latest news or take top 3
  const recentNews = news.slice(0, 3);

  return (
    <div className="card detail text-justify bg-light mt-4 shadow-lg border-0">
      <div className="card-body p-4">
        <div className="row">
          <div className="col-lg-4 col-md-5 text-center mb-4">
            <img
              className="img-fluid rounded shadow-sm mb-3"
              src={imageUrl}
              alt={el.title}
              style={{ maxHeight: '450px', width: '100%', objectFit: 'cover' }}
            />
            <div className="d-flex flex-column gap-2">
              {trailerUrl && (
                <a
                  href={trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-danger btn-block mb-2 py-2"
                >
                  <i className="fas fa-play-circle mr-2"></i>Watch on YouTube
                </a>
              )}
              <a
                href={el.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary btn-block mb-2 py-2"
              >
                <i className="fas fa-external-link-alt mr-2"></i>MyAnimeList
              </a>
              {recentNews.length > 0 && (
                <div className="news-section">
                  <h5 className="font-weight-bold mb-3">Latest News</h5>
                  <div className="list-group">
                    {recentNews.map((n, index) => (
                      <a
                        key={index}
                        href={n.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="list-group-item list-group-item-action flex-column align-items-start"
                        style={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border-color)', color: 'var(--text-color)' }}
                      >
                        <div className="d-flex w-100 justify-content-between">
                          <h6 className="mb-1 font-weight-bold">{n.title}</h6>
                          <small className="text-muted">{new Date(n.date).toLocaleDateString()}</small>
                        </div>
                        <p className="mb-1 small text-truncate" style={{ maxWidth: '90%' }}>{n.excerpt}</p>
                        <small className="text-primary">Read full article <i className="fas fa-external-link-alt ml-1"></i></small>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-8 col-md-7 text-dark">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <h2 className="font-weight-bold mb-0" style={{ color: 'var(--heading-color)' }}>{el.title}</h2>
              <div className="badge badge-primary p-2 ml-2">
                <i className="fas fa-star mr-1"></i>{el.score || 'N/A'}
              </div>
            </div>

            <p className="text-muted mb-3">{genres}</p>
            <hr />

            <div className="row mb-4">
              <div className="col-sm-6">
                <p className="mb-1"><strong className="text-primary">Type:</strong> {el.type}</p>
                <p className="mb-1"><strong className="text-primary">Status:</strong> {el.status}</p>
                <p className="mb-1"><strong className="text-primary">Episodes/Chapters:</strong> {el.episodes || el.chapters || 'N/A'}</p>
              </div>
              <div className="col-sm-6">
                {studios && <p className="mb-1"><strong className="text-primary">Studio:</strong> {studios}</p>}
                {producers && <p className="mb-1"><strong className="text-primary">Producers:</strong> {producers}</p>}
                {authors && <p className="mb-1"><strong className="text-primary">Authors:</strong> {authors}</p>}
                {publishers && <p className="mb-1"><strong className="text-primary">Publishers:</strong> {publishers}</p>}
                <p className="mb-1"><strong className="text-primary">Rating:</strong> {el.rating || el.demographics?.[0]?.name || 'N/A'}</p>
              </div>
            </div>

            <hr />

            <div className="synopsis-section mb-4">
              <h5 className="font-weight-bold mb-3">Synopsis</h5>
              <p
                className={`mb-0 ${!isExpanded ? 'text-truncate-custom' : ''}`}
                style={{
                  whiteSpace: 'pre-line',
                  lineHeight: '1.6',
                  display: !isExpanded ? '-webkit-box' : 'block',
                  WebkitLineClamp: !isExpanded ? '5' : 'unset',
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}
              >
                {el.synopsis || 'No synopsis available.'}
              </p>
              {el.synopsis && el.synopsis.length > 300 && (
                <button
                  className="btn btn-link p-0 mt-2 font-weight-bold text-decoration-none"
                  onClick={() => setIsExpanded(!isExpanded)}
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? (
                    <>Collapse <i className="fas fa-chevron-up ml-1"></i></>
                  ) : (
                    <>Read More <i className="fas fa-chevron-down ml-1"></i></>
                  )}
                </button>
              )}
            </div>

            {trailerEmbedUrl && (
              <div className="trailer-section mb-4">
                <h5 className="font-weight-bold mb-3">Trailer</h5>
                <div className="embed-responsive embed-responsive-16by9 rounded shadow-sm overflow-hidden">
                  <iframe
                    className="embed-responsive-item"
                    src={`${trailerEmbedUrl}?autoplay=0`}
                    title="Trailer"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}

            {cast.length > 0 && (
              <div className="cast-section mb-4">
                <h5 className="font-weight-bold mb-3">Top Cast</h5>
                <div className="row flex-nowrap overflow-auto pb-2 custom-scrollbar" style={{ gap: '1rem' }}>
                  {cast.map((c, index) => {
                    const charName = c.character.name;
                    const charImg = c.character.images?.jpg?.image_url;
                    // Get Japanese VA or first available (only for Anime)
                    const va = type === 'anime' ? (c.voice_actors?.find(actor => actor.language === "Japanese") || c.voice_actors?.[0]) : null;

                    return (
                      <div key={index} className="col-4 col-md-3" style={{ minWidth: '120px' }}>
                        <div className="card h-100 border-0 shadow-sm">
                          <img
                            src={charImg}
                            alt={charName}
                            className="card-img-top"
                            style={{ height: '150px', objectFit: 'cover' }}
                          />
                          <div className="card-body p-2 text-center">
                            <Link to={`/character/${c.character.mal_id}`} className="d-block font-weight-bold text-truncate text-decoration-none" title={charName}>{charName}</Link>
                            {va && (
                                <Link to={`/person/${va.person.mal_id}`} className="d-block text-muted text-truncate text-decoration-none" title={va.person.name}>
                                    {va.person.name}
                                </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}



          </div>
        </div>
      </div>
    </div>
  );
};

export default DataDetail;
