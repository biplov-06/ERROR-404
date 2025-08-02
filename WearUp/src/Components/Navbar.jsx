import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import Search from "../assets/search.png";
import Login from "../assets/vector.svg";

export default function Navbar() {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-transparent container my-4">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold" href="#">
          WearUp
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setShowMenu(!showMenu)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${showMenu ? " show" : ""}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex flex-row flex-lg-row">
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/explore">
                Explore
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="#">
                Category
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/add-product">
                Add Product
              </Link>
            </li>
          </ul>
          <div className="app-container d-flex flex-column flex-lg-row align-items-center ms-lg-auto mt-3 mt-lg-0">
            <div className="search-section mb-2 mb-lg-0 me-lg-3">
              <input type="text" placeholder="Search" className="search-input" />
              <button className="search-button">
                <img src={Search} alt="Search" />
              </button>
            </div>
            <div className="icon-section d-flex align-items-center">
              <span className="material-symbols-outlined me-2">shopping_bag</span>
              <img
                src={Login}
                alt="Login"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/login")}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
