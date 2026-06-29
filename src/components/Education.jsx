import React from 'react';
import './Education.css';

const Education = () => {
  const eduData = [
    {
      degree: "B.Sc. Computer Science",
      institution: "Valluvar College Of Science And Management",
      year: "2021 — 2024",
      score: "83.95%",
      icon: "🎓"
    },
    {
      degree: "Higher Secondary (HSC)",
      institution: "Municipal HR.SEC School, Karur",
      year: "2020 — 2021",
      score: "75.12%",
      icon: "📚"
    },
    {
      degree: "Secondary School (SSLC)",
      institution: "Government HR.SEC School, Koyampalli",
      year: "2018 — 2019",
      score: "64.8%",
      icon: "🏫"
    }
  ];

  const certData = [
    "Python",
    "SQL",
    "HTML, CSS, Bootstrap, JavaScript",
    "Responsive Web Design Using Flexbox",
    "Dynamic Web Application Development",
    "React JS",
    "Build Your Own Responsive Website"
  ];

  return (
    <section id="education" className="education">
      <div className="section-header reveal">
        <span className="section-label">Background</span>
        <h2 className="section-title">Education & <span className="text-gradient">Certifications</span></h2>
      </div>

      <div className="education__grid">
        <div className="education__degrees reveal">
          <h3 className="education__column-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            Education
          </h3>
          {eduData.map((item, index) => (
            <div key={index} className="education__card card" style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className="education__card-icon">{item.icon}</div>
              <div className="education__card-content">
                <div className="education__card-top">
                  <h4 className="education__degree">{item.degree}</h4>
                  <span className="education__score">{item.score}</span>
                </div>
                <p className="education__institution">{item.institution}</p>
                <span className="education__year">{item.year}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="education__certs reveal">
          <h3 className="education__column-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
            Certifications
          </h3>
          <div className="education__cert-card card">
            <div className="education__cert-provider">
              <span className="education__cert-badge">CCBP 4.0</span>
              <span className="education__cert-org">NxtWave Academy</span>
            </div>
            <ul className="education__cert-list">
              {certData.map((cert, index) => (
                <li key={index} className="education__cert-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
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
