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
  const recentNews = news.slice(0, 5);

  const NewsSection = () => (
      <div className="news-section mt-4 mt-lg-0">
        <h5 className="font-weight-bold mb-3 border-bottom pb-2">Latest News</h5>
        <div className="list-group">
            {recentNews.map((n, index) => (
                <a 
                    key={index} 
                    href={n.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="list-group-item list-group-item-action flex-column align-items-start border-0 shadow-sm mb-2"
                    style={{ backgroundColor: 'var(--card-bg)', color: 'var(--text-color)' }}
                >
                    <div className="d-flex w-100 justify-content-between">
                        <h6 className="mb-1 font-weight-bold" style={{ color: 'var(--primary-color)' }}>{n.title}</h6>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-2">
                        <small className="text-muted">{new Date(n.date).toLocaleDateString()}</small>
                        <small className="text-primary font-weight-bold">Read <i className="fas fa-external-link-alt ml-1"></i></small>
                    </div>
                </a>
            ))}
        </div>
      </div>
  );

  return (
    <div className="card detail text-justify bg-light mt-4 shadow-lg border-0 mb-5">
      <div className="card-body p-3 p-md-4">
        <div className="row">
          {/* Left Column: Image, Actions, and News (Desktop) */}
          <div className="col-lg-3 col-md-4 text-center mb-4">
            <div className="sticky-top" style={{ top: '20px', zIndex: 1 }}>
                <img
                className="img-fluid rounded shadow-sm mb-3"
                src={imageUrl}
                alt={el.title}
                style={{ width: '100%', objectFit: 'cover', borderRadius: '12px' }}
                />
                <div className="d-flex flex-column gap-2 mb-4">
                {trailerUrl && (
                    <a
                    href={trailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-danger btn-block py-2 font-weight-bold shadow-sm"
                    >
                    <i className="fas fa-play-circle mr-2"></i>Watch Trailer
                    </a>
                )}
                <a
                    href={el.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary btn-block py-2 font-weight-bold shadow-sm"
                >
                    <i className="fas fa-external-link-alt mr-2"></i>MyAnimeList
                </a>
                </div>
                
                {/* News Section - Visible only on Large Screens */}
                <div className="d-none d-lg-block text-left">
                     {recentNews.length > 0 && <NewsSection />}
                </div>
            </div>
          </div>
          
          {/* Right Column: Details */}
          <div className="col-lg-9 col-md-8 text-dark">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3">
                <h2 className="font-weight-bold mb-2 mb-md-0" style={{ color: 'var(--heading-color)' }}>{el.title}</h2>
                <div className="badge badge-primary p-2 d-flex align-items-center shadow-sm">
                    <span className="mr-2">Score</span>
                    <h5 className="mb-0 font-weight-bold"><i className="fas fa-star text-warning mr-1"></i>{el.score || 'N/A'}</h5>
                </div>
            </div>
            
            <p className="text-muted mb-3 font-italic">{genres}</p>
            
            {/* Quick Stats Grid */}
            <div className="bg-white p-3 rounded shadow-sm mb-4" style={{ backgroundColor: 'var(--card-bg)' }}>
                <div className="row">
                    <div className="col-6 col-sm-3 mb-2 mb-sm-0 text-center border-right">
                        <small className="text-muted d-block text-uppercase font-weight-bold" style={{ fontSize: '0.7rem' }}>Type</small>
                        <span className="font-weight-bold">{el.type}</span>
                    </div>
                    <div className="col-6 col-sm-3 mb-2 mb-sm-0 text-center border-right">
                         <small className="text-muted d-block text-uppercase font-weight-bold" style={{ fontSize: '0.7rem' }}>Status</small>
                         <span className={`badge ${el.status === 'Currently Airing' ? 'badge-success' : 'badge-secondary'}`}>{el.status}</span>
                    </div>
                     <div className="col-6 col-sm-3 text-center border-right">
                         <small className="text-muted d-block text-uppercase font-weight-bold" style={{ fontSize: '0.7rem' }}>Episodes</small>
                         <span className="font-weight-bold">{el.episodes || el.chapters || '?'}</span>
                    </div>
                     <div className="col-6 col-sm-3 text-center">
                         <small className="text-muted d-block text-uppercase font-weight-bold" style={{ fontSize: '0.7rem' }}>Rating</small>
                         <span className="font-weight-bold">{el.rating ? el.rating.split(' ')[0] : 'N/A'}</span>
                    </div>
                </div>
            </div>

            {/* Detailed Info */}
            <div className="row mb-4 small text-muted">
                <div className="col-12">
                     {studios && <p className="mb-1"><strong className="text-primary">Studios:</strong> {studios}</p>}
                     {producers && <p className="mb-1"><strong className="text-primary">Producers:</strong> {producers}</p>}
                     {authors && <p className="mb-1"><strong className="text-primary">Authors:</strong> {authors}</p>}
                     {publishers && <p className="mb-1"><strong className="text-primary">Publishers:</strong> {publishers}</p>}
                </div>
            </div>

            <hr />
            
            <div className="synopsis-section mb-5">
                <h5 className="font-weight-bold mb-3 border-bottom pb-2">Synopsis</h5>
                <p 
                    className={`mb-0 text-justify ${!isExpanded ? 'text-truncate-custom' : ''}`}
                    style={{ 
                        whiteSpace: 'pre-line',
                        lineHeight: '1.7',
                        color: 'var(--text-color)',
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
              <div className="trailer-section mb-5">
                <h5 className="font-weight-bold mb-3 border-bottom pb-2">Trailer</h5>
                <div className="embed-responsive embed-responsive-16by9 rounded shadow-lg overflow-hidden">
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
                <h5 className="font-weight-bold mb-3 border-bottom pb-2">Top Cast</h5>
                <div className="row flex-nowrap overflow-auto pb-3 custom-scrollbar" style={{ gap: '1rem' }}>
                  {cast.map((c, index) => {
                    const charName = c.character.name;
                    const charImg = c.character.images?.jpg?.image_url;
                    const va = type === 'anime' ? (c.voice_actors?.find(actor => actor.language === "Japanese") || c.voice_actors?.[0]) : null;
                    
                    return (
                      <div key={index} className="col-5 col-sm-4 col-md-3" style={{ minWidth: '140px' }}>
                        <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: 'var(--card-bg)' }}>
                          <div style={{ position: 'relative', paddingTop: '120%' }}>
                              <img 
                                src={charImg} 
                                alt={charName} 
                                className="card-img-top" 
                                style={{ position: 'absolute', top: 0, left: 0, height: '100%', objectFit: 'cover' }} 
                              />
                          </div>
                          <div className="card-body p-2 text-center">
                            <Link to={`/character/${c.character.mal_id}`} className="d-block font-weight-bold text-truncate text-decoration-none mb-1" style={{ fontSize: '0.9rem' }} title={charName}>{charName}</Link>
                            {va && (
                                <Link to={`/person/${va.person.mal_id}`} className="d-block text-muted text-truncate text-decoration-none small" title={va.person.name}>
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
            
            {/* News Section - Visible only on Mobile/Tablet */}
            <div className="d-block d-lg-none">
                {recentNews.length > 0 && <NewsSection />}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DataDetail;