import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <h2 className="section-title">Experience</h2>
      
      <div className="experience-container">
        <div className="timeline-item glass">
          <div className="timeline-dot"></div>
          <div className="timeline-date">May 2024 - Aug 2025</div>
          <div className="timeline-content">
            <h3 className="timeline-title">Data Annotation Associate</h3>
            <h4 className="timeline-company text-gradient">Objectways Technologies Pvt. Ltd.</h4>
            <ul className="timeline-list">
              <li>Worked on 2D and 3D annotation projects using CVAT.</li>
              <li>Performed image, document, and audio data annotation and validation.</li>
              <li>Conducted quality checks to ensure accurate and consistent datasets.</li>
              <li>Managed project data using Microsoft Excel and Google Sheets.</li>
              <li>Collaborated with team members to complete projects within deadlines.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
