import React from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container d-flex justify-content-between align-items-center">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="https://vignette.wikia.nocookie.net/gup/images/d/d7/GUP_OoaraiSmall_9335.png/revision/latest?cb=20130222185232"
            width="35"
            height="45"
            alt="logo"
            className="mr-2"
          />
          <span className="d-none d-sm-inline">Nimelist</span>
        </Link>

        <div className="d-flex align-items-center">
          <ul className="navbar-nav flex-row mr-3">
            <li className="nav-item px-2">
              <Link to="/anime" className="nav-link">
                <i className="fas fa-tv d-sm-none"></i>
                <span className="d-none d-sm-inline">Anime</span>
              </Link>
            </li>
            <li className="nav-item px-2">
              <Link to="/manga" className="nav-link">
                <i className="fas fa-book d-sm-none"></i>
                <span className="d-none d-sm-inline">Manga</span>
              </Link>
            </li>
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
