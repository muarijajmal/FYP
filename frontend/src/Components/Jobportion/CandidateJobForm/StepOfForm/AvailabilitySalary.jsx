import React, { useState } from "react";

const AvailabilitySalary = ({   nextStep, prevStep }) => {
  const [data, setData] = useState({
    // Availability
    workType: "", // Full-Time / Part-Time
    livePreference: "", // Live-In / Live-Out
    availableDays: [], // Checkbox array
    timeSlot: "", // Morning / Evening / Custom
    customTime: "", // If custom selected
    expectedSalary: "",
    salaryType: "", // Monthly / Daily / Hourly
    willingToTravel: false,
  });

  const handleChange = (e) => {
    const { value ,name, type, checked } = e.target;

    if (name === "availableDays" && type === "checkbox") {
      setData({
        ...data,
        availableDays: checked
          ? [...data.availableDays, value]
          : data.availableDays.filter((day) => day !== value),
      });
    } else if (type === "checkbox") {
      setData({ ...data, [name]: value });
    } else {
      setData({ ...data, [name]: value });
    }
  };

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
              value={data.workType}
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
              value={data.livePreference}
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
                  checked={data.availableDays.includes(day)}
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
              value={data.timeSlot}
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
          {data.timeSlot === "Custom" && (
            <label>
              Enter Custom Time
              <input
                type="text"
                name="customTime"
                value={data.customTime}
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
              value={data.expectedSalary}
              onChange={handleChange}
              required
            />
          </label>

          {/* Salary Type */}
          <label>
            Salary Type
            <select
              name="salaryType"
              value={data.salaryType}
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
              checked={data.willingToTravel}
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
