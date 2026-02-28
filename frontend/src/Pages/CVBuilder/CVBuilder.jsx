import React, { useState } from "react";
import "./CVBuilder.css";

const CVBuilder = () => {
  const stepsData = [
    { num: 1, label: "Template" },
    { num: 2, label: "Personal Info" },
    { num: 3, label: "Experience" },
    { num: 4, label: "Education" },
    { num: 5, label: "Skills" },
    { num: 6, label: "Download" },
  ];

  const templates = [
    { id: 1, name: "Professional", color: "blue" },
    { id: 2, name: "Modern", color: "purple" },
    { id: 3, name: "Classic", color: "gray" },
    { id: 4, name: "Creative", color: "green" },
  ];
  const [step, setStep] = useState(1);

  const [cv, setCv] = useState({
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
  });

  const addExperience = () => {
    setCv({
      ...cv,
      experience: [
        ...cv.experience,
        { title: "", company: "", startDate: "", endDate: "", description: "" },
      ],
    });
  };

  const addEducation = () => {
    setCv({
      ...cv,
      education: [...cv.education, { degree: "", school: "", year: "" }],
    });
  };

  const addCertification = () => {
    setCv({
      ...cv,
      certifications: [
        ...cv.certifications,
        { name: "", issuer: "", date: "" },
      ],
    });
  };
  return (
    <>
      <main className="cv-builder">
        {/* Hero */}
        <header className="cv-hero">
          <div className="container">
            <h1>CV Builder</h1>
            <p>Create a professional CV in minutes</p>
          </div>
        </header>

        {/* Progress */}
        <section className="cv-progress">
          <div className="container">
            <div className="progress-wrapper">
              {stepsData.map((s, idx) => (
                <div key={s.num} className="progress-item">
                  <div className={`circle ${step >= s.num ? "active" : ""}`}>
                    {s.num}
                  </div>
                  <span className="label">{s.label}</span>
                  {idx < stepsData.length - 1 && (
                    <div className={`line ${step > s.num ? "active" : ""}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="cv-form-section">
          <div className="container">
            <article className="cv-card">
              {/* STEP 1 - Template Selection */}
              {step === 1 && (
                <section className="template-section">
                  <h2 className="section-title">Choose a Template</h2>

                  <div className="template-grid">
                    {templates.map((template) => (
                      <div
                        key={template.id}
                        className={`template-card ${template.color}`}
                      >
                        <div className="template-preview"></div>
                        <h3>{template.name}</h3>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* STEP 2 - Personal Information */}
              {step === 2 && (
                <section className="personal-section">
                  <div className="section-header">
                    <h2>👤 Personal Information</h2>
                  </div>

                  <div className="form-container">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={cv.personalInfo.fullName}
                        onChange={(e) =>
                          setCv({
                            ...cv,
                            personalInfo: {
                              ...cv.personalInfo,
                              fullName: e.target.value,
                            },
                          })
                        }
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Email *</label>
                        <input
                          type="email"
                          placeholder="john@example.com"
                          value={cv.personalInfo.email}
                          onChange={(e) =>
                            setCv({
                              ...cv,
                              personalInfo: {
                                ...cv.personalInfo,
                                email: e.target.value,
                              },
                            })
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Phone *</label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={cv.personalInfo.phone}
                          onChange={(e) =>
                            setCv({
                              ...cv,
                              personalInfo: {
                                ...cv.personalInfo,
                                phone: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Address</label>
                      <input
                        type="text"
                        placeholder="City, State, Country"
                        value={cv.personalInfo.address}
                        onChange={(e) =>
                          setCv({
                            ...cv,
                            personalInfo: {
                              ...cv.personalInfo,
                              address: e.target.value,
                            },
                          })
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>Professional Summary</label>
                      <textarea
                        rows="4"
                        placeholder="Brief summary of your professional background and goals..."
                        value={cv.personalInfo.summary}
                        onChange={(e) =>
                          setCv({
                            ...cv,
                            personalInfo: {
                              ...cv.personalInfo,
                              summary: e.target.value,
                            },
                          })
                        }
                      ></textarea>
                    </div>
                  </div>
                </section>
              )}

              {/* STEP 3 - Work Experience */}
              {step === 3 && (
                <section className="experience-section">
                  <div className="section-header">
                    <h2>💼 Work Experience</h2>

                    <button className="btn-primary" onClick={addExperience}>
                      + Add Experience
                    </button>
                  </div>

                  {cv.experience.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">💼</div>
                      <p>
                        No experience added yet. Click "Add Experience" to get
                        started.
                      </p>
                    </div>
                  ) : (
                    <div className="experience-list">
                      {cv.experience.map((exp, idx) => (
                        <div key={idx} className="experience-card">
                          <div className="card-header">
                            <h3>Experience {idx + 1}</h3>
                            <button
                              className="btn-danger"
                              onClick={() => {
                                const newExp = cv.experience.filter(
                                  (_, i) => i !== idx,
                                );
                                setCv({ ...cv, experience: newExp });
                              }}
                            >
                              ✖
                            </button>
                          </div>

                          <div className="form-group">
                            <label>Job Title</label>
                            <input
                              type="text"
                              placeholder="e.g., Cleaning Specialist"
                            />
                          </div>

                          <div className="form-group">
                            <label>Company</label>
                            <input
                              type="text"
                              placeholder="e.g., Sparkle Clean Pro"
                            />
                          </div>

                          <div className="form-row">
                            <div className="form-group">
                              <label>Start Date</label>
                              <input type="month" />
                            </div>

                            <div className="form-group">
                              <label>End Date</label>
                              <input type="month" />
                            </div>
                          </div>

                          <div className="form-group">
                            <label>Description</label>
                            <textarea
                              rows="3"
                              placeholder="Describe your responsibilities and achievements..."
                            ></textarea>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* STEP 4 - Education */}
              {step === 4 && (
                <section className="education-section">
                  <div className="section-header">
                    <h2>🎓 Education</h2>
                    <button className="btn-primary" onClick={addEducation}>
                      + Add Education
                    </button>
                  </div>

                  {cv.education.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">🎓</div>
                      <p>
                        No education added yet. Click "Add Education" to get
                        started.
                      </p>
                    </div>
                  ) : (
                    <div className="education-list">
                      {cv.education.map((edu, idx) => (
                        <div key={idx} className="education-card">
                          <div className="card-header">
                            <h3>Education {idx + 1}</h3>
                            <button
                              className="btn-danger"
                              onClick={() => {
                                const newEdu = cv.education.filter(
                                  (_, i) => i !== idx,
                                );
                                setCv({ ...cv, education: newEdu });
                              }}
                            >
                              ✖
                            </button>
                          </div>

                          <div className="form-group">
                            <label>Degree / Certificate</label>
                            <input
                              type="text"
                              placeholder="e.g., High School Diploma"
                            />
                          </div>

                          <div className="form-group">
                            <label>School / Institution</label>
                            <input
                              type="text"
                              placeholder="e.g., Lincoln High School"
                            />
                          </div>

                          <div className="form-group">
                            <label>Graduation Year</label>
                            <input type="number" placeholder="2020" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* STEP 5 - Skills & Certifications */}
              {step === 5 && (
                <section className="skills-section">
                  {/* Skills */}
                  <div className="skills-block">
                    <h2>⭐ Skills</h2>

                    <div className="form-group">
                      <label>Add Skills (comma separated)</label>
                      <input
                        type="text"
                        placeholder="e.g., Deep Cleaning, Time Management, Customer Service"
                      />
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="certifications-block">
                    <div className="section-header">
                      <h3>📜 Certifications</h3>
                      <button
                        className="btn-primary"
                        onClick={addCertification}
                      >
                        + Add Certification
                      </button>
                    </div>

                    {cv.certifications.length === 0 ? (
                      <div className="empty-state bordered">
                        <div className="empty-icon">📜</div>
                        <p>No certifications added yet.</p>
                      </div>
                    ) : (
                      <div className="certification-list">
                        {cv.certifications.map((cert, idx) => (
                          <div key={idx} className="certification-card">
                            <div className="card-header">
                              <h4>Certification {idx + 1}</h4>
                              <button
                                className="btn-danger"
                                onClick={() => {
                                  const newCert = cv.certifications.filter(
                                    (_, i) => i !== idx,
                                  );
                                  setCv({ ...cv, certifications: newCert });
                                }}
                              >
                                ✖
                              </button>
                            </div>

                            <div className="form-row">
                              <input
                                type="text"
                                placeholder="Certification Name"
                              />
                              <input
                                type="text"
                                placeholder="Issuing Organization"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* STEP 6 - CV Preview & Download */}
              {step === 6 && (
                <section className="download-section">
                  <div className="cv-preview">
                    <h3 className="preview-name">
                      {cv.personalInfo.fullName || "Your Name"}
                    </h3>

                    <p className="preview-contact">
                      {cv.personalInfo.email} | {cv.personalInfo.phone}
                    </p>

                    {cv.personalInfo.summary && (
                      <div className="preview-block">
                        <h4>Summary</h4>
                        <p>{cv.personalInfo.summary}</p>
                      </div>
                    )}

                    <div className="preview-block">
                      <h4>Experience</h4>
                      <p className="muted">
                        {cv.experience.length} position(s) added
                      </p>
                    </div>

                    <div className="preview-block">
                      <h4>Education</h4>
                      <p className="muted">
                        {cv.education.length} entry(ies) added
                      </p>
                    </div>
                  </div>

                  <button className="btn-primary large">
                    ⬇ Download CV (PDF)
                  </button>
                </section>
              )}

              {/* Navigation */}
              <footer className="cv-navigation">
                {step > 1 && (
                  <button
                    className="btn-outline"
                    onClick={() => setStep(step - 1)}
                  >
                    Previous
                  </button>
                )}

                {step < 6 && (
                  <button
                    className="btn-primary"
                    onClick={() => setStep(step + 1)}
                  >
                    Next
                  </button>
                )}
              </footer>
            </article>
          </div>
        </section>
      </main>
    </>
  );
};

export { CVBuilder };
