import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-header reveal">
        <span className="section-label">About Me</span>
        <h2 className="section-title">Passionate About Building <span className="text-gradient">Great Software</span></h2>
      </div>

      <div className="about__content reveal">
        <p>
          I'm an analytical and detail-oriented Computer Science graduate with a passion for creating 
          responsive, user-friendly web applications. My journey started with curiosity about 
          how websites work, and evolved into a deep love for frontend development.
        </p>
        <p>
          With hands-on experience in <strong>React.js</strong>, <strong>JavaScript</strong>, and <strong>REST API integration</strong>, 
          I focus on writing clean, maintainable code and building reusable components that deliver 
          exceptional user experiences.
        </p>
      </div>

      <div className="about__details reveal">
        <div className="about__detail">
          <span className="about__detail-label">Location</span>
          <span className="about__detail-value">Tamil Nadu, India</span>
        </div>
        <div className="about__divider"></div>
        <div className="about__detail">
          <span className="about__detail-label">Degree</span>
          <span className="about__detail-value">B.Sc. Computer Science</span>
        </div>
        <div className="about__divider"></div>
        <div className="about__detail">
          <span className="about__detail-label">Experience</span>
          <span className="about__detail-value">1+ Years</span>
        </div>
        <div className="about__divider"></div>
        <div className="about__detail">
          <span className="about__detail-label">Focus</span>
          <span className="about__detail-value">Frontend Development</span>
        </div>
      </div>
    </section>
  );
};

export default About;
