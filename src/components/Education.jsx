import React from 'react';
import './Education.css';

const Education = () => {
  const eduData = [
    {
      degree: "B.Sc. Computer Science",
      institution: "Valluvar College Of Science And Management",
      year: "2021 - 2024",
      score: "83.95%"
    },
    {
      degree: "Higher Secondary (HSC)",
      institution: "Municipal HR.SEC School, Karur",
      year: "2020 - 2021",
      score: "75.12%"
    },
    {
      degree: "Secondary School (SSLC)",
      institution: "Government HR.SEC School, Koyampalli",
      year: "2018 - 2019",
      score: "64.8%"
    }
  ];

  const certData = [
    "Python", "SQL", "HTML, CSS, Bootstrap, JavaScript", 
    "Responsive Web Design Using Flexbox", 
    "Dynamic Web Application Development", 
    "React JS", "Build Your Own Responsive Website"
  ];

  return (
    <section id="education" className="education-section">
      <h2 className="section-title">Education & Certifications</h2>
      
      <div className="education-container">
        <div className="edu-column">
          <h3 className="column-title">Education</h3>
          <div className="edu-list">
            {eduData.map((item, index) => (
              <div key={index} className="edu-card glass">
                <div className="edu-year">{item.year}</div>
                <h4 className="edu-degree">{item.degree}</h4>
                <p className="edu-institution">{item.institution}</p>
                <div className="edu-score">Score: {item.score}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="edu-column">
          <h3 className="column-title">Certifications</h3>
          <div className="cert-card glass">
            <h4 className="cert-provider text-gradient">NxtWave CCBP 4.0 Academy</h4>
            <ul className="cert-list">
              {certData.map((cert, index) => (
                <li key={index} className="cert-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="var(--secondary-color)"/>
                  </svg>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
