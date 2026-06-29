import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "JavaScript"]
    },
    {
      title: "Frontend Technologies",
      skills: ["HTML5", "CSS3", "Bootstrap 5", "React.js"]
    },
    {
      title: "Database & Tools",
      skills: ["SQL", "Git", "GitHub", "VS Code"]
    },
    {
      title: "Core Concepts",
      skills: ["OOPs", "Data Structures & Algorithms", "REST APIs", "Responsive Web Design"]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Technical Skills</h2>
      
      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category glass">
            <h3 className="category-title">{category.title}</h3>
            <div className="skills-grid">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-item">
                  <span className="skill-name">{skill}</span>
                  <div className="skill-progress-bg">
                    <div className="skill-progress-bar" style={{ width: `${Math.random() * 30 + 70}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
