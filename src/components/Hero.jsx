import React, { useEffect, useState } from 'react';
import profileImage from '../assets/sanjay-profile.jpeg';
import './Hero.css';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const roles = ['Frontend Developer', 'React.js Enthusiast', 'Problem Solver'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(currentRole.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setTypedText(currentRole.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero">
      {/* Floating geometric shapes */}
      <div className="hero__shapes">
        <div className="hero__shape hero__shape--1"></div>
        <div className="hero__shape hero__shape--2"></div>
        <div className="hero__shape hero__shape--3"></div>
      </div>

      <div className="hero__content">
        <div className="hero__text">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            Available for opportunities
          </div>

          <h1 className="hero__title">
            Hi, I'm <span className="text-gradient">Sanjay A.</span>
          </h1>

          <div className="hero__typewriter">
            <span className="hero__typed">{typedText}</span>
            <span className="hero__cursor">|</span>
          </div>

          <p className="hero__description">
            I craft responsive web applications with clean code and intuitive interfaces.
            Specializing in React.js, REST API integration, and building reusable UI components
            that deliver exceptional user experiences.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
              View Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let's Talk
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number text-gradient">3+</span>
              <span className="hero__stat-label">Projects</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number text-gradient">7+</span>
              <span className="hero__stat-label">Certifications</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number text-gradient">1+</span>
              <span className="hero__stat-label">Year Exp</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-wrapper">
            <div className="hero__image-border"></div>
            <img src={profileImage} alt="Sanjay A - Frontend Developer" className="hero__image" />
            <div className="hero__image-glow"></div>
          </div>
          {/* Tech stack orbit */}
          <div className="hero__orbit">
            <div className="hero__orbit-item hero__orbit-item--1">⚛️</div>
            <div className="hero__orbit-item hero__orbit-item--2">🐍</div>
            <div className="hero__orbit-item hero__orbit-item--3">🗄️</div>
            <div className="hero__orbit-item hero__orbit-item--4">📊</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
