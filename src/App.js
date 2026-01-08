import React from "react";
// import logo from './logo.svg';
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Anime from "./components/Anime";
import Manga from "./components/Manga.jsx";
import Home from "./components/Home.jsx";
import Data from "./components/Data.jsx";
import Favorite from "./components/Favorite.jsx"
import Login from "./components/Login.jsx"
import Register from "./components/register.jsx"
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <header className="App-header">
            <Navbar></Navbar>
          </header>
          <main className="main">
            <Switch>
              <Route exact path="/detail/:type/:id">
                <Data />
              </Route>
              <Route exact path="/">
                <Home />
              </Route>
              <Route exact path="/anime">
                <Anime />
              </Route>
              <Route exact path="/manga">
                <Manga />
              </Route>
              <Route exact path="/favorites">
                <Favorite />
              </Route>
              <Route exact path="/login">
                <Login />
              </Route>
              <Route exact path="/register">
                <Register />
              </Route>
            </Switch>
          </main>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
