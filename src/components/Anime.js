import React, { useState, useEffect } from "react";
import AnimeList from "./AnimeList";
import Loading from "./Loading";
import { searchAnime, getTopAnime } from "../services/jikanService";
import Toastify from "toastify-js";

const Anime = () => {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchTopAnime = async () => {
      setLoading(true);
      try {
        const data = await getTopAnime();
        setAnimes(data);
      } catch (err) {
        Toastify({
          text: "Failed to fetch top anime",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    };

    fetchTopAnime();
  }, []);

  useEffect(() => {
    if (query.length < 3) return;

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchAnime(query);
        setAnimes(data);
      } catch (err) {
        Toastify({
          text: "Search failed",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleOnChangeSearchAnime = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div className="container">
      <input
        type="text"
        value={query}
        onChange={handleOnChangeSearchAnime}
        placeholder="search anime"
        className="form-control mt-3 mb-1"
      />
      <small className="text-muted">must input min 3 characters</small>
      <hr />
      {loading ? (
        <Loading />
      ) : (
        <div className="row">
          {animes.map((anime) => (
            <AnimeList anime={anime} key={anime.mal_id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Anime;