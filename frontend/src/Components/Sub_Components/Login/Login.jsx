import React from "react";
import "./Login.css";
import { Link } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const [data, setData] = useState(false);
  return (
    <>
      <div className="login-container">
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
              <h1>Login</h1>
            </div>
            <div className="para">
              <p>
                Don't have an account? <Link to="/signup">Sign Up</Link>
              </p>
            </div>
            <div className="email">
              <input type="email" placeholder="Email" name="email"/>
            </div>
            <div className="password">
              <input type="password" placeholder="Password" name="password" />
            </div>
            <div className="terms">
              <div className="term1">
                <input type="checkbox" />
                <p>remember me</p>
              </div>
              <div className="term2">
                <Link to="">forget password?</Link>
              </div>
            </div>
            <div className="btn">
              <button> submit</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Login };
