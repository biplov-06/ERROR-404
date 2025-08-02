import React from "react";
import Img1 from "../assets/gents.webp";
import Img2 from "../assets/leady.webp";
import Img3 from "../assets/OIF.jpeg";
import { Link } from "react-router-dom";
import '../App.css';

const Categories = () => {
  return (
    <div className="categories container">
      <h1 className="categories-title">Shop By Category</h1>
      <div className="categories-grid">
        <div className="category-card">
          <Link className="nav-link" to="/menwear">
            <img src={Img1} alt="Fashion" />
          </Link>
          <p>Gents</p>
        </div>
        <div className="category-card">
          <Link className="nav-link" to="/ladieswear">
            <img src={Img2} alt="Fashion" />
          </Link>
          <p>Ladies </p>
        </div>
        <div className="category-card">
          <Link className="nav-link" to="/unisex">
            <img src={Img3} alt="Fashion" />
          </Link>
          <p>Unisex</p>
        </div>
      </div>
    </div>
  );
};

export default Categories;
