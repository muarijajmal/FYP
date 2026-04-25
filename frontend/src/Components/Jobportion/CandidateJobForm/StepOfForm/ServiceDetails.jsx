import React from "react";
import { useFormContext } from "react-hook-form";

const ServiceDetails = ({ nextStep, prevStep }) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const selectedServices = watch("services") || [];
  const serviceOptions = [
    "House Cleaning",
    "Cooking",
    "Baby Sitting",
    "Elderly Care",
    "Laundry",
    "Driver",
  ];

  const handleServiceChange = (service, checked) => {
    const currentServices = [...selectedServices];
    if (checked) {
      currentServices.push(service);
    } else {
      const index = currentServices.indexOf(service);
      if (index > -1) currentServices.splice(index, 1);
    }
    setValue("services", currentServices, { shouldValidate: true });
  };

  return (
    <form>
      <fieldset>
        <legend>Service Details & Skills</legend>

        <div className="checkbox-group">
          <p>Select Services You Provide:</p>
          {serviceOptions.map((service) => (
            <label key={service}>
              <input
                type="checkbox"
                checked={selectedServices.includes(service)}
                onChange={(e) => handleServiceChange(service, e.target.checked)}
              />
              {service}
            </label>
          ))}
        </div>
        {errors.services && (
          <span className="error-message">{errors.services.message}</span>
        )}

        <label>
          Skills
          <textarea
            {...register("skills")}
            placeholder="Describe your skills..."
          />
          {errors.skills && (
            <span className="error-message">{errors.skills.message}</span>
          )}
        </label>

        <label>
          Certifications (if any)
          <input
            type="text"
            {...register("certification")}
            placeholder="First Aid, Nursing Course, Driving License etc."
          />
        </label>

        <label>
          Years of Experience
          <input
            type="number"
            {...register("experience", { valueAsNumber: true })}
            min="0"
          />
          {errors.experience && (
            <span className="error-message">{errors.experience.message}</span>
          )}
        </label>

        <label>
          Languages Spoken
          <input
            type="text"
            {...register("languages")}
            placeholder="e.g., English, Urdu"
          />
          {errors.languages && (
            <span className="error-message">{errors.languages.message}</span>
          )}
        </label>

        <label>
          Preferred Work Area
          <input
            type="text"
            {...register("preferredArea")}
            placeholder="City or specific area"
          />
          {errors.preferredArea && (
            <span className="error-message">
              {errors.preferredArea.message}
            </span>
          )}
        </label>

        <label>
          Additional Information
          <textarea
            {...register("additionalInfo")}
            placeholder="Any additional skills or notes..."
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
  );
};

export { ServiceDetails };
