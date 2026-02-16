import React from "react";

const AvailabilitySalary = ({ formData, handleChange, nextStep, prevStep }) => {
  return (
    <>
      <form>
        <fieldset>
          <legend>Availability & Salary</legend>

          <label>
            Availability Type
            <select
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              required
            >
              <option value="">Select Availability</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Live-In">Live-In</option>
              <option value="Live-Out">Live-Out</option>
            </select>
          </label>

          <label>
            Expected Salary (Monthly)
            <input
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              required
            />
          </label>

          <div className="button-group">
            <button type="button" onClick={prevStep}>
              Back
            </button>
            <button type="button" onClick={nextStep}>
              Next
            </button>
          </div>
        </fieldset>
      </form>
    </>
  );
};

export  {AvailabilitySalary};
