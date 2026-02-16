import React from "react";

const BankTrust = ({ formData, handleChange, nextStep, prevStep }) => {
  return (
    <>
      <form>
        <fieldset>
          <legend>Bank Details</legend>

          <label>
            Preferred Payment Method
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              required
            >
              <option value="">Select Method</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="JazzCash">JazzCash</option>
              <option value="EasyPaisa">EasyPaisa</option>
            </select>
          </label>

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
            Account Holder Name
            <input
              type="text"
              name="accountHolder"
              value={formData.accountHolder}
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

          <label>
            IBAN (Optional)
            <input
              type="text"
              name="iban"
              value={formData.iban}
              onChange={handleChange}
            />
          </label>

          <label>
            Branch Code (Optional)
            <input
              type="text"
              name="branchCode"
              value={formData.branchCode}
              onChange={handleChange}
            />
          </label>
        </fieldset>

        <fieldset>
          <legend>Trust & Safety Declaration</legend>

          <label>
            Do you have any criminal record?
            <select
              name="criminalRecord"
              value={formData.criminalRecord}
              onChange={handleChange}
              required
            >
              <option value="">Select Option</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
          </label>

          {formData.criminalRecord === "Yes" && (
            <label>
              Please Explain
              <textarea
                name="criminalExplanation"
                value={formData.criminalExplanation}
                onChange={handleChange}
                placeholder="Provide details..."
              />
            </label>
          )}

          <label>
            Health Condition Declaration
            <textarea
              name="healthCondition"
              value={formData.healthCondition}
              onChange={handleChange}
              placeholder="Mention any health condition if applicable"
            />
          </label>

          <label>
            Upload Police Verification (Optional)
            <input
              type="file"
              name="policeVerification"
              accept=".pdf,.jpg,.png"
              onChange={handleChange}
            />
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="agreePlatformRules"
              checked={formData.agreePlatformRules}
              onChange={handleChange}
              required
            />
            I confirm that all provided information is accurate and I agree to
            the platform rules & policies.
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
