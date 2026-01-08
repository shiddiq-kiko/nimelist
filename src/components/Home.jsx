import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="container">
        <img
          className="navbar-brand"
          src="https://vignette.wikia.nocookie.net/gup/images/d/d7/GUP_OoaraiSmall_9335.png/revision/latest?cb=20130222185232"
          width="250"
          height="250"
          alt="logo"
        />
        <div className="home">
          <Link className="btn btn-warning btn-lg text-light" to="/anime">
          <i class="fas fa-tv"></i> Anime
          </Link>
          <Link className="btn btn-success btn-lg text-light" to="/manga">
          <i class="fas fa-book"></i> Manga
          </Link>
        </div>
      </div>
    </>
  );
}
