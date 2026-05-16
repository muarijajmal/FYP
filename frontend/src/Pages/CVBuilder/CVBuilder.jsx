import React, { useState, useRef } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import "./CVBuilder.css";
import axios from "axios";

import {
  User,
  Briefcase,
  GraduationCap,
  Star,
  Award,
  Download,
  Save,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Plus,
  Loader2,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { backend_Url } from "../../../Config";

// Validation Schema with Zod
const cvSchema = z.object({
  templateId: z.number(),
  personalInfo: z.object({
    fullName: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    address: z.string(),
    summary: z
      .string()
      .min(20, "Summary should be at least 20 characters")
      .max(500),
  }),
  experience: z.array(
    z.object({
      title: z.string().min(2, "Title required"),
      company: z.string().min(2, "Company required"),
      description: z.string().min(10, "Describe your role briefly"),
    }),
  ),
  education: z.array(
    z.object({
      degree: z.string().min(2, "Degree required"),
      school: z.string().min(2, "School required"),
      year: z.string().min(4, "Invalid year"),
    }),
  ),
  skills: z.string().min(2, "Add at least one skill"),
  certifications: z.array(
    z.object({
      name: z.string().min(2, "Cert name required"),
      issuer: z.string(),
    }),
  ),
});

const CVBuilder = () => {
  const [step, setStep] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [savedCVId, setSavedCVId] = useState(null);
  const cvPreviewRef = useRef(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(cvSchema),
    mode: "onChange",
    defaultValues: {
      templateId: 1,
      personalInfo: {
        fullName: "",
        email: "",
        phone: "",
        address: "",
        summary: "",
      },
      experience: [],
      education: [],
      certifications: [],
      skills: "",
    },
  });

  const {
    fields: expFields,
    append: appendExp,
    remove: removeExp,
  } = useFieldArray({ control, name: "experience" });
  const {
    fields: eduFields,
    append: appendEdu,
    remove: removeEdu,
  } = useFieldArray({ control, name: "education" });
  const {
    fields: certFields,
    append: appendCert,
    remove: removeCert,
  } = useFieldArray({ control, name: "certifications" });

  const watchAllFields = watch(); // For real-time preview

  const stepsData = [
    { num: 1, label: "Template", icon: Star },
    { num: 2, label: "Personal", icon: User },
    { num: 3, label: "Experience", icon: Briefcase },
    { num: 4, label: "Education", icon: GraduationCap },
    { num: 5, label: "Skills", icon: Award },
    { num: 6, label: "Review", icon: Download },
  ];

  const templates = [
    { id: 1, name: "Executive Navy", color: "blue" },
    { id: 2, name: "Modern Amethyst", color: "purple" },
    { id: 3, name: "Slate Professional", color: "gray" },
    { id: 4, name: "Emerald Creative", color: "green" },
  ];

  const handleSaveToBackend = async (data) => {
    console.log("🟢 Form submitted! Data:", data);
    setIsSaving(true);
    try {
      console.log(data);
      const response = await axios.post(`${backend_Url}/api/cv/create`, data);
      if (response.status === 200 || response.status === 201) {
        alert("CV saved to backend successfully!");
      }
      
      if(response.data.success){
        
        alert("CV saved to backend successfully!");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save CV. See console for details.");
    } finally {
      setIsSaving(false);
    }
  };

  // const handleDownloadPDF = async () => {
  //   if (!cvPreviewRef.current) return;
  //   const canvas = await html2canvas(cvPreviewRef.current, { scale: 2 });
  //   const imgData = canvas.toDataURL("image/png");
  //   const pdf = new jsPDF("p", "mm", "a4");
  //   const imgProps = pdf.getImageProperties(imgData);
  //   const pdfWidth = pdf.internal.pageSize.getWidth();
  //   const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
  //   pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  //   pdf.save(`${watchAllFields.personalInfo.fullName || "My_CV"}.pdf`);
  // };

  return (
    <div className="cv-builder">
      {/* Header */}
      <header className="cv-hero">
        <div className="container">
          <h1>Elite Resume Builder</h1>
          <p>
            Craft a professional CV that stands out in the household services
            industry.
          </p>
        </div>
      </header>

      {/* Progress Bar */}
      <nav className="cv-progress">
        <div className="container">
          <div className="progress-wrapper">
            {stepsData.map((s, idx) => (
              <div
                key={s.num}
                className={`progress-item ${step >= s.num ? "active" : ""}`}
              >
                <div className="circle">{step > s.num ? "✓" : s.num}</div>
                <span className="label">{s.label}</span>
                {idx < stepsData.length - 1 && <div className="line" />}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="cv-main-section">
        <div className="container main-grid">
          {/* Builder Form */}
          <article className="builder-card">
            <form onSubmit={handleSubmit(handleSaveToBackend)}>
              {/* STEP 1: Template */}
              {step === 1 && (
                <div className="step-content">
                  <h2>Choose Your Aesthetic</h2>
                  <div className="template-grid">
                    {templates.map((t) => (
                      <div
                        key={t.id}
                        className={`template-card ${t.color} ${watchAllFields.templateId === t.id ? "selected" : ""}`}
                        onClick={() => setValue("templateId", t.id)}
                      >
                        <div className="preview-box" />
                        <p>{t.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Personal Info */}
              {step === 2 && (
                <div className="step-content">
                  <h2>
                    <User className="inline-icon" /> Identity Details
                  </h2>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      {...register("personalInfo.fullName")}
                      placeholder="e.g. John Doe"
                    />
                    {errors.personalInfo?.fullName && (
                      <span className="error">
                        {errors.personalInfo.fullName.message}
                      </span>
                    )}
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        {...register("personalInfo.email")}
                        placeholder="john@example.com"
                      />
                      {errors.personalInfo?.email && (
                        <span className="error">
                          {errors.personalInfo.email.message}
                        </span>
                      )}
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        {...register("personalInfo.phone")}
                        placeholder="+1 555-0123"
                      />
                      {errors.personalInfo?.phone && (
                        <span className="error">
                          {errors.personalInfo.phone.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Home Address</label>
                    <input
                      {...register("personalInfo.address")}
                      placeholder="City, State"
                    />
                  </div>
                  <div className="form-group">
                    <label>Professional Bio</label>
                    <textarea
                      {...register("personalInfo.summary")}
                      rows={4}
                      placeholder="Summarize your expert skills in cleaning or household management..."
                    />
                    {errors.personalInfo?.summary && (
                      <span className="error">
                        {errors.personalInfo.summary.message}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 3: Experience */}
              {step === 3 && (
                <div className="step-content">
                  <div className="flex-header">
                    <h2>
                      <Briefcase className="inline-icon" /> Professional History
                    </h2>
                    <button
                      type="button"
                      className="btn-add"
                      onClick={() =>
                        appendExp({
                          title: "",
                          company: "",
                          description: "",
                        })
                      }
                    >
                      <Plus size={16} /> Add Position
                    </button>
                  </div>
                  {expFields.length === 0 && (
                    <p className="empty-msg">
                      No experience added yet. Tell us where you've worked!
                    </p>
                  )}
                  {expFields.map((field, index) => (
                    <div key={field.id} className="entry-card">
                      <div className="entry-header">
                        <h4>Role {index + 1}</h4>
                        <button
                          type="button"
                          className="btn-remove"
                          onClick={() => removeExp(index)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Job Title</label>
                          <input
                            {...register(`experience.${index}.title`)}
                            placeholder="e.g. Senior Housekeeper"
                          />
                        </div>
                        <div className="form-group">
                          <label>Company</label>
                          <input
                            {...register(`experience.${index}.company`)}
                            placeholder="e.g. Ritz-Carlton"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Responsibilities</label>
                        <textarea
                          {...register(`experience.${index}.description`)}
                          rows={2}
                          placeholder="e.g. helper 5 years"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 4: Education */}
              {step === 4 && (
                <div className="step-content">
                  <div className="flex-header">
                    <h2>
                      <GraduationCap className="inline-icon" /> Academic
                      Background
                    </h2>
                    <button
                      type="button"
                      className="btn-add"
                      onClick={() =>
                        appendEdu({ degree: "", school: "", year: "" })
                      }
                    >
                      <Plus size={16} /> Add Diploma
                    </button>
                  </div>
                  {eduFields.map((field, index) => (
                    <div key={field.id} className="entry-card">
                      <div className="entry-header">
                        <h4>Qualification {index + 1}</h4>
                        <button
                          type="button"
                          className="btn-remove"
                          onClick={() => removeEdu(index)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="form-group">
                        <label>Degree / Certificate</label>
                        <input {...register(`education.${index}.degree`)} />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Institution</label>
                          <input {...register(`education.${index}.school`)} />
                        </div>
                        <div className="form-group">
                          <label>Year</label>
                          <input
                            {...register(`education.${index}.year`)}
                            placeholder="2022"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 5: Skills & Certifications */}
              {step === 5 && (
                <div className="step-content">
                  <div className="form-group">
                    <h2>
                      <Star className="inline-icon" /> Technical Skills
                    </h2>
                    <label>Skill Tags (comma separated)</label>
                    <input
                      {...register("skills")}
                      placeholder="Deep Cleaning, Chemical Safety, Meal Prep..."
                    />
                    {errors.skills && (
                      <span className="error">{errors.skills.message}</span>
                    )}
                  </div>

                  <div className="flex-header mt-10">
                    <h2>
                      <Award className="inline-icon" /> Honors & Certifications
                    </h2>
                    <button
                      type="button"
                      className="btn-add"
                      onClick={() => appendCert({ name: "", issuer: "" })}
                    >
                      <Plus size={16} /> Add Award
                    </button>
                  </div>
                  {certFields.map((field, index) => (
                    <div key={field.id} className="entry-card">
                      <input
                        {...register(`certifications.${index}.name`)}
                        placeholder="Certification Name"
                        className="mb-2"
                      />
                      <input
                        {...register(`certifications.${index}.issuer`)}
                        placeholder="Issued By"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 6: Finalize */}
              {step === 6 && (
                <div className="step-content finalize">
                  <div className="success-banner">
                    <Award size={48} className="text-gold" />
                    <h2>Ready for the World!</h2>
                    <p>Review your live preview and choose an action below.</p>
                  </div>
                  <div className="action-hub mt-8">
                    <button
                      type="button"
                      className="btn-action pulse"
                      // onClick={handleDownloadPDF}
                    >
                      <Download size={20} /> Download PDF
                    </button>
                    <button
                      type="button"
                      className="btn-action secondary"
                      disabled={isSaving}
                      onClick={() => {
                        console.log("Button clicked!");
                        console.log("Form Errors:", errors); // ← YEH ADD KARO
                        console.log("Form Values:", watchAllFields);
                        handleSubmit(handleSaveToBackend)();
                        console.log("data save");
                      }}
                    >
                      {isSaving ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <Save size={20} />
                      )}
                      Create My Resume
                    </button>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <footer className="form-nav">
                {step > 1 && (
                  <button
                    type="button"
                    className="btn-nav-prev"
                    onClick={() => setStep((prev) => prev - 1)}
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>
                )}
                {step < 6 && (
                  <button
                    type="button"
                    className="btn-nav-next"
                    onClick={() => setStep((prev) => prev + 1)}
                  >
                    Next Step <ChevronRight size={16} />
                  </button>
                )}
              </footer>
            </form>
          </article>

          {/* REAL-TIME PREVIEW PANEL */}
          <aside className="preview-panel">
            <div className="preview-sticky">
              <h3>Live Master Class Preview</h3>
              <div
                ref={cvPreviewRef}
                className={`cv-paper template-${watchAllFields.templateId}`}
              >
                <div className="cv-layout-container">
                  <aside className="cv-sidebar">
                    <div className="sidebar-header">
                      <div className="initials-circle">
                        {watchAllFields.personalInfo.fullName
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .substring(0, 2) || "JD"}
                      </div>
                    </div>

                    <div className="sidebar-section">
                      <h4>Contact</h4>
                      <div className="contact-item">
                        <Mail size={12} />{" "}
                        <span>
                          {watchAllFields.personalInfo.email ||
                            "email@example.com"}
                        </span>
                      </div>
                      <div className="contact-item">
                        <Phone size={12} />{" "}
                        <span>
                          {watchAllFields.personalInfo.phone || "0000 000"}
                        </span>
                      </div>
                      {watchAllFields.personalInfo.address && (
                        <div className="contact-item">
                          <MapPin size={12} />{" "}
                          <span>{watchAllFields.personalInfo.address}</span>
                        </div>
                      )}
                    </div>

                    {watchAllFields.skills && (
                      <div className="sidebar-section">
                        <h4>Expertise</h4>
                        <div className="skills-wrap">
                          {watchAllFields.skills.split(",").map((s, i) => (
                            <span key={i} className="skill-pill">
                              {s.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </aside>

                  <main className="cv-body">
                    <header className="body-header">
                      <h1>
                        {watchAllFields.personalInfo.fullName || "NAME HERE"}
                      </h1>
                      <div className="tagline">
                        Global Household Professional
                      </div>
                    </header>

                    <section className="body-section">
                      <h3 className="section-title">Professional Objective</h3>
                      <p className="summary-text">
                        {watchAllFields.personalInfo.summary ||
                          "Define your professional goals..."}
                      </p>
                    </section>

                    {watchAllFields.experience.length > 0 && (
                      <section className="body-section">
                        <h3 className="section-title">Experience</h3>
                        {watchAllFields.experience.map((exp, i) => (
                          <div key={i} className="exp-item">
                            <div className="exp-meta">
                              <span className="exp-role">{exp.title}</span>
                              <span className="exp-company">{exp.company}</span>
                            </div>
                            <p className="exp-desc">{exp.description}</p>
                          </div>
                        ))}
                      </section>
                    )}

                    {watchAllFields.education.length > 0 && (
                      <section className="body-section">
                        <h3 className="section-title">Education</h3>
                        {watchAllFields.education.map((edu, i) => (
                          <div key={i} className="edu-item">
                            <div className="edu-degree">{edu.degree}</div>
                            <div className="edu-school">
                              {edu.school} • {edu.year}
                            </div>
                          </div>
                        ))}
                      </section>
                    )}

                    {watchAllFields.certifications.length > 0 && (
                      <section className="body-section">
                        <h3 className="section-title">Certifications</h3>
                        {watchAllFields.certifications.map((c, i) => (
                          <div key={i} className="cert-item">
                            <span className="cert-name">{c.name}</span>
                            <span className="cert-issuer"> — {c.issuer}</span>
                          </div>
                        ))}
                      </section>
                    )}
                  </main>
                </div>

                <footer className="paper-footer">
                  EliteHome Verified Resume • {new Date().getFullYear()}
                </footer>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export { CVBuilder };
