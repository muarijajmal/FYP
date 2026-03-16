import React from "react";

const ReviewSubmit = ({
  personal,
  ServiceDetail,
  Availability,
  Bank,
  prevStep,
}) => {
  const handleSubmit = () => {
    alert("Successfully Applied for a Job ✅");
    const formData = {
      personal,
      ServiceDetail,
      Availability,
      Bank,
    };
    console.log(formData);
  };
  return (
    <>
      <section>
        <header>
          <h2>Review Your Application</h2>
          <p>Please review your details carefully before submitting.</p>
        </header>

        {/* PERSONAL INFORMATION */}
        <article className="review-section">
          <h3>Personal Information</h3>
          <p>
            <strong>Full Name:</strong> {personal.fullName}
          </p>
          <p>
            <strong>Father Name:</strong> {personal.fathername}
          </p>
          <p>
            <strong>CNIC:</strong> {personal.cnic}
          </p>
          <p>
            <strong>Current Address:</strong> {personal.currentaddress}
          </p>
          <p>
            <strong>Permanent Address:</strong> {personal.parmenentaddress}
          </p>
          <p>
            <strong>Email:</strong> {personal.email}
          </p>
          <p>
            <strong>Phone:</strong> {personal.phone}
          </p>

          {personal.photo && (
            <p>
              <strong>Profile Photo:</strong> {personal.photo.name}
            </p>
          )}

          {personal.cnicphoto && (
            <p>
              <strong>CNIC Photo:</strong> {personal.cnicphoto.name}
            </p>
          )}
        </article>

        {/* SERVICE DETAILS */}
        <article className="review-section">
          <h3>Service Details</h3>
          <p>
            <strong>Selected Services:</strong>
            {ServiceDetail?.services?.length > 0
              ? ServiceDetail.services.join(", ")
              : "None"}
          </p>

          <p>
            <strong>Experience:</strong> {ServiceDetail.experience} Years
          </p>
          <p>
            <strong>Languages:</strong> {ServiceDetail.languages}
          </p>
          <p>
            <strong>Preferred Work Area:</strong> {ServiceDetail.preferredArea}
          </p>
          <p>
            <strong>Certification:</strong>
            {ServiceDetail.certification || "N/A"}
          </p>
          <p>
            <strong>Additional Info:</strong>
            {ServiceDetail.additionalInfo || "N/A"}
          </p>
        </article>

        {/* AVAILABILITY */}
        <article className="review-section">
          <h3>Availability & Salary</h3>
          <p>
            <strong>Work Type:</strong> {Availability.workType}
          </p>
          <p>
            <strong>Live Preference:</strong>
            {Availability.livePreference}
          </p>

          <p>
            <strong>Available Days:</strong>
            {Availability?.availableDays?.length > 0
              ? Availability.availableDays.join(", ")
              : "Not Selected"}
          </p>

          <p>
            <strong>Time Slot:</strong>
            {Availability.timeSlot === "Custom"
              ? Availability.customTime
              : Availability.timeSlot}
          </p>

          <p>
            <strong>Expected Salary:</strong>
            {Availability.expectedSalary} ({Availability.salaryType})
          </p>

          <p>
            <strong>Willing To Travel:</strong>
            {Availability.willingToTravel ? "Yes" : "No"}
          </p>
        </article>

        {/* BANK DETAILS */}
        <article className="review-section">
          <h3>Bank Details</h3>
          <p>
            <strong>Payment Method:</strong> {Bank.paymentMethod}
          </p>
          <p>
            <strong>Bank Name:</strong> {Bank.bankName}
          </p>
          <p>
            <strong>Account Holder:</strong> {Bank.accountHolder}
          </p>
          <p>
            <strong>Account Number:</strong> {Bank.accountNumber}
          </p>
          <p>
            <strong>IBAN:</strong> {Bank.iban || "N/A"}
          </p>
          <p>
            <strong>Branch Code:</strong> {Bank.branchCode || "N/A"}
          </p>
        </article>

        {/* TRUST SECTION */}
        <article className="review-section">
          <h3>Trust & Safety</h3>

          <p>
            <strong>Criminal Record:</strong> {Bank.criminalRecord}
          </p>

          {Bank.criminalRecord === "Yes" && (
            <p>
              <strong>Explanation:</strong> {Bank.criminalExplanation}
            </p>
          )}

          <p>
            <strong>Health Condition:</strong>
            {Bank.healthCondition || "None"}
          </p>

          {Bank.policeVerification && (
            <p>
              <strong>Police Verification File:</strong>
              {Bank.policeVerification.name}
            </p>
          )}

          <p>
            <strong>Agreed to Platform Rules:</strong>
            {Bank.agreePlatformRules ? "Yes" : "No"}
          </p>
        </article>

        {/* BUTTONS */}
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

export { ReviewSubmit };
