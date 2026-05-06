import React from "react";
import { useFormContext } from "react-hook-form";
import { Clock, ChevronLeft } from "lucide-react";

export const AvailabilitySalary = ({ nextStep, prevStep }) => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext();
  const timeSlot = watch("timeSlot");

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="form-section">
      <h2>
        <Clock size={20} /> Availability & Compensation
      </h2>

      <div className="grid-2">
        <div className="input-group">
          <label>
            Work Type <span>*</span>
          </label>
          <select {...register("workType")}>
            <option value="">Select...</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
          </select>
          {errors.workType && (
            <p className="error-msg">{errors.workType.message}</p>
          )}
        </div>

        <div className="input-group">
          <label>
            Live Preference <span>*</span>
          </label>
          <select {...register("livePreference")}>
            <option value="">Select...</option>
            <option value="Live-In">Live-In (Stay at home)</option>
            <option value="Live-Out">Live-Out (Commute)</option>
          </select>
          {errors.livePreference && (
            <p className="error-msg">{errors.livePreference.message}</p>
          )}
        </div>
      </div>

      <div className="input-group">
        <label>
          Available Days <span>*</span>
        </label>
        <div className="services-grid">
          {days.map((day) => (
            <div key={day} className="service-tag">
              <input
                type="checkbox"
                id={day}
                value={day}
                {...register("availableDays")}
              />
              <label htmlFor={day}>{day}</label>
            </div>
          ))}
        </div>
        {errors.availableDays && (
          <p className="error-msg">{errors.availableDays.message}</p>
        )}
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>
            Preferred Time Slot <span>*</span>
          </label>
          <select {...register("timeSlot")}>
            <option value="">Select...</option>
            <option value="Morning (8AM - 2PM)">Morning (8AM - 2PM)</option>
            <option value="Evening (3PM - 10PM)">Evening (3PM - 10PM)</option>
            <option value="Night (10PM - 6AM)">Night (10PM - 6AM)</option>
            <option value="Custom">Custom Time</option>
          </select>
          {errors.timeSlot && (
            <p className="error-msg">{errors.timeSlot.message}</p>
          )}
        </div>

        {timeSlot === "Custom" && (
          <div className="input-group">
            <label>
              Custom Time Details <span>*</span>
            </label>
            <input
              type="text"
              {...register("customTime")}
              placeholder="e.g. 10 AM to 4 PM"
            />
            {errors.customTime && (
              <p className="error-msg">{errors.customTime.message}</p>
            )}
          </div>
        )}
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>
            Expected Salary (RS) <span>*</span>
          </label>
          <input
            type="number"
            {...register("expectedSalary", { valueAsNumber: true })}
            placeholder="e.g. 35000"
          />
          {errors.expectedSalary && (
            <p className="error-msg">{errors.expectedSalary.message}</p>
          )}
        </div>

        <div className="input-group">
          <label>
            Salary Basis <span>*</span>
          </label>
          <select {...register("salaryType")}>
            <option value="">Select...</option>
            <option value="Monthly">Monthly</option>
            <option value="Daily">Daily</option>
            <option value="Hourly">Hourly</option>
          </select>
          {errors.salaryType && (
            <p className="error-msg">{errors.salaryType.message}</p>
          )}
        </div>
      </div>

      <div className="checkbox-group">
        <input type="checkbox" id="travel" {...register("willingToTravel")} />
        <label htmlFor="travel">
          I am willing to travel across the city for work
        </label>
      </div>

      <div className="form-actions">
        <button type="button" onClick={prevStep} className="btn-prev">
          <ChevronLeft size={18} /> Back
        </button>
        <button type="button" onClick={nextStep} className="btn-next">
          Security & Trust
        </button>
      </div>
    </div>
  );
};
