import React from "react";
import {
  CheckCircle,
  Calendar,
  Clock,
  TrendingUp,
  Users,
  Building2,
  Award,
  Star,
  Globe,
  Phone,
  Mail,
  MapPin,
  DollarSign,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import "./JobContent.css";

const JobContent = () => {
  const { id } = useParams();
  const job = {
    description: `We are seeking an experienced and dedicated Senior Residential Cleaning Specialist to join our growing team. 
    This role involves providing exceptional cleaning services to high-end residential clients while maintaining the highest 
    standards of quality and professionalism. You will work independently and as part of a team to ensure client satisfaction 
    and maintain our reputation for excellence.`,

    responsibilities: [
      "Perform comprehensive cleaning of residential properties including vacuuming, mopping, dusting, and sanitizing",
      "Handle specialized cleaning tasks such as window washing, carpet cleaning, and deep cleaning projects",
      "Operate and maintain cleaning equipment and supplies efficiently and safely",
      "Communicate professionally with clients to understand their specific needs and preferences",
      "Train and mentor junior cleaning staff members",
      "Conduct quality checks to ensure all work meets company standards",
      "Report any maintenance issues or concerns to the appropriate personnel",
      "Maintain accurate records of cleaning tasks completed and supplies used",
    ],

    requirements: [
      "Minimum 3-5 years of professional cleaning experience",
      "Strong knowledge of cleaning chemicals, proper usage, and safety procedures",
      "Excellent attention to detail and organizational skills",
      "Physical ability to lift up to 25 lbs and stand for extended periods",
      "Reliable transportation and valid driver's license",
      "Excellent communication and customer service skills",
      "Ability to work independently with minimal supervision",
      "Background check and drug screening required",
      "Flexible schedule including some weekends",
    ],

    benefits: [
      "Competitive salary with annual raises",
      "Health, dental, and vision insurance",
      "401(k) retirement plan with company match",
      "Paid time off and holidays",
      "Professional development and training opportunities",
      "Company-provided equipment and supplies",
      "Performance bonuses",
      "Employee referral program",
      "Flexible scheduling options",
      "Career advancement opportunities",
    ],

    workingHours: {
      schedule: "Monday - Friday, 8:00 AM - 5:00 PM",
      flexibility: "Some weekend and evening shifts available",
      overtime: "Occasional overtime opportunities with premium pay",
    },

    companyInfo: {
      name: "Sparkle Clean Pro",
      founded: "2010",
      employees: "250+",
      locations: "15 locations across NY, NJ, and CT",
      about: `Sparkle Clean Pro has been a trusted leader in residential and commercial cleaning services for over 13 years. 
      We pride ourselves on delivering exceptional service, employing skilled professionals, and maintaining the highest 
      standards of quality. Our commitment to our employees is reflected in our comprehensive benefits package, ongoing 
      training programs, and opportunities for career advancement.`,
      website: "www.sparklecleanpro.com",
      phone: "(555) 123-4567",
      email: "careers@sparklecleanpro.com",
    },
  };
  const reviews = [
    {
      author: "Current Employee",
      role: "Cleaning Specialist",
      rating: 5,
      date: "2 weeks ago",
      text: "Great company to work for! Management is supportive, clients are respectful, and the pay is competitive. I've been here for 2 years and received multiple raises.",
    },
    {
      author: "Former Employee",
      role: "Team Lead",
      rating: 4,
      date: "1 month ago",
      text: "Good work environment with fair scheduling. Benefits package is excellent. Only downside is occasional weekend work, but it's communicated well in advance.",
    },
    {
      author: "Current Employee",
      role: "Residential Cleaner",
      rating: 5,
      date: "3 weeks ago",
      text: "Love the flexible hours and the company provides all equipment. Training was thorough and ongoing support is available whenever needed.",
    },
  ];

  const similarJobs = [
    {
      id: 2,
      title: "Commercial Cleaning Supervisor",
      company: "Elite Clean Services",
      location: "Los Angeles, CA",
      salary: "$48,000 - $62,000",
      type: "Full-time",
    },
    {
      id: 3,
      title: "Deep Cleaning Technician",
      company: "Pro Clean Solutions",
      location: "New York, NY",
      salary: "$38,000 - $48,000",
      type: "Full-time",
    },
    {
      id: 4,
      title: "Residential Cleaning Lead",
      company: "Fresh Start Cleaning",
      location: "Brooklyn, NY",
      salary: "$42,000 - $52,000",
      type: "Full-time",
    },
  ];

  return (
    <>
      <main className="job-layout">
        {/* LEFT MAIN CONTENT */}
        <article className="job-main">
          {/* Job Description */}
          <section className="card">
            <header>
              <h2>Job Description</h2>
            </header>
            <p className="text">{job.description}</p>
          </section>

          {/* Responsibilities */}
          <section className="card">
            <header>
              <h2>Key Responsibilities</h2>
            </header>

            <ul className="list">
              {job.responsibilities.map((item, index) => (
                <li key={index}>
                  <CheckCircle className="icon blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Requirements */}
          <section className="card">
            <header>
              <h2>Requirements</h2>
            </header>

            <ul className="list">
              {job.requirements.map((item, index) => (
                <li key={index}>
                  <span className="dot"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Benefits */}
          <section className="card">
            <header>
              <h2>Benefits & Perks</h2>
            </header>

            <div className="benefits-grid">
              {job.benefits.map((item, index) => (
                <div key={index} className="benefit-item">
                  <CheckCircle className="icon green" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Working Hours */}
          <section className="card">
            <header>
              <h2>Working Hours</h2>
            </header>

            <div className="hours">
              <div>
                <h3>
                  <Calendar className="icon blue" /> Schedule
                </h3>
                <p>{job.workingHours.schedule}</p>
              </div>

              <div>
                <h3>
                  <Clock className="icon blue" /> Flexibility
                </h3>
                <p>{job.workingHours.flexibility}</p>
              </div>

              <div>
                <h3>
                  <TrendingUp className="icon blue" /> Overtime
                </h3>
                <p>{job.workingHours.overtime}</p>
              </div>
            </div>
          </section>

          {/* Company Overview */}
          <section className="card">
            <header>
              <h2>About {job.companyInfo.name}</h2>
            </header>

            <p className="text">{job.companyInfo.about}</p>

            <div className="company-grid">
              <div className="company-info">
                <Calendar className="icon blue" />
                <div>
                  <span>Founded</span>
                  <strong>{job.companyInfo.founded}</strong>
                </div>
              </div>

              <div className="company-info">
                <Users className="icon blue" />
                <div>
                  <span>Team Size</span>
                  <strong>{job.companyInfo.employees}</strong>
                </div>
              </div>

              <div className="company-info">
                <Building2 className="icon blue" />
                <div>
                  <span>Locations</span>
                  <strong>{job.companyInfo.locations}</strong>
                </div>
              </div>

              <div className="company-info">
                <Award className="icon blue" />
                <div>
                  <span>Rating</span>
                  <div className="rating">
                    <Star className="star" />
                    <strong>{job.rating}</strong>
                  </div>
                </div>
              </div>
            </div>

            <footer className="company-links">
              <a href={`https://${job.companyInfo.website}`}>
                <Globe className="icon" /> {job.companyInfo.website}
              </a>

              <a href={`tel:${job.companyInfo.phone}`}>
                <Phone className="icon" /> {job.companyInfo.phone}
              </a>

              <a href={`mailto:${job.companyInfo.email}`}>
                <Mail className="icon" /> {job.companyInfo.email}
              </a>
            </footer>
          </section>

          {/* Reviews */}
          <section className="card">
            <header>
              <h2>Employee Reviews</h2>
            </header>

            {reviews.map((review, index) => (
              <article key={index} className="review">
                <header className="review-head">
                  <div>
                    <h4>{review.author}</h4>
                    <span>{review.role}</span>
                  </div>

                  <div className="review-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={i < review.rating ? "star" : "star empty"}
                      />
                    ))}
                    <small>{review.date}</small>
                  </div>
                </header>

                <p>{review.text}</p>
              </article>
            ))}
          </section>

          {/* Similar Jobs */}
          <section className="card">
            <header>
              <h2>Similar Jobs</h2>
            </header>

            <div className="similar-jobs">
              {similarJobs.map((simJob) => (
                <Link
                  key={simJob.id}
                  to={`/jobs/${simJob.id}`}
                  className="job-card"
                >
                  <h3>{simJob.title}</h3>
                  <p>{simJob.company}</p>

                  <div className="job-meta">
                    <span>
                      <MapPin className="icon" /> {simJob.location}
                    </span>
                    <span>
                      <DollarSign className="icon" /> {simJob.salary}
                    </span>
                    <span className="job-type">{simJob.type}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
    </>
  );
};

export { JobContent };
