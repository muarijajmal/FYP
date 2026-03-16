import React, { useState } from "react";

const PersonalInfo = ({ nextStep }) => {
  const [data, setData] = useState({
    // Personal Info
    fullName: "",
    fatherName: "",
    cnic: "",
    cnicphoto: null,
    currentaddress: "",
    parmenentaddress: "",
    email: "",
    phone: "",
    emphone: "",
    photo: null,
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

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
              value={data.fullName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Father Name
            <input
              type="text"
              name="fatherName"
              value={data.fatherName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            CNIC No.
            <input
              type="text"
              name="cnic"
              value={data.cnic}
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
              value={data.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Emergency Phone
            <input
              type="tel"
              name="emphone"
              value={data.emphone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Current Address
            <input
              type="text"
              name="currentaddress"
              value={data.currentaddress}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Parmenent address
            <input
              type="text"
              name="permanentaddress"
              value={data.parmenentaddress}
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
