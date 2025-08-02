import React from 'react';
import Img3 from "../assets/Rectangle 20.svg";
import '../App.css';



const AboutUs = () => {
  return (
    <section className="about-us-section">
      <div className="about-us-container">
        <div className="about-us-text">
          <h2>About Us</h2>
          <p><strong>WearUP</strong> is Nepal’s leading platform for second-hand fashion — where style meets sustainability.</p>
          <p>
            At WearUP, our mission is to create a simple and trusted space where anyone in Nepal can buy or sell second-hand fashion. 
            Whether it’s clothes, shoes, or accessories, users can easily upload their own items, set a price, and connect with buyers directly through our platform.
          </p>
          <p>
            Every product listed is a step toward reducing waste and making fashion more affordable and accessible. 
            By supporting local sellers and promoting reuse, WearUP empowers people to refresh their wardrobe while contributing to a more sustainable future.
          </p>
          <p className="about-tagline">✨ Refresh. Reuse. Reinvent Fashion. ✨</p>
          <p className="about-call">Join Nepal’s sustainable style revolution today.</p>
        </div>
        <div className="about-us-image">
          <img src={Img3} alt="WearUP mission" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
