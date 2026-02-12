import React from "react";
import "./Signup.css";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <>
      <div className="signup-container">
        <div className="content">
          <div className="left-content">
            <div className="image">
              <img src="/serviesphoto/hireemployee.avif" alt="" />
            </div>
            <div className="txt">
              <p>some text</p>
            </div>
            <div className="homebtn">
              <button>
                <Link to="/"> back to website</Link>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
            <div className="logo">
              <h1>helping devs</h1>
            </div>
          </div>
          <div className="right-content">
            <div className="heading">
              <h1>Create an account</h1>
            </div>
            <div className="para">
              <p>
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </div>
            <div className="inputs">
              <div className="name">
                <input type="text" placeholder="First Name" />
                <input type="text" placeholder="second Name" />
              </div>
              <div className="email">
                <input type="email" placeholder="Email" />
              </div>
              <div className="password">
                <input type="password" placeholder="Password" />
              </div>
            </div>
            <div className="terms">
              <input type="checkbox" />
              <p>
                i agree to the <Link to="/terms">terms and conditions</Link>
              </p>
            </div>
            <div className="btn">
              <button>create account</button>
            </div>
            <div className="para1">
              <div className="one"></div>
              <div className="two">
                <p>or register with</p>
              </div>
              <div className="three"></div>
            </div>
            <div className="buttons">
              <button className="google">
                <i className="fa-brands fa-google gradient-icon"></i>google
              </button>
              <button className="apple">
                <i className="fa-brands fa-apple"></i>apple
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Signup };
