import React from "react";
import "./globelanding.css";

export const TravelLandingPage = () => {
  return (
    <div className="landing-page">
      {/* Header Section */}
      <header className="header">
        <div className="logo-container">
          <a href="#" className="logo">GLOBE TROTTER</a>
        </div>
        <nav className="nav-menu">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">Service</a>
          <a href="#" className="nav-link">Catalog</a>
          <a href="#" className="nav-link">Contact Us</a>
          <div className="nav-more">•••</div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="content">
        <h1 className="main-title">Explore<br />and<br />Travel</h1>
        <div className="button-group">
          <button className="sign-in-button">Sign In</button>
          <button className="log-in-button">Log In</button>
        </div>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <input type="text" className="search-input" placeholder="Search" />
      </div>
    </div>
  );
};
