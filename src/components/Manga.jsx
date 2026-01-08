import React, { useState, useEffect } from "react";
import MangaList from "./MangaList";
import Loading from "./Loading";
import { getTopManga, searchManga } from "../services/jikanService";
import Toastify from "toastify-js";

const Manga = () => {
  const [mangas, setMangas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchTopManga = async () => {
      setLoading(true);
      try {
        const data = await getTopManga();
        setMangas(data);
      } catch (err) {
        Toastify({
          text: "Failed to fetch top manga",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    };
    fetchTopManga();
  }, []);

  useEffect(() => {
    if (query.length < 3) return;

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchManga(query);
        setMangas(data);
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

  return (
    <div className="container">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="search manga"
        className="form-control mt-3 mb-1"
      />
      <small className="text-muted">must input min 3 characters</small>
      <hr />
      {loading ? (
        <Loading />
      ) : (
        <div className="row">
          {mangas.map((manga) => (
            <MangaList manga={manga} key={manga.mal_id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Manga;