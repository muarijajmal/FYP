import React from "react";
import "./Jobform.css";

const Jobform = () => {
  return (
    <>
      <div className="jobform-container">
        <div className="job-header">
          <h1>create a job </h1>
          <div className="pages">
            <a href="#">Home</a>
            <a href="#">job</a>
            <a href="#">create</a>
          </div>
        </div>
        <div className="jobform">
          <div className="personal-section">
            <h1>personal information</h1>
            <div className="inputs">
              <label>
                full name(پورا نام): <br />{" "}
                <input type="text" placeholder="Name" />
              </label>
              <label>
                father/Husband Name: <br />{" "}
                <input type="text" placeholder="father/husband name" />
              </label>
              <label>
                Date of Birth (تاریخ پیدائش): <br />{" "}
                <input type="date" placeholder="date of birth" />
              </label>
              <label>
                Age (عمر): <br />
                <input type="text" placeholder="enter your age" />
              </label>
              {/* <label>
              Gender: <br /> <input type="text" placeholder="gender" />
            </label> */}
              <label>
                {" "}
                Gender: <br />
                <select>
                  <option value="">Male</option>
                  <option value="">Female</option>
                </select>
              </label>
              <label>
                CNIC Number (شناختی کارڈ نمبر): <br />{" "}
                <input type="text" placeholder="33100-7126028-8" />
              </label>
              <label>
                CNIC Copy (front + back): <br /> <input type="text" />
              </label>
              <label>
                Mobile Number: <br />
                <input type="text" placeholder="contact- number" />
              </label>
              <label>
                Emergency Contact Number: <br />{" "}
                <input type="text" placeholder="emergency-contact number" />
              </label>
              <label>
                Current Address (موجودہ پتہ): <br />{" "}
                <textarea type="text" placeholder="address" />
              </label>
              <label>
                Permanent Address (مستقل پتہ): <br />{" "}
                <textarea type="text" placeholder="address" />
              </label>
            </div>
          </div>
          <div className="skills-section">
            <h1>skill & experience</h1>
            <label>
              total years of experience:
              <input type="text" placeholder="experience" />
            </label>
            <div className="checkboxs">
              <p>Skills Checklist:</p>
              <label>
                Cleaning
                <input type="checkbox" />
              </label>
              <label>
                {" "}
                Cooking
                <input type="checkbox" />
              </label>
              <label>
                {" "}
                Child Care
                <input type="checkbox" />
              </label>
              <label>
                {" "}
                Elderly Care
                <input type="checkbox" />
              </label>
              <label>
                {" "}
                Babysitting
                <input type="checkbox" />
              </label>
              <label>
                {" "}
                Utensils Cleaning
                <input type="checkbox" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Jobform };
