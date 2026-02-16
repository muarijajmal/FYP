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
            Father Name
            <input
              type="text"
              name="fatherName"
              value={formData.fatherName}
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
            CNIC No.
            <input
              type="text"
              name="cnic"
              value={formData.cnic}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            CNIC Photo(front + back)
            <input
              type="file"
              name="cnicphoto"
              onChange={handleChange}
              accept="image/*"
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
            Emergency Phone
            <input
              type="tel"
              name="emphone"
              value={formData.emphone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Current Address
            <input
              type="text"
              name="currentAddress"
              value={formData.currentAddress}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Parmenent address
            <input
              type="text"
              name="permanentAddress"
              value={formData.permanentAddress}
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
