import React from "react";
import "./Contactpage.css";
import { ContactForm } from "../../Components/Contactportion/ContactForm/ContactForm";

const Contactpage = () => {
  return (
    <>
      <div className="contactpage-container">
        <div className="contact-header">
          <h1>contact us</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis aut
          </p>
        </div>
        <div className="contact-content">
          <h2>keep in touch with us</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
            assumenda quibusdam similique
          </p>

          <div className="address-content">
            <div className="icon"></div>
            <div className="content">
              <h3>adress</h3>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus
                sequi nam repudiandae. Commodi et
              </p>
            </div>
          </div>
          <div className="phone-content">
            <div className="icon"></div>
            <div className="content">
              <h3>adress</h3>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus
                sequi nam repudiandae. Commodi et
              </p>
            </div>
          </div>
          <div className="email-content">
            <div className="icon"></div>
            <div className="content">
              <h3>adress</h3>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus
                sequi nam repudiandae. Commodi et
              </p>
            </div>
          </div>
        </div>
        {/* <ContactForm/> */}
      </div>
    </>
  );
};

export { Contactpage };
