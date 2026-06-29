import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "Python", level: 85 },
        { name: "JavaScript", level: 80 }
      ]
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js", level: 85 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "Bootstrap 5", level: 80 }
      ]
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "SQL", level: 80 },
        { name: "Git & GitHub", level: 75 },
        { name: "VS Code", level: 90 }
      ]
    },
    {
      title: "Core Concepts",
      skills: [
        { name: "Data Structures", level: 75 },
        { name: "REST APIs", level: 85 },
        { name: "Responsive Design", level: 90 },
        { name: "OOP", level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="section-header reveal">
        <span className="section-label">My Toolkit</span>
        <h2 className="section-title">Technical <span className="text-gradient">Skills</span></h2>
        <p className="section-subtitle">Technologies and tools I use to bring ideas to life</p>
      </div>

      <div className="skills__grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skills__group reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
            <h3 className="skills__group-title">{category.title}</h3>
            <div className="skills__list">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="skills__item">
                  <div className="skills__item-header">
                    <span className="skills__item-name">{skill.name}</span>
                    <span className="skills__item-percent">{skill.level}%</span>
                  </div>
                  <div className="skills__bar">
                    <div className="skills__bar-fill" style={{ width: `${skill.level}%` }}></div>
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
