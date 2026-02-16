import React from "react";

const ServiceDetails = ({ formData, handleChange, nextStep, prevStep }) => {
  return (
    <>
      <form>
        <fieldset>
          <legend>Service Details & Skills</legend>

          <label>
            Service Type
            <select
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              <option value="Cleaning">House Cleaning</option>
              <option value="Cooking">Cooking</option>
              <option value="Babysitting">Babysitting</option>
              <option value="Elderly Care">Elderly Care</option>
              <option value="Driver">Driver</option>
            </select>
          </label>

          <label>
            Skills
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Describe your skills..."
              required
            />
          </label>

          <label>
            Years of Experience
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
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

export  {ServiceDetails};
