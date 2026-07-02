import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: "Nxt Trendz",
      category: "E-Commerce App",
      description: "A responsive e-commerce platform with product listing, search, cart and authentication. Built with React.js, integrated REST APIs for product data, and managed navigation using React Router.",
      tags: ["React.js", "REST APIs", "React Router", "Auth"],
      link: "https://github.com/sanjaysjay/NXT-Trendz.git",
      number: "01"
    },
    {
      title: "Nxt Watch",
      category: "Video Streaming",
      description: "A video streaming app featuring login authentication, protected routes, and dynamic video content. Developed reusable UI components for a seamless viewing experience across devices.",
      tags: ["React.js", "APIs", "Protected Routes", "Dark Mode"],
      link: "https://github.com/sanjaysjay/NXT-Watch.git",
      number: "02"
    },
    {
      title: "Jobby App",
      category: "Job Search Platform",
      description: "A job search platform with advanced search and filter capabilities. Integrated REST APIs for real-time job listings and designed responsive layouts for all screen sizes.",
      tags: ["React.js", "Filters", "REST APIs", "Responsive"],
      link: "https://github.com/sanjaysjay/jobby-app.git",
      number: "03"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="section-header reveal">
        <span className="section-label">My Work</span>
        <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
        <p className="section-subtitle">Real-world applications I've built to solve problems</p>
      </div>

      <div className="projects__list">
        {projectsData.map((project, index) => (
          <div key={index} className="projects__item reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
            <span className="projects__number">{project.number}</span>
            <div className="projects__info">
              <span className="projects__category">{project.category}</span>
              <h3 className="projects__title">{project.title}</h3>
              <p className="projects__description">{project.description}</p>
              <div className="projects__tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="projects__tag">{tag}</span>
                ))}
              </div>
            </div>
            <a href={project.link} className="projects__link" target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" /><path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
