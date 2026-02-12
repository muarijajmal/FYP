import React from "react";
import "./Footer.css";
import { Link, useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate("");
  return (
    <>
      <footer className="footer-container">
        <div className="company">
          <h1>
            <Link to="/">helping devs</Link>
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio fugiat
            quisquam sit. Saepe asperiores exercitationem voluptates, ratione
          </p>
        </div>
        <div className="pages">
          <Link to="/">Home</Link>
          <Link to="">About Us</Link>
          <Link to="">Services</Link>
          <Link to="">Hire a Maid</Link>
          <Link to="/Jobhome">Apply for Job</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div className="services">
          <Link to="">Maid</Link>
          <Link to="">Cook</Link>
          <Link to="">Babysitter</Link>
          <Link to="">Cleaner</Link>
          <Link to="">Elder Care</Link>
          <Link to="">Fumigation</Link>
        </div>
        <div className="about">
          <div className="location">
            <i className="fa-solid fa-map-pin"></i>
            <p>lahore, pakistan</p>
          </div>
          <div className="phone">
            <i className="fa-solid fa-phone"></i>
            <p>0321-0000000</p>
          </div>
          <div className="email">
            <i className="fa-solid fa-message"></i>
            <p>mano@gmail.com</p>
          </div>
          <div className="timing">
            <i className="fa-solid fa-clock"></i>
            <p>Mon–Sat(9am–7pm)</p>
          </div>
        </div>
        <div className="contact">
          <div className="icon">
            <i className="fa-brands fa-whatsapp"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-facebook-f"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
          <button onClick={() => navigate("/contact")}>Contact us</button>
        </div>
        <div className="copyright">
          <p>© 2026 Helping devs. All Rights Reserved.</p>
        </div>
        <div className="gototop">
          <Link to="/jobnavbar#jobtop">
            <i className="fa-solid fa-jet-fighter-up"></i>
          </Link>
        </div>
      </footer>
    </>
  );
};

export { Footer };
