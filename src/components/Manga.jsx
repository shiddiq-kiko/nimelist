import React, { useState, useEffect, useRef, useCallback } from "react";
import MangaList from "./MangaList";
import Loading from "./Loading";
import { getMangaSearch, getMangaGenres } from "../services/jikanService";
import Toastify from "toastify-js";

const Manga = () => {
  const [mangas, setMangas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  
  // Filters
  const [query, setQuery] = useState("");
  const [orderBy, setOrderBy] = useState("score");
  const [sort, setSort] = useState("desc");
  const [status, setStatus] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [genresList, setGenresList] = useState([]);

  // Ref for infinite scroll
  const observer = useRef();
  const lastMangaElementRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage) {
        setPage(prevPage => prevPage + 1);
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasNextPage]);

  // Fetch Genres once
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genres = await getMangaGenres();
        setGenresList(genres);
      } catch (err) {
        console.error("Failed to fetch genres");
      }
    };
    fetchGenres();
  }, []);

  // Reset list when filters change
  useEffect(() => {
    setMangas([]);
    setPage(1);
    setHasNextPage(true);
  }, [query, orderBy, sort, status, selectedGenre]);

  // Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = {
          page,
          q: query,
          order_by: orderBy,
          sort: sort,
          limit: 24,
        };

        if (status) params.status = status;
        if (selectedGenre) params.genres = selectedGenre;

        const response = await getMangaSearch(params);
        
        setMangas(prev => {
            const newMangas = response.data.filter(newManga => 
                !prev.some(existing => existing.mal_id === newManga.mal_id)
            );
            return [...prev, ...newMangas];
        });
        setHasNextPage(response.pagination.has_next_page);
      } catch (err) {
        Toastify({
          text: "Failed to fetch manga",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchData();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [page, query, orderBy, sort, status, selectedGenre]);

  const handleSearchChange = (e) => setQuery(e.target.value);
  const handleSortChange = (e) => {
      const value = e.target.value;
      if (value === 'title') {
          setOrderBy('title');
          setSort('asc');
      } else if (value === 'oldest') {
          setOrderBy('start_date');
          setSort('asc');
      } else {
          setOrderBy(value);
          setSort('desc');
      }
  };

  return (
    <div className="container">
      <h2 className="mb-4 mt-4 font-weight-bold" style={{ color: 'var(--heading-color)' }}>
          <i className="fas fa-book mr-2 text-primary"></i>Browse Manga
      </h2>

      {/* Filters Section */}
      <div className="card border-0 shadow-sm mb-4 bg-light">
          <div className="card-body p-3">
              <div className="row">
                  <div className="col-md-3 mb-2">
                      <input
                        type="text"
                        value={query}
                        onChange={handleSearchChange}
                        placeholder="Search manga..."
                        className="form-control"
                      />
                  </div>
                  <div className="col-md-3 mb-2">
                      <select className="form-control" value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
                          <option value="">All Genres</option>
                          {genresList.map(g => (
                              <option key={g.mal_id} value={g.mal_id}>{g.name}</option>
                          ))}
                      </select>
                  </div>
                  <div className="col-md-3 mb-2">
                      <select className="form-control" value={status} onChange={(e) => setStatus(e.target.value)}>
                          <option value="">All Status</option>
                          <option value="publishing">Publishing</option>
                          <option value="complete">Completed</option>
                          <option value="hiatus">On Hiatus</option>
                          <option value="upcoming">Upcoming</option>
                      </select>
                  </div>
                  <div className="col-md-3 mb-2">
                      <select className="form-control" onChange={handleSortChange}>
                          <option value="score">Sort by Score</option>
                          <option value="popularity">Sort by Popularity</option>
                          <option value="favorites">Sort by Favorites</option>
                          <option value="title">Sort by Name (A-Z)</option>
                          <option value="start_date">Sort by Newest</option>
                          <option value="oldest">Sort by Oldest</option>
                      </select>
                  </div>
              </div>
          </div>
      </div>

      <div className="row">
        {mangas.map((manga, index) => {
            if (mangas.length === index + 1) {
                return (
                    <div ref={lastMangaElementRef} key={`${manga.mal_id}-${index}`} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                        <MangaList manga={manga} />
                    </div>
                );
            } else {
                return (
                    <div key={`${manga.mal_id}-${index}`} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                        <MangaList manga={manga} />
                    </div>
                );
            }
        })}
      </div>
      
      {loading && <Loading />}
      {!loading && mangas.length === 0 && (
          <div className="text-center mt-5">
              <p>No results found.</p>
          </div>
      )}
      {!hasNextPage && mangas.length > 0 && (
          <div className="text-center mt-4 mb-5 text-muted">
              <p>End of results.</p>
          </div>
      )}
    </div>
  );
};

export default Manga;