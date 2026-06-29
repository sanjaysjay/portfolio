import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="section-header reveal">
        <span className="section-label">Career</span>
        <h2 className="section-title">Work <span className="text-gradient">Experience</span></h2>
      </div>

      <div className="experience__content reveal">
        <div className="experience__header">
          <div>
            <h3 className="experience__role">Data Annotation Associate</h3>
            <h4 className="experience__company">Objectways Technologies Pvt. Ltd.</h4>
          </div>
          <div className="experience__meta">
            <span className="experience__date">May 2024 — Aug 2025</span>
            <span className="experience__type">Full-time</span>
          </div>
        </div>

        <div className="experience__separator"></div>

        <ul className="experience__list">
          <li>Worked on 2D and 3D annotation projects using CVAT annotation tool</li>
          <li>Performed image, document, and audio data annotation and validation</li>
          <li>Conducted quality checks to ensure accurate and consistent datasets</li>
          <li>Managed project data using Microsoft Excel and Google Sheets</li>
          <li>Collaborated with team members to complete projects within deadlines</li>
        </ul>

        <div className="experience__tools">
          {['CVAT', 'Excel', 'Google Sheets', 'Data Annotation', 'Quality Assurance'].map((tool, i) => (
            <span key={i} className="experience__tool">{tool}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
