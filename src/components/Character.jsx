import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getCharacter } from "../services/jikanService";
import Loading from "./Loading";
import Toastify from "toastify-js";

const Character = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const fetchCharacter = async () => {
      setLoading(true);
      try {
        const data = await getCharacter(id);
        setCharacter(data);
      } catch (err) {
        Toastify({
          text: "Failed to fetch character details",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    };
    fetchCharacter();
  }, [id]);

  if (loading) return <Loading />;
  if (!character) return <div className="container text-center mt-5">Character not found</div>;

  const imageUrl = character.images?.jpg?.image_url;

  return (
    <div className="container">
      <div className="card detail text-justify bg-light mt-4 shadow-lg border-0">
        <div className="card-body p-4">
          <div className="row">
            <div className="col-lg-4 col-md-5 text-center mb-4">
              <img
                className="img-fluid rounded shadow-sm mb-3"
                src={imageUrl}
                alt={character.name}
                style={{ maxHeight: '450px', width: '100%', objectFit: 'cover' }}
              />
              <h2 className="font-weight-bold mb-0 mt-3" style={{ color: 'var(--heading-color)' }}>{character.name}</h2>
              {character.name_kanji && <h4 className="text-muted">{character.name_kanji}</h4>}
              <div className="mt-3 text-left">
                 <p><strong>Favorites:</strong> {character.favorites}</p>
                 {character.nicknames.length > 0 && (
                     <p><strong>Nicknames:</strong> {character.nicknames.join(', ')}</p>
                 )}
              </div>
            </div>

            <div className="col-lg-8 col-md-7 text-dark">
                <div className="synopsis-section mb-5">
                    <h5 className="font-weight-bold mb-3 border-bottom pb-2">About</h5>
                    <p 
                        className={`mb-0 ${!isExpanded ? 'text-truncate-custom' : ''}`}
                        style={{ 
                            whiteSpace: 'pre-line',
                            lineHeight: '1.6',
                            display: !isExpanded ? '-webkit-box' : 'block',
                            WebkitLineClamp: !isExpanded ? '10' : 'unset',
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                        }}
                    >
                        {character.about || 'No biography available.'}
                    </p>
                    {character.about && character.about.length > 500 && (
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

                {character.anime && character.anime.length > 0 && (
                    <div className="mb-4">
                        <h5 className="font-weight-bold mb-3 border-bottom pb-2">Animeography</h5>
                        <div className="row flex-nowrap overflow-auto pb-2 custom-scrollbar" style={{ gap: '1rem' }}>
                            {character.anime.map((item, index) => (
                                <div key={index} className="col-4 col-md-3" style={{ minWidth: '120px' }}>
                                    <div className="card h-100 border-0 shadow-sm">
                                        <img 
                                            src={item.anime.images?.jpg?.image_url} 
                                            alt={item.anime.title} 
                                            className="card-img-top" 
                                            style={{ height: '150px', objectFit: 'cover' }} 
                                        />
                                        <div className="card-body p-2 text-center">
                                            <Link to={`/detail/anime/${item.anime.mal_id}`} className="d-block font-weight-bold text-truncate text-decoration-none" title={item.anime.title}>
                                                {item.anime.title}
                                            </Link>
                                            <small className="d-block text-muted">{item.role}</small>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {character.manga && character.manga.length > 0 && (
                    <div className="mb-4">
                        <h5 className="font-weight-bold mb-3 border-bottom pb-2">Mangaography</h5>
                        <div className="row flex-nowrap overflow-auto pb-2 custom-scrollbar" style={{ gap: '1rem' }}>
                            {character.manga.map((item, index) => (
                                <div key={index} className="col-4 col-md-3" style={{ minWidth: '120px' }}>
                                    <div className="card h-100 border-0 shadow-sm">
                                        <img 
                                            src={item.manga.images?.jpg?.image_url} 
                                            alt={item.manga.title} 
                                            className="card-img-top" 
                                            style={{ height: '150px', objectFit: 'cover' }} 
                                        />
                                        <div className="card-body p-2 text-center">
                                            <Link to={`/detail/manga/${item.manga.mal_id}`} className="d-block font-weight-bold text-truncate text-decoration-none" title={item.manga.title}>
                                                {item.manga.title}
                                            </Link>
                                            <small className="d-block text-muted">{item.role}</small>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {character.voices && character.voices.length > 0 && (
                    <div className="mb-4">
                        <h5 className="font-weight-bold mb-3 border-bottom pb-2">Voice Actors</h5>
                        <div className="row flex-nowrap overflow-auto pb-2 custom-scrollbar" style={{ gap: '1rem' }}>
                            {character.voices.map((item, index) => (
                                <div key={index} className="col-4 col-md-3" style={{ minWidth: '120px' }}>
                                    <div className="card h-100 border-0 shadow-sm">
                                        <img 
                                            src={item.person.images?.jpg?.image_url} 
                                            alt={item.person.name} 
                                            className="card-img-top" 
                                            style={{ height: '150px', objectFit: 'cover' }} 
                                        />
                                        <div className="card-body p-2 text-center">
                                            <Link to={`/person/${item.person.mal_id}`} className="d-block font-weight-bold text-truncate text-decoration-none" title={item.person.name}>
                                                {item.person.name}
                                            </Link>
                                            <small className="d-block text-muted">{item.language}</small>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Character;
