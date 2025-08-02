import React from 'react';
import Img1 from "../assets/fb.svg";
import Img2 from "../assets/ig.svg";
import Img3 from "../assets/twt.svg";
import Img4 from "../assets/yt.svg";
import '../App.css';
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-columns">
                <div className="footer-column">
                    <h3>About Us</h3>
                    <ul>
                        <li><a href="#">News</a></li>
                        <li><a href="#">Official Store</a></li>
                        <li><a href="#">Company</a></li>
                        <li><a href="#">Careers</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Get Help</h3>
                    <ul>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Shipping</a></li>
                        <li><a href="#">Payment</a></li>
                        <li><a href="#">Returns</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Follow Us</h3>
                    <div className="social-icons">
                        <a href="#"><img src={Img1} alt="Facebook" /></a>
                        <a href="#"><img src={Img2} alt="Instagram" /></a>
                        <a href="#"><img src={Img3} alt="Twitter" /></a>
                        <a href="#"><img src={Img4} alt="YouTube" /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 . All Rights Reserved.</p>
                <div className="footer-links">
                    <a href="#">Guide</a>
                    <a href="#">Terms & Conditions</a>
                    <a href="#">Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
