import React, { useState, useEffect } from "react";
import AnimeList from "./AnimeList";
import Loading from "./Loading";
import { getAllTopUpcomingAnime } from "../services/jikanService";
import Toastify from "toastify-js";

const Upcoming = () => {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    const fetchUpcoming = async () => {
      setLoading(true);
      try {
        const response = await getAllTopUpcomingAnime(page);
        setAnimes(response.data);
        setHasNextPage(response.pagination.has_next_page);
      } catch (err) {
        Toastify({
          text: "Failed to fetch upcoming anime",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    };
    fetchUpcoming();
  }, [page]);

  return (
    <div className="container">
      <h2 className="mb-4 mt-4 font-weight-bold" style={{ color: 'var(--heading-color)' }}>
          <i className="fas fa-calendar-alt mr-2 text-primary"></i>Top Upcoming Anime
      </h2>
      <hr />
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="row">
            {animes.map((anime) => (
              <div key={anime.mal_id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <AnimeList anime={anime} />
              </div>
            ))}
          </div>
          <div className="d-flex justify-content-between mb-5">
            <button 
                className="btn btn-outline-primary" 
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
            >
                <i className="fas fa-arrow-left mr-2"></i> Previous
            </button>
            <span className="align-self-center font-weight-bold">Page {page}</span>
            <button 
                className="btn btn-primary" 
                disabled={!hasNextPage}
                onClick={() => setPage(p => p + 1)}
            >
                Next <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Upcoming;
