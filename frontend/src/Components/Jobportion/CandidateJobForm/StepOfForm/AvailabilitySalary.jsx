import React from "react";

const AvailabilitySalary = ({ formData, handleChange, nextStep, prevStep }) => {
  return (
    <>
      <form>
        <fieldset>
          <legend>Availability & Salary Expectations</legend>

          {/* Work Type */}
          <label>
            Work Type
            <select
              name="workType"
              value={formData.workType}
              onChange={handleChange}
              required
            >
              <option value="">Select Work Type</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
            </select>
          </label>

          {/* Live Preference */}
          <label>
            Live Preference
            <select
              name="livePreference"
              value={formData.livePreference}
              onChange={handleChange}
              required
            >
              <option value="">Select Option</option>
              <option value="Live-In">Live-In</option>
              <option value="Live-Out">Live-Out</option>
            </select>
          </label>

          {/* Available Days */}
          <div className="checkbox-group">
            <p>Available Days:</p>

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
                  name="availableDays"
                  value={day}
                  checked={formData.availableDays.includes(day)}
                  onChange={handleChange}
                />
                {day}
              </label>
            ))}
          </div>

          {/* Time Slot */}
          <label>
            Preferred Time Slot
            <select
              name="timeSlot"
              value={formData.timeSlot}
              onChange={handleChange}
              required
            >
              <option value="">Select Time Slot</option>
              <option value="Morning">Morning (6AM - 12PM)</option>
              <option value="Afternoon">Afternoon (12PM - 5PM)</option>
              <option value="Evening">Evening (5PM - 10PM)</option>
              <option value="Full Day">Full Day</option>
              <option value="Custom">Custom Time</option>
            </select>
          </label>

          {/* Custom Time Field */}
          {formData.timeSlot === "Custom" && (
            <label>
              Enter Custom Time
              <input
                type="text"
                name="customTime"
                value={formData.customTime}
                onChange={handleChange}
                placeholder="e.g., 8AM - 2PM"
              />
            </label>
          )}

          {/* Expected Salary */}
          <label>
            Expected Salary
            <input
              type="number"
              name="expectedSalary"
              value={formData.expectedSalary}
              onChange={handleChange}
              required
            />
          </label>

          {/* Salary Type */}
          <label>
            Salary Type
            <select
              name="salaryType"
              value={formData.salaryType}
              onChange={handleChange}
              required
            >
              <option value="">Select Salary Type</option>
              <option value="Monthly">Monthly</option>
              <option value="Daily">Daily</option>
              <option value="Hourly">Hourly</option>
            </select>
          </label>

          {/* Willing to Travel */}
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="willingToTravel"
              checked={formData.willingToTravel}
              onChange={handleChange}
            />
            I am willing to travel to nearby areas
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

export { AvailabilitySalary };
