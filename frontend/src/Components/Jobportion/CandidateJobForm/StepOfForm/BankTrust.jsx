import React from "react";
import { useFormContext } from "react-hook-form";
import "../CandidateForm.css";

const BankTrust = ({ nextStep, prevStep }) => {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();

  const criminalRecord = watch("criminalRecord");

  return (
    <>
      <div className="from-section">
        <h2>Bank Details</h2>
        <div className="grid-4">
          <div className="input-group">
            <label>
              Preferred Payment Method
              <select {...register("paymentMethod")}>
                <option value="">Select Method</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="JazzCash">JazzCash</option>
                <option value="EasyPaisa">EasyPaisa</option>
              </select>
              {errors.paymentMethod && (
                <span className="error-msg">
                  {errors.paymentMethod.message}
                </span>
              )}
            </label>
          </div>
          <div className="input-group">
            <label>
              Bank Name
              <input type="text" {...register("bankName")} />
              {errors.bankName && (
                <span className="error-msg">{errors.bankName.message}</span>
              )}
            </label>
          </div>
          <div className="input-group">
            <label>
              Account Holder Name
              <input type="text" {...register("accountHolder")} />
              {errors.accountHolder && (
                <span className="error-msg">
                  {errors.accountHolder.message}
                </span>
              )}
            </label>
          </div>
          <div className="input-group">
            <label>
              Account Number
              <input type="text" {...register("accountNumber")} />
              {errors.accountNumber && (
                <span className="error-msg">
                  {errors.accountNumber.message}
                </span>
              )}
            </label>
          </div>
          <div className="input-group">
            <label>
              IBAN (Optional)
              <input type="text" {...register("iban")} />
            </label>
          </div>
          <div className="input-group">
            <label>
              Branch Code (Optional)
              <input type="text" {...register("branchCode")} />
            </label>
          </div>
        </div>

        <fieldset>
          <legend>Trust & Safety Declaration</legend>
          <div className="input-group">
            <label>
              Do you have any criminal record?
              <select {...register("criminalRecord")}>
                <option value="">Select Option</option>
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
              {errors.criminalRecord && (
                <span className="error-msg">
                  {errors.criminalRecord.message}
                </span>
              )}
            </label>
          </div>

          {criminalRecord === "Yes" && (
            <div className="input-group">
              <label>
                Please Explain
                <textarea
                  {...register("criminalExplanation")}
                  placeholder="Provide details..."
                />
                {errors.criminalExplanation && (
                  <span className="error-msg">
                    {errors.criminalExplanation.message}
                  </span>
                )}
              </label>
            </div>
          )}
          <div className="input-group">
            <label>
              Health Condition Declaration
              <textarea
                {...register("healthCondition")}
                placeholder="Mention any health condition if applicable"
              />
            </label>
          </div>
          <div className="input-group">
            <label>
              Upload Police Verification (Optional)
              <input
                type="file"
                accept=".pdf,.jpg,.png"
                {...register("policeVerification")}
              />
            </label>
          </div>

          <label className="checkbox-group">
            <input
              type="checkbox"
              id="policeverfify"
              {...register("agreePlatformRules")}
            />
            I confirm that all provided information is accurate and I agree to
            the platform rules & policies.
            {errors.agreePlatformRules && (
              <span className="error-msg">
                {errors.agreePlatformRules.message}
              </span>
            )}
          </label>

          <div className="form-actions">
            <button type="button" onClick={prevStep} className="btn-prev">
              Back
            </button>
            <button type="button" onClick={nextStep} className="btn-next">
              Review
            </button>
          </div>
        </fieldset>
      </div>
    </>
  );
};

export { BankTrust };
