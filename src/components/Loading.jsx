import React from "react";

function Loading() {
  return (
    <div className="container d-flex flex-column align-items-center justify-content-center mt-5" style={{ minHeight: '300px' }}>
      <div className="loading-spinner"></div>
      <p className="mt-3 font-weight-bold" style={{ color: 'var(--primary-color)', letterSpacing: '1px' }}>
        FETCHING DATA...
      </p>
    </div>
  );
}

export default Loading;
