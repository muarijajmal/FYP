import React from "react";

const BankTrust = ({ formData, handleChange, nextStep, prevStep }) => {
  return (
    <>
      <form>
        <fieldset>
          <legend>Bank Details & Trust Declaration</legend>

          <label>
            Bank Name
            <input
              type="text"
              name="bankName"
              value={formData.bankName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Account Number
            <input
              type="text"
              name="accountNumber"
              value={formData.accountNumber}
              onChange={handleChange}
              required
            />
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              required
            />
            I confirm that all information is correct and I agree to the
            platform terms.
          </label>

          <div className="button-group">
            <button type="button" onClick={prevStep}>
              Back
            </button>
            <button type="button" onClick={nextStep}>
              Review
            </button>
          </div>
        </fieldset>
      </form>
    </>
  );
};

export { BankTrust };
