import React, { useState } from "react";
import "./ClientJobPosting.css";
import { useNavigate } from "react-router-dom";

const ClientJobPosting = () => {
  const [jobData, setJobData] = useState({
    jobTitle: "",
    serviceType: "",
    description: "",

    city: "",
    area: "",
    fullAddress: "",

    workType: "",
    livePreference: "",
    workingDays: [],
    workingHours: "",
    startDate: "",

    genderPreference: "",
    experienceRequired: "",
    languageRequirement: "",

    salaryType: "",
    salaryBasis: "",
    overtimePolicy: "",

    specialInstructions: "",
    urgentHiring: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "workingDays") {
      setJobData({
        ...jobData,
        workingDays: checked
          ? [...jobData.workingDays, value]
          : jobData.workingDays.filter((day) => day !== value),
      });
    } else if (type === "checkbox") {
      setJobData({ ...jobData, [name]: checked });
    } else {
      setJobData({ ...jobData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(jobData);
    alert("Job Posted Successfully ✅");
  };

  const navigate = useNavigate();

  return (
    <>
      <main className="jobpost-wrapper">
        <div className="home-btn">
          <button onClick={() => navigate("/")}>
            <i className="fa-solid fa-arrow-right"></i>back to home
          </button>
        </div>
        <section className="jobpost-card">
          <header>
            <h1>Post a New Job</h1>
          </header>

          <form onSubmit={handleSubmit}>
            {/* BASIC JOB INFORMATION */}
            <fieldset>
              <legend>Basic Job Information</legend>

              <label>
                Job Title
                <input
                  type="text"
                  name="jobTitle"
                  value={jobData.jobTitle}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Service Type
                <select
                  name="serviceType"
                  value={jobData.serviceType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Service</option>
                  <option>House Cleaning</option>
                  <option>Cooking</option>
                  <option>Babysitting</option>
                  <option>Elderly Care</option>
                  <option>Driver</option>
                  <option>Laundry</option>
                </select>
              </label>

              <label>
                Job Description
                <textarea
                  name="description"
                  value={jobData.description}
                  onChange={handleChange}
                  required
                />
              </label>
            </fieldset>

            {/* LOCATION */}
            <fieldset>
              <legend>Location Details</legend>

              <label>
                City
                <input
                  type="text"
                  name="city"
                  value={jobData.city}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Area / Sector
                <input
                  type="text"
                  name="area"
                  value={jobData.area}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Full Address
                <textarea
                  name="fullAddress"
                  value={jobData.fullAddress}
                  onChange={handleChange}
                  required
                />
              </label>
            </fieldset>

            {/* WORK REQUIREMENTS */}
            <fieldset>
              <legend>Work Requirements</legend>

              <label>
                Work Type
                <select
                  name="workType"
                  value={jobData.workType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>Full-Time</option>
                  <option>Part-Time</option>
                </select>
              </label>

              <label>
                Live Preference
                <select
                  name="livePreference"
                  value={jobData.livePreference}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>Live-In</option>
                  <option>Live-Out</option>
                </select>
              </label>

              <div className="checkbox-group">
                <p>Working Days</p>
                {[
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ].map((day) => (
                  <label key={day}>
                    <input
                      type="checkbox"
                      name="workingDays"
                      value={day}
                      checked={jobData.workingDays.includes(day)}
                      onChange={handleChange}
                    />
                    {day}
                  </label>
                ))}
              </div>

              <label>
                Working Hours
                <input
                  type="text"
                  name="workingHours"
                  value={jobData.workingHours}
                  onChange={handleChange}
                  placeholder="e.g., 9 AM - 5 PM"
                  required
                />
              </label>

              <label>
                Start Date
                <input
                  type="date"
                  name="startDate"
                  value={jobData.startDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Gender Preference
                <select
                  name="genderPreference"
                  value={jobData.genderPreference}
                  onChange={handleChange}
                >
                  <option value="">No Preference</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </label>

              <label>
                Experience Required (Years)
                <input
                  type="number"
                  name="experienceRequired"
                  value={jobData.experienceRequired}
                  onChange={handleChange}
                />
              </label>

              <label>
                Language Requirement
                <input
                  type="text"
                  name="languageRequirement"
                  value={jobData.languageRequirement}
                  onChange={handleChange}
                />
              </label>
            </fieldset>

            {/* SALARY SECTION */}
            <fieldset>
              <legend>Salary & Payment Details</legend>

              <label>
                Salary Offered
                <select
                  name="salaryType"
                  value={jobData.salaryType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>Fixed</option>
                  <option>Negotiable</option>
                </select>
              </label>

              <label>
                Salary Basis
                <select
                  name="salaryBasis"
                  value={jobData.salaryBasis}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>Monthly</option>
                  <option>Daily</option>
                </select>
              </label>

              <label>
                Overtime Policy
                <textarea
                  name="overtimePolicy"
                  value={jobData.overtimePolicy}
                  onChange={handleChange}
                  placeholder="Mention overtime rules if applicable"
                />
              </label>
            </fieldset>

            {/* SPECIAL INSTRUCTIONS */}
            <fieldset>
              <legend>Additional Information</legend>

              <label>
                Special Instructions
                <textarea
                  name="specialInstructions"
                  value={jobData.specialInstructions}
                  onChange={handleChange}
                />
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="urgentHiring"
                  checked={jobData.urgentHiring}
                  onChange={handleChange}
                />
                Mark as Urgent Hiring
              </label>
            </fieldset>

            <button type="submit" className="submit-btn">
              Post Job
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export { ClientJobPosting };
