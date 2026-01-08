import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTopAiringAnime, getTopUpcomingAnime, getTopManga } from "../services/jikanService";
import AnimeList from "./AnimeList";
import MangaList from "./MangaList";
import Loading from "./Loading";

export default function Home() {
  const [topAiring, setTopAiring] = useState([]);
  const [topUpcoming, setTopUpcoming] = useState([]);
  const [topManga, setTopManga] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [airingData, upcomingData, mangaData] = await Promise.all([
          getTopAiringAnime(),
          getTopUpcomingAnime(),
          getTopManga(),
        ]);
        setTopAiring(airingData);
        setTopUpcoming(upcomingData);
        setTopManga(mangaData);
      } catch (error) {
        console.error("Failed to fetch home data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const SectionHeader = ({ title, link, icon }) => (
    <div className="d-flex justify-content-between align-items-center mb-4 mt-5 border-bottom pb-2">
      <h2 className="font-weight-bold mb-0" style={{ color: 'var(--heading-color)' }}>
        <i className={`${icon} mr-2 text-primary`}></i>{title}
      </h2>
      <Link to={link} className="btn btn-sm btn-outline-primary">
        View All <i className="fas fa-arrow-right ml-1"></i>
      </Link>
    </div>
  );

  return (
    <div className="container">
      <div className="hero text-center py-5">
         <div className="mb-4">
            <img
              src="https://vignette.wikia.nocookie.net/gup/images/d/d7/GUP_OoaraiSmall_9335.png/revision/latest?cb=20130222185232"
              width="100"
              height="120"
              alt="logo"
              style={{ filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.1))' }}
            />
        </div>
        <h1 className="display-4 font-weight-bold mb-3">Welcome to AniManga</h1>
        <p className="lead text-muted">Discover the best anime and manga titles, updated daily.</p>
      </div>

      {loading ? (
        <Loading />
      ) : (
        <>
          <SectionHeader title="Top Airing Anime" link="/airing" icon="fas fa-broadcast-tower" />
          <div className="row flex-nowrap overflow-auto pb-3 custom-scrollbar" style={{ gap: '1rem' }}>
            {topAiring.map((anime) => (
              <div key={anime.mal_id} className="col-10 col-md-4 col-lg-3" style={{ flex: '0 0 auto' }}>
                  <AnimeList anime={anime} />
              </div>
            ))}
          </div>

          <SectionHeader title="Top Upcoming Anime" link="/upcoming" icon="fas fa-calendar-alt" />
           <div className="row flex-nowrap overflow-auto pb-3 custom-scrollbar" style={{ gap: '1rem' }}>
            {topUpcoming.map((anime) => (
              <div key={anime.mal_id} className="col-10 col-md-4 col-lg-3" style={{ flex: '0 0 auto' }}>
                 <AnimeList anime={anime} />
              </div>
            ))}
          </div>

          <SectionHeader title="Top Popular Manga" link="/manga" icon="fas fa-book-open" />
           <div className="row flex-nowrap overflow-auto pb-3 custom-scrollbar" style={{ gap: '1rem' }}>
            {topManga.map((manga) => (
               <div key={manga.mal_id} className="col-10 col-md-4 col-lg-3" style={{ flex: '0 0 auto' }}>
                  <MangaList manga={manga} />
               </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}