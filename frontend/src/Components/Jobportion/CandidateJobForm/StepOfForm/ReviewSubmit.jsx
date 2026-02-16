import React from "react";

const ReviewSubmit = ({ formData, prevStep, handleSubmit }) => {
  return (
    <>
    <section>
      <header>
        <h2>Review Your Application</h2>
      </header>

      <article className="review-box">
        <p><strong>Full Name:</strong> {formData.fullName}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>

        <p><strong>Service Type:</strong> {formData.serviceType}</p>
        <p><strong>Skills:</strong> {formData.skills}</p>
        <p><strong>Experience:</strong> {formData.experience} years</p>

        <p><strong>Availability:</strong> {formData.availability}</p>
        <p><strong>Expected Salary:</strong> {formData.salary}</p>

        <p><strong>Bank Name:</strong> {formData.bankName}</p>
        <p><strong>Account Number:</strong> {formData.accountNumber}</p>
      </article>

      <div className="button-group">
        <button type="button" onClick={prevStep}>
          Back
        </button>
        <button type="button" onClick={handleSubmit}>
          Submit Application
        </button>
      </div>
    </section>
    </>
  );
};

export  {ReviewSubmit};
