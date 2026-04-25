import React from "react";
import { useFormContext } from "react-hook-form";

const AvailabilitySalary = ({ nextStep, prevStep }) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const selectedDays = watch("availableDays") || [];
  const timeSlot = watch("timeSlot");
  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleDayChange = (day, checked) => {
    const currentDays = [...selectedDays];
    if (checked) {
      currentDays.push(day);
    } else {
      const index = currentDays.indexOf(day);
      if (index > -1) currentDays.splice(index, 1);
    }
    setValue("availableDays", currentDays, { shouldValidate: true });
  };

  return (
    <form>
      <fieldset>
        <legend>Availability & Salary Expectations</legend>

        <label>
          Work Type
          <select {...register("workType")}>
            <option value="">Select Work Type</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
          </select>
          {errors.workType && (
            <span className="error-message">{errors.workType.message}</span>
          )}
        </label>

        <label>
          Live Preference
          <select {...register("livePreference")}>
            <option value="">Select Option</option>
            <option value="Live-In">Live-In</option>
            <option value="Live-Out">Live-Out</option>
          </select>
          {errors.livePreference && (
            <span className="error-message">
              {errors.livePreference.message}
            </span>
          )}
        </label>

        <div className="checkbox-group">
          <p>Available Days:</p>
          {daysOfWeek.map((day) => (
            <label key={day}>
              <input
                type="checkbox"
                checked={selectedDays.includes(day)}
                onChange={(e) => handleDayChange(day, e.target.checked)}
              />
              {day}
            </label>
          ))}
        </div>
        {errors.availableDays && (
          <span className="error-message">{errors.availableDays.message}</span>
        )}

        <label>
          Preferred Time Slot
          <select {...register("timeSlot")}>
            <option value="">Select Time Slot</option>
            <option value="Morning">Morning (6AM - 12PM)</option>
            <option value="Afternoon">Afternoon (12PM - 5PM)</option>
            <option value="Evening">Evening (5PM - 10PM)</option>
            <option value="Full Day">Full Day</option>
            <option value="Custom">Custom Time</option>
          </select>
          {errors.timeSlot && (
            <span className="error-message">{errors.timeSlot.message}</span>
          )}
        </label>

        {timeSlot === "Custom" && (
          <label>
            Enter Custom Time
            <input
              type="text"
              {...register("customTime")}
              placeholder="e.g., 8AM - 2PM"
            />
            {errors.customTime && (
              <span className="error-message">{errors.customTime.message}</span>
            )}
          </label>
        )}

        <label>
          Expected Salary
          <input
            type="number"
            {...register("expectedSalary", { valueAsNumber: true })}
          />
          {errors.expectedSalary && (
            <span className="error-message">
              {errors.expectedSalary.message}
            </span>
          )}
        </label>

        <label>
          Salary Type
          <select {...register("salaryType")}>
            <option value="">Select Salary Type</option>
            <option value="Monthly">Monthly</option>
            <option value="Daily">Daily</option>
            <option value="Hourly">Hourly</option>
          </select>
          {errors.salaryType && (
            <span className="error-message">{errors.salaryType.message}</span>
          )}
        </label>

        <label className="checkbox-label">
          <input type="checkbox" {...register("willingToTravel")} />I am willing
          to travel to nearby areas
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
  );
};

export { AvailabilitySalary };
