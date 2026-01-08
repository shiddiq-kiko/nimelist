import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getPerson } from "../services/jikanService";
import Loading from "./Loading";
import Toastify from "toastify-js";

const Person = () => {
  const { id } = useParams();
  const [person, setPerson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const fetchPerson = async () => {
      setLoading(true);
      try {
        const data = await getPerson(id);
        setPerson(data);
      } catch (err) {
        Toastify({
          text: "Failed to fetch person details",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    };
    fetchPerson();
  }, [id]);

  if (loading) return <Loading />;
  if (!person) return <div className="container text-center mt-5">Person not found</div>;

  const imageUrl = person.images?.jpg?.image_url;

  return (
    <div className="container">
      <div className="card detail text-justify bg-light mt-4 shadow-lg border-0">
        <div className="card-body p-4">
          <div className="row">
            <div className="col-lg-4 col-md-5 text-center mb-4">
              <img
                className="img-fluid rounded shadow-sm mb-3"
                src={imageUrl}
                alt={person.name}
                style={{ maxHeight: '450px', width: '100%', objectFit: 'cover' }}
              />
              <h2 className="font-weight-bold mb-0 mt-3" style={{ color: 'var(--heading-color)' }}>{person.name}</h2>
              {person.given_name && <h5 className="text-muted">{person.given_name} {person.family_name}</h5>}
              <div className="mt-3 text-left">
                 <p><strong>Favorites:</strong> {person.favorites}</p>
                 {person.birthday && <p><strong>Birthday:</strong> {new Date(person.birthday).toLocaleDateString()}</p>}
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
                        {person.about || 'No biography available.'}
                    </p>
                    {person.about && person.about.length > 500 && (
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

                {person.voices && person.voices.length > 0 && (
                    <div className="mb-4">
                        <h5 className="font-weight-bold mb-3 border-bottom pb-2">Voice Acting Roles</h5>
                        <div className="row flex-nowrap overflow-auto pb-2 custom-scrollbar" style={{ gap: '1rem' }}>
                            {person.voices.map((item, index) => (
                                <div key={index} className="col-4 col-md-3" style={{ minWidth: '120px' }}>
                                    <div className="card h-100 border-0 shadow-sm">
                                        <img 
                                            src={item.character.images?.jpg?.image_url} 
                                            alt={item.character.name} 
                                            className="card-img-top" 
                                            style={{ height: '150px', objectFit: 'cover' }} 
                                        />
                                        <div className="card-body p-2 text-center">
                                            <Link to={`/character/${item.character.mal_id}`} className="d-block font-weight-bold text-truncate text-decoration-none" title={item.character.name}>
                                                {item.character.name}
                                            </Link>
                                            <Link to={`/detail/anime/${item.anime.mal_id}`} className="d-block text-muted text-truncate small text-decoration-none" title={item.anime.title}>
                                                {item.anime.title}
                                            </Link>
                                            <small className="d-block text-muted font-italic">{item.role}</small>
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

export default Person;
