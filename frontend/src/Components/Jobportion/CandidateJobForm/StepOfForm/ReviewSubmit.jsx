import React from "react";
import { useFormContext } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const ReviewSubmit = ({ prevStep , loading }) => {
  const navigate = useNavigate();
  const {
    getValues,
    formState: { isValid },
  } = useFormContext();
  const formData = getValues();

  const handleSubmit = () => {
    if (isValid) {
      alert("Successfully Applied for a Job ✅");
      console.log("Form Data:", formData);
      navigate("/jobs");
    }
  };

  return (
    <section>
      <header>
        <h2>Review Your Application</h2>
        <p>Please review your details carefully before submitting.</p>
      </header>

      {/* PERSONAL INFORMATION */}
      <article className="review-section">
        <h3>Personal Information</h3>
        <p>
          <strong>Full Name:</strong> {formData.fullName}
        </p>
        <p>
          <strong>Father Name:</strong> {formData.fatherName}
        </p>
        <p>
          <strong>CNIC:</strong> {formData.cnic}
        </p>
        <p>
          <strong>Current Address:</strong> {formData.currentaddress}
        </p>
        <p>
          <strong>Permanent Address:</strong> {formData.parmenentaddress}
        </p>
        <p>
          <strong>Email:</strong> {formData.email}
        </p>
        <p>
          <strong>Phone:</strong> {formData.phone}
        </p>
        <p>
          <strong>Emergency Phone:</strong> {formData.emphone}
        </p>

        {formData.photo && formData.photo.name && (
          <p>
            <strong>Profile Photo:</strong> {formData.photo.name}
          </p>
        )}

        {formData.cnicphoto && formData.cnicphoto.name && (
          <p>
            <strong>CNIC Photo:</strong> {formData.cnicphoto.name}
          </p>
        )}
      </article>

      {/* SERVICE DETAILS */}
      <article className="review-section">
        <h3>Service Details</h3>
        <p>
          <strong>Selected Services:</strong>{" "}
          {formData.services?.length > 0
            ? formData.services.join(", ")
            : "None"}
        </p>
        <p>
          <strong>Skills:</strong> {formData.skills}
        </p>
        <p>
          <strong>Experience:</strong> {formData.experience} Years
        </p>
        <p>
          <strong>Languages:</strong> {formData.languages}
        </p>
        <p>
          <strong>Preferred Work Area:</strong> {formData.preferredArea}
        </p>
        <p>
          <strong>Certification:</strong> {formData.certification || "N/A"}
        </p>
        <p>
          <strong>Additional Info:</strong> {formData.additionalInfo || "N/A"}
        </p>
      </article>

      {/* AVAILABILITY */}
      <article className="review-section">
        <h3>Availability & Salary</h3>
        <p>
          <strong>Work Type:</strong> {formData.workType}
        </p>
        <p>
          <strong>Live Preference:</strong> {formData.livePreference}
        </p>
        <p>
          <strong>Available Days:</strong>{" "}
          {formData.availableDays?.length > 0
            ? formData.availableDays.join(", ")
            : "Not Selected"}
        </p>
        <p>
          <strong>Time Slot:</strong>{" "}
          {formData.timeSlot === "Custom"
            ? formData.customTime
            : formData.timeSlot}
        </p>
        <p>
          <strong>Expected Salary:</strong> {formData.expectedSalary} (
          {formData.salaryType})
        </p>
        <p>
          <strong>Willing To Travel:</strong>{" "}
          {formData.willingToTravel ? "Yes" : "No"}
        </p>
      </article>

      {/* BANK DETAILS */}
      <article className="review-section">
        <h3>Bank Details</h3>
        <p>
          <strong>Payment Method:</strong> {formData.paymentMethod}
        </p>
        <p>
          <strong>Bank Name:</strong> {formData.bankName}
        </p>
        <p>
          <strong>Account Holder:</strong> {formData.accountHolder}
        </p>
        <p>
          <strong>Account Number:</strong> {formData.accountNumber}
        </p>
        <p>
          <strong>IBAN:</strong> {formData.iban || "N/A"}
        </p>
        <p>
          <strong>Branch Code:</strong> {formData.branchCode || "N/A"}
        </p>
      </article>

      {/* TRUST SECTION */}
      <article className="review-section">
        <h3>Trust & Safety</h3>
        <p>
          <strong>Criminal Record:</strong> {formData.criminalRecord}
        </p>
        {formData.criminalRecord === "Yes" && (
          <p>
            <strong>Explanation:</strong> {formData.criminalExplanation}
          </p>
        )}
        <p>
          <strong>Health Condition:</strong>{" "}
          {formData.healthCondition || "None"}
        </p>
        {formData.policeVerification && formData.policeVerification.name && (
          <p>
            <strong>Police Verification File:</strong>{" "}
            {formData.policeVerification.name}
          </p>
        )}
        <p>
          <strong>Agreed to Platform Rules:</strong>{" "}
          {formData.agreePlatformRules ? "Yes" : "No"}
        </p>
      </article>

      {/* BUTTONS */}
      {/* <div className="button-group">
        <button type="button" onClick={prevStep}>
          Back
        </button>
        <button type="button" onClick={handleSubmit}>
          Submit Application
        </button>
      </div> */}

      <div className="button-group">
        <button type="button" onClick={prevStep} disabled={loading}>
          Back
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading || !isValid}
          style={{
            opacity: loading || !isValid ? 0.6 : 1,
            cursor: loading || !isValid ? "not-allowed" : "pointer",
          }}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Submitting...
            </>
          ) : (
            "Submit Application"
          )}
        </button>
      </div>
    </section>
  );
};

export { ReviewSubmit };
