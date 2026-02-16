import React from "react";

const PersonalInfo = ({ formData, handleChange, nextStep }) => {
  return (
    <>
      <form>
        <fieldset>
          <legend>Personal Information</legend>

          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Upload Photo
            <input
              type="file"
              name="photo"
              onChange={handleChange}
              accept="image/*"
            />
          </label>

          <button type="button" onClick={nextStep}>
            Next
          </button>
        </fieldset>
      </form>
    </>
  );
};

export { PersonalInfo };
