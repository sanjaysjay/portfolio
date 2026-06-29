import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="section-header reveal">
        <span className="section-label">Get In Touch</span>
        <h2 className="section-title">Let's Work <span className="text-gradient">Together</span></h2>
        <p className="section-subtitle">I'm currently looking for new opportunities. Feel free to reach out!</p>
      </div>

      <div className="contact__info reveal">
        <div className="contact__list">
          <a href="mailto:sanjaypadmanaban2003@gmail.com" className="contact__item">
            <span className="contact__icon">✉️</span>
            <div className="contact__detail">
              <span className="contact__label">Email</span>
              <span className="contact__value">sanjaypadmanaban2003@gmail.com</span>
            </div>
          </a>

          <a href="tel:+916384930649" className="contact__item">
            <span className="contact__icon">📞</span>
            <div className="contact__detail">
              <span className="contact__label">Phone</span>
              <span className="contact__value">+91 6384930649</span>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/sanjay-a-bsc/" target="_blank" rel="noreferrer" className="contact__item">
            <span className="contact__icon">🔗</span>
            <div className="contact__detail">
              <span className="contact__label">LinkedIn</span>
              <span className="contact__value">linkedin.com/in/sanjay-a-bsc/</span>
            </div>
          </a>

          <a href="https://github.com/sanjaysjay" target="_blank" rel="noreferrer" className="contact__item">
            <span className="contact__icon">🐙</span>
            <div className="contact__detail">
              <span className="contact__label">GitHub</span>
              <span className="contact__value">github.com/sanjaysjay</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
