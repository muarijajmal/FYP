import React from "react";
import "./MissionVision.css";
import { Target, Eye } from "lucide-react";

const MissionVision = () => {
  return (
    <>
      <section className="mission-vision">
        <div className="mission-container">
          <div className="mission-grid">
            {/* Mission Card */}
            <article className="mission-card">
              <div className="icon-box blue">
                <Target size={24} />
              </div>

              <h2>Our Mission</h2>

              <p>
                To provide a comprehensive platform that makes professional
                cleaning services accessible to everyone while creating
                opportunities for cleaners and entrepreneurs to thrive. We
                believe in quality, reliability, and empowering individuals to
                succeed.
              </p>
            </article>

            {/* Vision Card */}
            <article className="mission-card">
              <div className="icon-box purple">
                <Eye size={24} />
              </div>

              <h2>Our Vision</h2>

              <p>
                To become the world's most trusted platform for cleaning
                services and home entrepreneurship, setting new standards for
                quality, convenience, and professional development in the
                industry.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export { MissionVision };
