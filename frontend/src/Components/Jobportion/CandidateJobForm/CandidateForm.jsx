import React, { useState } from "react";
import "./CandidateForm.css";
import { PersonalInfo } from "./StepOfForm/PersonalInfo";
import { ServiceDetails } from "./StepOfForm/ServiceDetails";
import { AvailabilitySalary } from "./StepOfForm/AvailabilitySalary";
import { BankTrust } from "./StepOfForm/BankTrust";
import { ReviewSubmit } from "./StepOfForm/ReviewSubmit";
import { ProgressBar } from "./ProgressBar";

const CandidateForm = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    // Personal Info
    fullName: "",
    email: "",
    phone: "",
    photo: null,

    // Service Details
    serviceType: "",
    skills: "",
    experience: "",

    // Availability
    availability: "",
    salary: "",

    // Bank & Trust
    bankName: "",
    accountNumber: "",
    agreeTerms: false,
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = () => {
    alert("Successfully Applied for a Job ✅");
    console.log(formData);
  };

  return (
    <>
      <main className="form-wrapper">
        <section className="form-card">
          <header>
            <h1>Job Application Form</h1>
          </header>

          <ProgressBar step={step} />

          {step === 1 && (
            <PersonalInfo
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
            />
          )}

          {step === 2 && (
            <ServiceDetails
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 3 && (
            <AvailabilitySalary
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 4 && (
            <BankTrust
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 5 && (
            <ReviewSubmit
              formData={formData}
              prevStep={prevStep}
              handleSubmit={handleSubmit}
            />
          )}
        </section>
      </main>

      {/* <ProgressBar />

      <PersonalInfo />
      <ServiceDetails />
      <AvailabilitySalary />
      <BankTrust />
      <ReviewSubmit /> */}

      {/* <div className="jobform-container">
        <div className="job-header">
          <h1>hire an Empolyee </h1>
          <div className="pages">
            <Link to="/jobhome">Home</Link>
            <Link to="#">job</Link>
            <Link to="#">create</Link>
          </div>
        </div>
        <div className="jobform">
          <div className="personal-section">
            <h2>personal information</h2>
            <div className="inputs">
              <label>
                full name(پورا نام): <br />
                <input type="text" placeholder="Name" />
              </label>
              <label>
                father/Husband Name: <br />
                <input type="text" placeholder="father/husband name" />
              </label>
              <label>
                Date of Birth (تاریخ پیدائش): <br />
                <input type="date" placeholder="date of birth" />
              </label>
              <label>
                Age (عمر): <br />
                <input type="text" placeholder="enter your age" />
              </label>

              <label>
                Gender: <br />
                <select>
                  <option value="">Male</option>
                  <option value="">Female</option>
                </select>
              </label>
              <label>
                CNIC Number (شناختی کارڈ نمبر): <br />
                <input type="text" placeholder="33100-7000000-0" />
              </label>
              <label>
                CNIC Copy (front + back): <br /> <input type="text" />
              </label>
              <label>
                Mobile Number: <br />
                <input type="text" placeholder="contact- number" />
              </label>
              <label>
                Emergency Contact Number: <br />
                <input type="text" placeholder="emergency-contact number" />
              </label>
              <label>
                Current Address (موجودہ پتہ): <br />
                <textarea type="text" placeholder="address" />
              </label>
              <label>
                Permanent Address (مستقل پتہ): <br />
                <textarea type="text" placeholder="address" />
              </label>
            </div>
          </div>
          <div className="skills-section">
            <h2>skill & experience</h2>
            <label>
              total years of experience:
              <input type="text" placeholder="experience" />
            </label>
            <h3>Skills Checklist</h3>
            <div className="checkboxs">
              <label>
                Cleaning
                <input type="checkbox" />
              </label>
              <label>
                Cooking
                <input type="checkbox" />
              </label>
              <label>
                Elderly Care
                <input type="checkbox" />
              </label>
              <label>
                Babysitting
                <input type="checkbox" />
              </label>
              <label>
                laundry
                <input type="checkbox" />
              </label>
            </div>
          </div>
          <div className="jobtype-section">
            <h2>Availabilty / WORK SCHEDULE</h2>
            <div className="jobtype-content">
              <div className="same">
                <h2>job type:</h2>
                <label>
                  Full time <input type="radio" />
                </label>
                <label>
                  part time <input type="radio" />
                </label>
              </div>
              <div className="same">
                <h2>stay type:</h2>
                <label>
                  stay in
                  <input type="radio" />
                </label>
                <label>
                  stay out <input type="radio" />
                </label>
              </div>
              <div className="same">
                <h2> working hours: </h2>
                <label>
                  starting time:
                  <input type="text" />
                </label>
                <label>
                  ending time:
                  <input type="text" />
                </label>
                <label>
                  expected salary
                  <input type="text" />
                </label>
                <label>
                  willing to travel? <input type="text" />
                </label>
              </div>
            </div>
          </div>
          <div className="bank-details">
            <label>
              bank name
              <input type="text" />
            </label>
            <label>
              account number
              <input type="text" />
            </label>
            <label>
              account holder name
              <input type="text" />
            </label>
           
          </div>
          <div className="trust-section">
            <label>any criminal record decleration? <input type="text" /></label>
            <label>health condition<input type="text" /></label>
            <label>agreement to platform rules<input type="checkbox" /></label>
            <label >police verification <input type="text" /></label>
           
          </div>
          <div className="btn">
            <button>Submit</button>
          </div>
        </div>
      </div> */}
    </>
  );
};

export { CandidateForm };
