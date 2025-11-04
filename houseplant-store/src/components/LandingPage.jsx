
        import React from "react";
import { Link } from "react-router-dom";
import bg from "../assets/bg.webp";
import "../App.css";

export default function LandingPage() {
  return (
    <div className="landing">
      <div className="landing-content">
        <h1>Welcome to Green Haven</h1>
        <p>Your one-stop shop for beautiful indoor plants</p>
        <Link to="/products" className="shop-button">
          Shop Now
        </Link>
      </div>
    </div>
  );
}
