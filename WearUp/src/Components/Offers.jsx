import React from "react";
import Img1 from "../assets/google.svg";
import Img2 from "../assets/facebook.svg";
import '../App.css';


const Offers = () => {
  return (
    <section className="signup-section">
      <div className="signup-container">
        <div className="signup-benefits">
          <h2>Sign Up. Shop Smart. Save More.</h2>
          <p>Join WearUP & unlock:</p>
          <ul>
            <li>🧡 A FREE welcome gift just for signing up</li>
            <li>💎 2x Points on every purchase</li>
            <li>🎫 Monthly members-only discount vouchers</li>
            <li>🔥 Exclusive deals up to 50% off</li>
          </ul>
        </div>

        <div className="signup-form">
          <form>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Password" required />
            <div className="checkbox-container">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to all the Terms and Privacy Policy
              </label>
            </div>
            <button type="submit">SIGN UP</button>
            <div className="social-signup">
              <p>Or</p>
              <div className="social-buttons">
                {" "}
                <img src={Img1} alt="Google" className="social-icon" />
                <div className="button-div">Sign in with Facebook</div>
              </div>{" "}
              <div className="social-buttons">
                {" "}
                <img src={Img2} alt="Facebook" className="social-icon" />
                <div className="button-div">Sign in with Facebook</div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Offers;
