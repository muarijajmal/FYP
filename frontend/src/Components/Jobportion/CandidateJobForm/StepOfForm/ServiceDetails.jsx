import React from "react";
import { useFormContext } from "react-hook-form";
import { Briefcase, ChevronLeft } from "lucide-react";

export const ServiceDetails = ({ nextStep, prevStep }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const serviceOptions = [
    "Cleaning",
    "Cooking",
    "Baby Sitting",
    "Elderly Care",
    "Fumigation",
    "Laundry",
    "Gardening",
    "Pet Care",
    "Driver",
  ];

  return (
    <div className="form-section">
      <h2>
        <Briefcase size={20} /> Work Expertise
      </h2>

      <div className="input-group">
        <label>
          Select Services You Provide <span>*</span>
        </label>
        <div className="services-grid">
          {serviceOptions.map((option) => (
            <div key={option} className="service-tag">
              <input
                type="checkbox"
                id={option}
                value={option}
                {...register("services")}
              />
              <label htmlFor={option}>{option}</label>
            </div>
          ))}
        </div>
        {errors.services && (
          <p className="error-msg">{errors.services.message}</p>
        )}
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>
            Years of Experience <span>*</span>
          </label>
          <input
            type="number"
            {...register("experience", { valueAsNumber: true })}
            placeholder="e.g. 5"
          />
          {errors.experience && (
            <p className="error-msg">{errors.experience.message}</p>
          )}
        </div>

        <div className="input-group">
          <label>
            Preferred Work Area <span>*</span>
          </label>
          <input
            type="text"
            {...register("preferredArea")}
            placeholder="e.g. Gulshan, DHA..."
          />
          {errors.preferredArea && (
            <p className="error-msg">{errors.preferredArea.message}</p>
          )}
        </div>
      </div>

      <div className="input-group">
        <label>
          List Your Core Skills <span>*</span>
        </label>
        <textarea
          {...register("skills")}
          placeholder="e.g. Deep cleaning, Italian cuisine, Infant care..."
        />
        {errors.skills && <p className="error-msg">{errors.skills.message}</p>}
      </div>

      <div className="input-group">
        <label>
          Languages <span>*</span>
        </label>
        <input
          type="text"
          {...register("languages")}
          placeholder="e.g. Urdu, English, Punjabi"
        />
        {errors.languages && (
          <p className="error-msg">{errors.languages.message}</p>
        )}
      </div>

      <div className="input-group">
        <label>Certifications (Optional)</label>
        <input
          type="text"
          {...register("certification")}
          placeholder="e.g. First Aid, Culinary Diploma..."
        />
      </div>

      <div className="form-actions">
        <button type="button" onClick={prevStep} className="btn-prev">
          <ChevronLeft size={18} /> Back
        </button>
        <button type="button" onClick={nextStep} className="btn-next">
          Salary & Schedule
        </button>
      </div>
    </div>
  );
};
