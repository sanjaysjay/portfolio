import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: "Nxt Trendz",
      category: "E-Commerce Application",
      description: "Developed a responsive e-commerce web application using React.js. Implemented product listing, search, and authentication features. Integrated REST APIs to fetch and display product data and managed routing using React Router.",
      tags: ["React.js", "REST APIs", "React Router", "Authentication"],
      link: "#"
    },
    {
      title: "Nxt Watch",
      category: "Video Streaming Platform",
      description: "Built a responsive video streaming application using React.js. Implemented login authentication and protected routes. Integrated APIs to display video content dynamically and developed reusable UI components for better user experience.",
      tags: ["React.js", "APIs", "Protected Routes", "UI Components"],
      link: "#"
    },
    {
      title: "Jobby App",
      category: "Job Search Application",
      description: "Developed a job search platform using React.js. Implemented search and filter functionality for job listings. Integrated REST APIs to fetch job-related data and designed responsive layouts for different screen sizes.",
      tags: ["React.js", "Filters", "REST APIs", "Responsive Design"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Featured Projects</h2>
      
      <div className="projects-container">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card glass">
            <div className="project-content">
              <span className="project-category">{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="project-tag">{tag}</span>
                ))}
              </div>
              
              <a href={project.link} className="project-link" target="_blank" rel="noreferrer">
                View Project
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.0037 9.414L7.39673 18.021L5.98273 16.607L14.5887 8H7.00373V6H18.0037V17H16.0037V9.414Z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
