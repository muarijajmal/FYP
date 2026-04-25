import React from "react";
import { useFormContext } from "react-hook-form";

const PersonalInfo = ({ nextStep }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <form>
      <fieldset>
        <legend>Personal Information</legend>

        <label>
          Full Name
          <input type="text" {...register("fullName")} />
          {errors.fullName && (
            <span className="error-message">{errors.fullName.message}</span>
          )}
        </label>

        <label>
          Father Name
          <input type="text" {...register("fatherName")} />
          {errors.fatherName && (
            <span className="error-message">{errors.fatherName.message}</span>
          )}
        </label>

        <label>
          Email
          <input type="email" {...register("email")} />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}
        </label>

        <label>
          CNIC No. (Format: 12345-1234567-1)
          <input
            type="text"
            placeholder="12345-1234567-1"
            {...register("cnic")}
          />
          {errors.cnic && (
            <span className="error-message">{errors.cnic.message}</span>
          )}
        </label>

        <label>
          CNIC Photo (front + back)
          <input type="file" accept="image/*" {...register("cnicphoto")} />
          {errors.cnicphoto && (
            <span className="error-message">{errors.cnicphoto.message}</span>
          )}
        </label>

        <label>
          Phone (11 digits)
          <input type="tel" placeholder="03001234567" {...register("phone")} />
          {errors.phone && (
            <span className="error-message">{errors.phone.message}</span>
          )}
        </label>

        <label>
          Emergency Phone (11 digits)
          <input
            type="tel"
            placeholder="03001234567"
            {...register("emphone")}
          />
          {errors.emphone && (
            <span className="error-message">{errors.emphone.message}</span>
          )}
        </label>

        <label>
          Current Address
          <input type="text" {...register("currentaddress")} />
          {errors.currentaddress && (
            <span className="error-message">
              {errors.currentaddress.message}
            </span>
          )}
        </label>

        <label>
          Permanent Address
          <input type="text" {...register("parmenentaddress")} />
          {errors.parmenentaddress && (
            <span className="error-message">
              {errors.parmenentaddress.message}
            </span>
          )}
        </label>

        <label>
          Upload Photo
          <input type="file" accept="image/*" {...register("photo")} />
        </label>

        <button type="button" onClick={nextStep}>
          Next
        </button>
      </fieldset>
    </form>
  );
};

export { PersonalInfo };
