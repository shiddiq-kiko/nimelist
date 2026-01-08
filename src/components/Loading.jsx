import React from "react";
import logo from '../logo.svg'

function Loading() {
  return (
    <div className="container text-center mt-5">
      <img src={logo} className="App-logo" alt="loading" />
      <p>Loading...</p>
    </div>
  );
}

export default Loading;