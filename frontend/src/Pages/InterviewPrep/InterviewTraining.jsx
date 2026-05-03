import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import "./InterviewTraining.css";
import axios from "axios";
import {
  BookOpen,
  CheckSquare,
  UserCheck,
  ShieldAlert,
  Award,
  Video,
  ChevronRight,
  ClipboardCheck,
  Zap,
  Lock,
  Clock,
  Sparkles,
  GlassWater,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { backend_Url } from "../../../Config";

// Expanded Quiz Schema
const quizSchema = z.object({
  fullName: z
    .string()
    .min(3, { message: "Name must be at least 3 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  q1: z.string().min(1, { message: "Required" }),
  q2: z.string().min(1, { message: "Required" }),
  q3: z.string().min(1, { message: "Required" }),
  q4: z.string().min(1, { message: "Required" }),
  q5: z.string().min(1, { message: "Required" }),
  q6: z.string().min(1, { message: "Required" }),
  q7: z.string().min(1, { message: "Required" }),
  q8: z.string().min(1, { message: "Required" }),
  q9: z.string().min(1, { message: "Required" }),
  q10: z.string().min(1, { message: "Required" }),
});

const InterviewTraining = () => {
  const [activeTab, setActiveTab] = useState("cleaning");
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(quizSchema),
  });

  const onSubmitQuiz = async (data) => {
    try {
      console.log("Quiz Data:", data);
      setQuizSubmitted(true);
      const res = await axios.post(`${backend_Url}/api/training/submit`, data);
    } catch (err) {
      console.warn("Backend sync failed (Demo Mode):", err.message);
    }
  };

  return (
    <div className="training-container">
      <header className="training-header">
        <div className="header-badge">Elite Academy</div>
        <h1>Candidate Excellence Center</h1>
        <p>
          Master the elite standards of household management, safety, and
          professional ethics. Complete all modules to unlock certification.
        </p>
      </header>

      <div className="training-layout">
        <aside className="training-sidebar">
          <nav>
            <button
              className={
                activeTab === "cleaning" ? "nav-item active" : "nav-item"
              }
              onClick={() => setActiveTab("cleaning")}
            >
              <BookOpen size={20} />
              <span>Elite Cleaning</span>
            </button>
            <button
              className={
                activeTab === "fumigation" ? "nav-item active" : "nav-item"
              }
              onClick={() => setActiveTab("fumigation")}
            >
              <ShieldAlert size={20} />
              <span>Safety & Chemicals</span>
            </button>
            <button
              className={
                activeTab === "behavior" ? "nav-item active" : "nav-item"
              }
              onClick={() => setActiveTab("behavior")}
            >
              <UserCheck size={20} />
              <span>Professional Conduct</span>
            </button>
            <button
              className={
                activeTab === "hospitality" ? "nav-item active" : "nav-item"
              }
              onClick={() => setActiveTab("hospitality")}
            >
              <GlassWater size={20} />
              <span>Luxury Hospitality</span>
            </button>
            <button
              className={
                activeTab === "interview" ? "nav-item active" : "nav-item"
              }
              onClick={() => setActiveTab("interview")}
            >
              <Video size={20} />
              <span>Interview Prep</span>
            </button>
            <button
              className={
                activeTab === "certification" ? "nav-item active" : "nav-item"
              }
              onClick={() => setActiveTab("certification")}
            >
              <Award size={20} />
              <span>Final Assessment</span>
            </button>
          </nav>
        </aside>

        <main className="training-main">
          {activeTab === "cleaning" && (
            <article className="content-article">
              <h2>Module 1: Professional Cleaning Standard</h2>
              <p className="intro">
                The foundation of elite service is meticulous attention to
                detail.
              </p>

              <section className="info-grid">
                <div className="info-card">
                  <h3>Mastering Surface Care</h3>
                  <p>
                    Identify surfaces before treatment: pH-neutral for
                    wood/marble, non-abrasive for glass, and steam for
                    upholstery.
                  </p>
                </div>
                <div className="info-card">
                  <h3>Cross-Contamination Prevention</h3>
                  <p>
                    Standard color coding: Red (Sanitary/Bath), Yellow
                    (Intermediate/Kitchen), Blue (General/Dusting).
                  </p>
                </div>
                <div className="info-card">
                  <h3>Depth of Clean</h3>
                  <p>
                    Elite cleaning requires moving furniture, cleaning crevices,
                    and polishing often-overlooked hardware.
                  </p>
                </div>
                <div className="info-card">
                  <h3>Chemical Dwell Time</h3>
                  <p>
                    Understand that disinfectants require specific contact time
                    (usually 3-5 minutes) to be effective.
                  </p>
                </div>
              </section>

              <div className="instruction-box">
                <h4>Systematic Daily Workflow</h4>
                <ol>
                  <li>Ventilation Check: Open windows if permissible.</li>
                  <li>High Dusting: Starting from ceiling fixtures down.</li>
                  <li>
                    Surface Disinfection: Working from the entrance inwards.
                  </li>
                  <li>
                    Floor Maintenance: Vacuuming followed by localized mopping.
                  </li>
                  <li>Final Scenting: Using approved luxury fragrances.</li>
                  <li>
                    Inventory Reporting: Check stock levels of essentials.
                  </li>
                </ol>
              </div>
            </article>
          )}

          {activeTab === "fumigation" && (
            <article className="content-article">
              <h2>Module 2: Advanced Chemical Safety</h2>
              <p className="intro">
                Handling hazards with professional precision.
              </p>

              <div className="safety-alert">
                <h4>Critical PPE Protocol</h4>
                <ul>
                  <li>Respiratory Protection (N95 Rated)</li>
                  <li>Tactile Grip Nitrile Gloves</li>
                  <li>Impact Resistant Eye Gear</li>
                  <li>Spill Response Kit awareness</li>
                </ul>
              </div>

              <section className="behavior-grid">
                <div className="behavior-card">
                  <ShieldCheck className="icon-gold" />
                  <div>
                    <h4>SDS Knowledge</h4>
                    <p>
                      Always review the Safety Data Sheets before implementing
                      new chemical solutions.
                    </p>
                  </div>
                </div>
                <div className="behavior-card">
                  <Zap className="icon-gold" />
                  <div>
                    <h4>Chemical Mixing</h4>
                    <p>
                      NEVER mix bleach with ammonia or acids as it creates
                      lethal chlorine gas.
                    </p>
                  </div>
                </div>
                <div className="behavior-card">
                  <Lock className="icon-gold" />
                  <div>
                    <h4>Storage Integrity</h4>
                    <p>
                      Chemicals must be stored in locked, ventilated cabinets
                      away from direct sunlight.
                    </p>
                  </div>
                </div>
              </section>
            </article>
          )}

          {activeTab === "behavior" && (
            <article className="content-article">
              <h2>Module 3: Code of Conduct & Privacy</h2>
              <p className="intro">
                Confidentiality is the highest form of service.
              </p>

              <div className="behavior-grid">
                <div className="behavior-card">
                  <Clock className="icon-gold" />
                  <div>
                    <h4>Punctuality Invariant</h4>
                    <p>
                      EliteHome staff arrive 10 minutes prior to shift start for
                      briefings.
                    </p>
                  </div>
                </div>
                <div className="behavior-card">
                  <Lock className="icon-gold" />
                  <div>
                    <h4>Digital NDA</h4>
                    <p>
                      Absolutely no photography or social media posts regarding
                      client property or residents.
                    </p>
                  </div>
                </div>
                <div className="behavior-card">
                  <UserCheck className="icon-gold" />
                  <div>
                    <h4>Discretion</h4>
                    <p>
                      Be present but invisible. Observe boundaries and maintain
                      professional silence.
                    </p>
                  </div>
                </div>
                <div className="behavior-card">
                  <Sparkles className="icon-gold" />
                  <div>
                    <h4>Personal Grooming</h4>
                    <p>
                      Clean-pressed uniforms, tidy hair, and minimal neutral
                      fragrances only.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          )}

          {activeTab === "hospitality" && (
            <article className="content-article">
              <h2>Module 4: Luxury Hospitality Basics</h2>
              <p className="intro">
                Creating a 5-star experience in a private residence.
              </p>

              <section className="info-grid">
                <div className="info-card">
                  <h3>Guest Welcoming</h3>
                  <p>
                    Eye contact, polite greeting, and immediate assistance with
                    coats/bags.
                  </p>
                </div>
                <div className="info-card">
                  <h3>Beverage Service</h3>
                  <p>
                    Serve from the right, clear from the right. Proper glassware
                    alignment is key.
                  </p>
                </div>
              </section>

              <div className="instruction-box">
                <h4>Table Setting Protocol</h4>
                <ol>
                  <li>Measure precisely between place settings.</li>
                  <li>Align cutlery from the outside in.</li>
                  <li>Polished glassware check (no fingerprints).</li>
                  <li>Menu knowledge for the day's meals.</li>
                </ol>
              </div>
            </article>
          )}

          {activeTab === "interview" && (
            <article className="content-article">
              <h2>Module 5: The Elite Interview</h2>
              <p className="intro">
                Mastering the behavioral interview process.
              </p>

              <div className="qa-list">
                <details>
                  <summary>
                    Handling Damage: "What if you break something?"
                  </summary>
                  <p>
                    Report it immediately to the house manager. Never hide
                    mistakes. Propose a solution or documentation for insurance.
                  </p>
                </details>
                <details>
                  <summary>
                    Conflict: "How to handle a difficult client?"
                  </summary>
                  <p>
                    Maintain calm, listen actively, apologize without
                    validation, and escalate to your supervisor if safety is
                    compromised.
                  </p>
                </details>
                <details>
                  <summary>
                    Prioritization: "Managing a heavy workload?"
                  </summary>
                  <p>
                    Use the 'Triaged Cleaning' approach: high-traffic areas
                    first, then specialized rooms, then maintenance tasks.
                  </p>
                </details>
              </div>

              <div className="pro-tip">
                <h4>Key Interview Checklist</h4>
                <p>• Speak clearly about your technical skills.</p>
                <p>• Demonstrate knowledge of elite household brands.</p>
                <p>• Highlight your long-term reliability records.</p>
                <p>• Have 3 intelligent questions ready for the owner.</p>
              </div>
            </article>
          )}

          {activeTab === "certification" && (
            <article className="content-article">
              <h2>Final Competency Assessment</h2>
              {!quizSubmitted ? (
                <form
                  className="quiz-form"
                  onSubmit={handleSubmit(onSubmitQuiz)}
                >
                  <div className="form-group">
                    <label>Candidate Full Name</label>
                    <input {...register("fullName")} placeholder="Legal Name" />
                    {errors.fullName && (
                      <span className="error-msg">
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      {...register("email")}
                      placeholder="candidate@email.com"
                    />
                    {errors.email && (
                      <span className="error-msg">{errors.email.message}</span>
                    )}
                  </div>

                  <div className="form-question">
                    <p>1. Which area is RED cloth reserved for?</p>
                    <div className="options">
                      <label>
                        <input
                          type="radio"
                          value="kitchen"
                          {...register("q1")}
                        />{" "}
                        Kitchen
                      </label>
                      <label>
                        <input
                          type="radio"
                          value="bathroom"
                          {...register("q1")}
                        />{" "}
                        Bathroom/Toilets
                      </label>
                      <label>
                        <input
                          type="radio"
                          value="living"
                          {...register("q1")}
                        />{" "}
                        Living Areas
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>2. Mixing Bleach and Ammonia produces what?</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="soap" {...register("q2")} />{" "}
                        Liquid Soap
                      </label>
                      <label>
                        <input type="radio" value="gas" {...register("q2")} />{" "}
                        Toxic Gas
                      </label>
                      <label>
                        <input
                          type="radio"
                          value="nothing"
                          {...register("q2")}
                        />{" "}
                        Safe Cleaner
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>3. High dusting should be performed:</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="after" {...register("q3")} />{" "}
                        After vacuuming
                      </label>
                      <label>
                        <input
                          type="radio"
                          value="before"
                          {...register("q3")}
                        />{" "}
                        Before wet cleaning
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>
                      4. What is the standard response to hearing client
                      secrets?
                    </p>
                    <div className="options">
                      <label>
                        <input type="radio" value="share" {...register("q4")} />{" "}
                        Share with family
                      </label>
                      <label>
                        <input
                          type="radio"
                          value="confidential"
                          {...register("q4")}
                        />{" "}
                        Absolute confidentiality
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>5. PPE stands for?</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="p1" {...register("q5")} />{" "}
                        Personal Protective Equipment
                      </label>
                      <label>
                        <input type="radio" value="p2" {...register("q5")} />{" "}
                        Proper Placement Easy
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>6. Marble surfaces are sensitive to:</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="acids" {...register("q6")} />{" "}
                        Acids (Vinegar/Lemon)
                      </label>
                      <label>
                        <input type="radio" value="water" {...register("q6")} />{" "}
                        Pure Water
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>7. STAR Method stands for?</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="star1" {...register("q7")} />{" "}
                        Situation, Task, Action, Result
                      </label>
                      <label>
                        <input type="radio" value="star2" {...register("q7")} />{" "}
                        Shine, Tidy, Arrange, Repeat
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>8. How early should you arrive for a shift?</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="t1" {...register("q8")} /> 10
                        minutes early
                      </label>
                      <label>
                        <input type="radio" value="t2" {...register("q8")} />{" "}
                        Exactly on time
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>9. What do you do if you notice a chemical spill?</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="s1" {...register("q9")} />{" "}
                        Secure the area and alert others
                      </label>
                      <label>
                        <input type="radio" value="s2" {...register("q9")} />{" "}
                        Walk away
                      </label>
                    </div>
                  </div>

                  <div className="form-question">
                    <p>10. What defines elite hospitality?</p>
                    <div className="options">
                      <label>
                        <input type="radio" value="h1" {...register("q10")} />{" "}
                        Speed of work
                      </label>
                      <label>
                        <input type="radio" value="h2" {...register("q10")} />{" "}
                        Anticipating client needs
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="submit-quiz-btn">
                    Finalize Examination
                  </button>
                </form>
              ) : (
                <div className="success-view">
                  <ClipboardCheck size={64} className="success-icon" />
                  <h3>Training Success!</h3>
                  <p>
                    Your results are being processed. Success in this assessment
                    puts you in the top 5% of candidates.
                  </p>
                  <button
                    className="reset-btn"
                    onClick={() => setQuizSubmitted(false)}
                  >
                    Review Answers
                  </button>
                </div>
              )}
            </article>
          )}
        </main>
      </div>
    </div>
  );
};

export { InterviewTraining };
