import React from 'react';
import './About.css';

const About = () => {
  const infoData = [
    { label: 'Experience', value: '1+ Years' },
    { label: 'Projects', value: '5+ Completed' },
    { label: 'Support', value: 'Online 24/7' }
  ];

  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-container">
        <div className="about-content glass">
          <p className="about-description">
            I am an analytical and detail-oriented Computer Science graduate with a passion for web development. 
            Currently, I am working as a Data Annotation Associate while actively building responsive web applications. 
            My expertise lies in integrating REST APIs, developing reusable UI components with React.js, and leveraging 
            technologies like Python, SQL, and JavaScript to solve complex problems.
          </p>
          <p className="about-description">
            I strive to create dynamic, user-friendly, and accessible digital solutions. I am constantly learning and 
            expanding my skill set to stay current with modern web technologies.
          </p>
          
          <div className="about-info">
            {infoData.map((info, index) => (
              <div key={index} className="info-box">
                <h3 className="info-value text-gradient">{info.value}</h3>
                <span className="info-label">{info.label}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn btn-primary mt-4">Let's Talk</a>
        </div>
      </div>
    </section>
  );
};

export default About;
