import React from "react";
import { useFormContext } from "react-hook-form";

const BankTrust = ({ nextStep, prevStep }) => {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();

  const criminalRecord = watch("criminalRecord");

  return (
    <>
      <form>
        <fieldset>
          <legend>Bank Details</legend>

          <label>
            Preferred Payment Method
            <select {...register("paymentMethod")}>
              <option value="">Select Method</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="JazzCash">JazzCash</option>
              <option value="EasyPaisa">EasyPaisa</option>
            </select>
            {errors.paymentMethod && (
              <span className="error-message">
                {errors.paymentMethod.message}
              </span>
            )}
          </label>

          <label>
            Bank Name
            <input type="text" {...register("bankName")} />
            {errors.bankName && (
              <span className="error-message">{errors.bankName.message}</span>
            )}
          </label>

          <label>
            Account Holder Name
            <input type="text" {...register("accountHolder")} />
            {errors.accountHolder && (
              <span className="error-message">
                {errors.accountHolder.message}
              </span>
            )}
          </label>

          <label>
            Account Number
            <input type="text" {...register("accountNumber")} />
            {errors.accountNumber && (
              <span className="error-message">
                {errors.accountNumber.message}
              </span>
            )}
          </label>

          <label>
            IBAN (Optional)
            <input type="text" {...register("iban")} />
          </label>

          <label>
            Branch Code (Optional)
            <input type="text" {...register("branchCode")} />
          </label>
        </fieldset>

        <fieldset>
          <legend>Trust & Safety Declaration</legend>

          <label>
            Do you have any criminal record?
            <select {...register("criminalRecord")}>
              <option value="">Select Option</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {errors.criminalRecord && (
              <span className="error-message">
                {errors.criminalRecord.message}
              </span>
            )}
          </label>

          {criminalRecord === "Yes" && (
            <label>
              Please Explain
              <textarea
                {...register("criminalExplanation")}
                placeholder="Provide details..."
              />
              {errors.criminalExplanation && (
                <span className="error-message">
                  {errors.criminalExplanation.message}
                </span>
              )}
            </label>
          )}

          <label>
            Health Condition Declaration
            <textarea
              {...register("healthCondition")}
              placeholder="Mention any health condition if applicable"
            />
          </label>

          <label>
            Upload Police Verification (Optional)
            <input
              type="file"
              accept=".pdf,.jpg,.png"
              {...register("policeVerification")}
            />
          </label>

          <label className="checkbox-label">
            <input type="checkbox" {...register("agreePlatformRules")} />I
            confirm that all provided information is accurate and I agree to the
            platform rules & policies.
            {errors.agreePlatformRules && (
              <span className="error-message">
                {errors.agreePlatformRules.message}
              </span>
            )}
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
