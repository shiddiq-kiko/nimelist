import React from "react";
// import logo from './logo.svg';
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Anime from "./components/Anime";
import Manga from "./components/Manga.jsx";
import Home from "./components/Home.jsx";
import Data from "./components/Data.jsx";
import Airing from "./components/Airing.jsx";
import Upcoming from "./components/Upcoming.jsx";
import Character from "./components/Character.jsx";
import Person from "./components/Person.jsx";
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
              <Route exact path="/character/:id">
                <Character />
              </Route>
              <Route exact path="/person/:id">
                <Person />
              </Route>
              <Route exact path="/">
                <Home />
              </Route>
              <Route exact path="/anime">
                <Anime />
              </Route>
              <Route exact path="/airing">
                <Airing />
              </Route>
              <Route exact path="/upcoming">
                <Upcoming />
              </Route>
              <Route exact path="/manga">
                <Manga />
              </Route>
            </Switch>
          </main>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
