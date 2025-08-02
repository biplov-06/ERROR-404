import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Img1 from "../assets/image 7.svg";
import Img2 from "../assets/image 10.svg";
import Img3 from "../assets/image 20.svg";
import Img4 from "../assets/image 21.svg";

import '../App.css';
function HeroSection() {
  return (
    <div className="hero-container ">
      <div className="hero-images">
        <img src={Img1} alt="Fashion Item 1" className="hero-item-image" />
        <img src={Img2} alt="Fashion Item 2" className="hero-item-image" />
      </div>
      <div className="hero-overlay">
        <p className="hero-title">WearUp</p>
        <p className="hero-subtitle">Find great fashion at affordable price.</p>
        <Link className="nav-link" to="/shop">
          <button className="hero-button">Shop Now</button>{" "}
        </Link>
      </div>
      <div className="hero-images">
        <img src={Img3} alt="Fashion Item 1" className="hero-item-image" />
        <img src={Img4} alt="Fashion Item 2" className="hero-item-image" />
      </div>
    </div>
  );
}

export default HeroSection;
