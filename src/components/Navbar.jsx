import React from "react";
import { Link, useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import Toastify from "toastify-js";

function Navbar() {
  const history = useHistory();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  const handleOnClickLogout = () => {
    dispatch(logout());
    history.push("/");
    Toastify({
      text: "Have a Nice Day",
      backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
    }).showToast();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link to="/">
          <img
            className="navbar-brand"
            src="https://vignette.wikia.nocookie.net/gup/images/d/d7/GUP_OoaraiSmall_9335.png/revision/latest?cb=20130222185232"
            width="40"
            height="50"
            alt="logo"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mr-auto">
            <li className="nav-item">
              <Link to="/anime" className="nav-link">
                <i className="fas fa-tv"></i> Anime
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/manga" className="nav-link">
                <i className="fas fa-book"></i> Manga
              </Link>
            </li>
            {token && (
              <li className="nav-item">
                <Link to="/favorites" className="nav-link">
                  <i className="fas fa-heart text-danger"></i> My Favorites
                </Link>
              </li>
            )}
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              {!token ? (
                <Link to="/login" className="nav-link btn btn-secondary text-light">
                  <i className="fas fa-sign-in-alt"></i> Login
                </Link>
              ) : (
                <button
                  onClick={handleOnClickLogout}
                  className="nav-link btn btn-secondary text-light"
                >
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;