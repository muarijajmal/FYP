import React from "react";
import "./TeamSection.css";

const TeamSection = () => {
  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image:
        "https://images.unsplash.com/photo-1758599879074-2795a1fa744d?w=400",
      bio: "10+ years in the cleaning industry",
    },
    {
      name: "Mike Chen",
      role: "Operations Director",
      image:
        "https://images.unsplash.com/photo-1758599879074-2795a1fa744d?w=400",
      bio: "Expert in business operations",
    },
    {
      name: "Emma Wilson",
      role: "Customer Success Lead",
      image:
        "https://images.unsplash.com/photo-1758599879074-2795a1fa744d?w=400",
      bio: "Passionate about customer satisfaction",
    },
    {
      name: "David Brown",
      role: "Technology Head",
      image:
        "https://images.unsplash.com/photo-1758599879074-2795a1fa744d?w=400",
      bio: "Building innovative solutions",
    },
  ];
  return (
    <>
      <section className="team-section">
        <div className="team-container">
          {/* Section Header */}
          <header className="team-header">
            <h2>Meet Our Team</h2>

            <p>
              Dedicated professionals working to make EliteHome the best platform
              for cleaning services
            </p>
          </header>

          {/* Team Grid */}
          <div className="team-grid">
            {team.map((member) => (
              <article key={member.name} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>

                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                  <p className="bio">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { TeamSection };
