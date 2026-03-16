import React, { useState } from "react";

const ServiceDetails = ({  nextStep, prevStep }) => {
  const [data, setData] = useState({
    // Service Details
    services: [],
    experience: "",
    languages: "",
    preferredArea: "",
    certification: "",
    additionalInfo: "",
  });
  const handleChange = (e) => {
    const { type, name, value, checked } = e.target;
    if (type === "checkbox" && name === "services") {
      setData({
        ...data,
        services: checked
          ? [...data.services, value]
          : data.services.filter((service) => service !== value),
      });
    } else if (type === "checkbox") {
      setData({ ...data, [name]: checked });
    } else {
      setData({ ...data, [name]: value });
    }
  };

  return (
    <>
      <form>
        <fieldset>
          <legend>Service Details & Skills</legend>

          <div className="checkbox-group">
            <p>Select Services You Provide:</p>

            {[
              "House Cleaning",
              "Cooking",
              "Baby Sitting",
              "Elderly Care",
              "Laundry",
              "Driver",
            ].map((service) => (
              <label key={service}>
                <input
                  type="checkbox"
                  name="services"
                  value={service}
                  checked={data.services.includes(service)}
                  onChange={handleChange}
                />
                {service}
              </label>
            ))}
          </div>

          <label>
            Skills
            <textarea
              name="skills"
              value={data.skills}
              onChange={handleChange}
              placeholder="Describe your skills..."
              required
            />
          </label>

          <label>
            Certifications (if any)
            <input
              type="text"
              name="certification"
              value={data.certification}
              onChange={handleChange}
              placeholder="First Aid, Nursing Course, Driving License etc."
            />
          </label>

          <label>
            Years of Experience
            <input
              type="number"
              name="experience"
              value={data.experience}
              onChange={handleChange}
              min="0"
              required
            />
          </label>
          <label>
            Languages Spoken
            <input
              type="text"
              name="languages"
              value={data.languages}
              onChange={handleChange}
              placeholder="e.g., English, Urdu"
              required
            />
          </label>
          <label>
            Preferred Work Area
            <input
              type="text"
              name="preferredArea"
              value={data.preferredArea}
              onChange={handleChange}
              placeholder="City or specific area"
              required
            />
          </label>
          <label>
            Additional Information
            <textarea
              name="additionalInfo"
              value={data.additionalInfo}
              onChange={handleChange}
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
    </>
  );
};

export { ServiceDetails };
