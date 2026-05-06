import React from "react";
import { useFormContext } from "react-hook-form";
import { User, Mail, CreditCard, Phone, MapPin, Camera } from "lucide-react";

export const PersonalInfo = ({ nextStep }) => {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext();
  const photo = watch("photo");
  const cnicPhoto = watch("cnicphoto");

  return (
    <div className="form-section">
      <h2>
        <User size={20} /> Identity & Contact
      </h2>

      <div className="grid-2">
        <div className="input-group">
          <label>
            Full Name <span>*</span>
          </label>
          <input
            type="text"
            {...register("fullName")}
            placeholder="As per CNIC"
          />
          {errors.fullName && (
            <p className="error-msg">{errors.fullName.message}</p>
          )}
        </div>

        <div className="input-group">
          <label>
            Father's Name <span>*</span>
          </label>
          <input
            type="text"
            {...register("fatherName")}
            placeholder="Full Name"
          />
          {errors.fatherName && (
            <p className="error-msg">{errors.fatherName.message}</p>
          )}
        </div>
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>
            Email Address <span>*</span>
          </label>
          <input
            type="email"
            {...register("email")}
            placeholder="example@mail.com"
          />
          {errors.email && <p className="error-msg">{errors.email.message}</p>}
        </div>

        <div className="input-group">
          <label>
            CNIC Number <span>*</span>
          </label>
          <input
            type="text"
            {...register("cnic")}
            placeholder="12345-1234567-1"
          />
          {errors.cnic && <p className="error-msg">{errors.cnic.message}</p>}
        </div>
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>
            Phone Number <span>*</span>
          </label>
          <input type="tel" {...register("phone")} placeholder="03XXXXXXXXX" />
          {errors.phone && <p className="error-msg">{errors.phone.message}</p>}
        </div>

        <div className="input-group">
          <label>
            Emergency Contact <span>*</span>
          </label>
          <input
            type="tel"
            {...register("emphone")}
            placeholder="03XXXXXXXXX"
          />
          {errors.emphone && (
            <p className="error-msg">{errors.emphone.message}</p>
          )}
        </div>
      </div>

      <div className="input-group">
        <label>
          Current Address <span>*</span>
        </label>
        <textarea
          {...register("currentaddress")}
          placeholder="House #, Street, Area, City"
        />
        {errors.currentaddress && (
          <p className="error-msg">{errors.currentaddress.message}</p>
        )}
      </div>

      <div className="input-group">
        <label>
          Permanent Address <span>*</span>
        </label>
        <textarea
          {...register("parmenentaddress")}
          placeholder="Same as per CNIC"
        />
        {errors.parmenentaddress && (
          <p className="error-msg">{errors.parmenentaddress.message}</p>
        )}
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>Profile Photo</label>
          <div className="file-upload">
            <Camera className="upload-icon" size={24} />
            <p>{photo ? "Photo Selected" : "Click to upload portrait"}</p>
            <input
              type="file"
              onChange={(e) => setValue("photo", e.target.files[0])}
            />
            {photo && <p className="file-name">{photo.name}</p>}
          </div>
        </div>

        <div className="input-group">
          <label>CNIC Copy (Front)</label>
          <div className="file-upload">
            <CreditCard className="upload-icon" size={24} />
            <p>{cnicPhoto ? "CNIC Selected" : "Click to upload copy"}</p>
            <input
              type="file"
              onChange={(e) => setValue("cnicphoto", e.target.files[0])}
            />
            {cnicPhoto && <p className="file-name">{cnicPhoto.name}</p>}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <div></div>
        <button type="button" onClick={nextStep} className="btn-next">
          Professional Details
        </button>
      </div>
    </div>
  );
};
