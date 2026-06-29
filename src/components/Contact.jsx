import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-container">
        <div className="contact-info glass">
          <h3 className="contact-heading">Let's Connect</h3>
          <p className="contact-desc">
            I'm currently seeking new opportunities as a Frontend Developer or SDE Intern. 
            Whether you have a question, a project idea, or just want to say hi, my inbox is always open!
          </p>
          
          <div className="contact-methods">
            <div className="contact-method">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="var(--primary-color)"/>
                </svg>
              </div>
              <div>
                <h4 className="method-title">Email</h4>
                <a href="mailto:sanjaypadmanaban2003@gmail.com" className="method-link">sanjaypadmanaban2003@gmail.com</a>
              </div>
            </div>
            
            <div className="contact-method">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.62 10.79C8.06 13.62 10.38 15.93 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.06 21 2 12.94 2 3C2 2.45 2.45 2 3 2H6.5C7.05 2 7.5 2.45 7.5 3C7.5 4.25 7.7 5.45 8.07 6.57C8.18 6.92 8.1 7.31 7.82 7.59L6.62 10.79Z" fill="var(--primary-color)"/>
                </svg>
              </div>
              <div>
                <h4 className="method-title">Phone</h4>
                <a href="tel:+916384930649" className="method-link">+91 6384930649</a>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C13.88 9.94 13 10.66 12.5 11.36V10.13H9.89V18.5H12.64V13.81C12.64 12.58 13.06 11.96 13.9 11.96C14.73 11.96 15.17 12.58 15.17 13.81V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" fill="var(--primary-color)"/>
                </svg>
              </div>
              <div>
                <h4 className="method-title">LinkedIn</h4>
                <a href="https://www.linkedin.com/in/sanjay-a-bsc/" target="_blank" rel="noreferrer" className="method-link">linkedin.com/in/sanjay-a-bsc/</a>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12C2 16.42 4.866 20.17 8.838 21.49C9.338 21.58 9.52 21.27 9.52 21.01C9.52 20.78 9.51 20.14 9.5 19.31C6.72 19.91 6.13 17.97 6.13 17.97C5.676 16.82 5.02 16.51 5.02 16.51C4.11 15.89 5.09 15.9 5.09 15.9C6.09 15.97 6.615 16.93 6.615 16.93C7.502 18.45 8.943 18.01 9.5 17.75C9.59 17.12 9.84 16.68 10.114 16.43C7.893 16.18 5.56 15.32 5.56 11.47C5.56 10.37 5.953 9.47 6.595 8.76C6.492 8.51 6.146 7.48 6.694 6.1C6.694 6.1 7.538 5.83 9.497 7.15C10.301 6.93 11.157 6.82 12.003 6.82C12.849 6.82 13.705 6.93 14.51 7.15C16.468 5.83 17.31 6.1 17.31 6.1C17.86 7.48 17.514 8.51 17.411 8.76C18.055 9.47 18.444 10.37 18.444 11.47C18.444 15.33 16.108 16.17 13.882 16.42C14.221 16.71 14.523 17.28 14.523 18.17C14.523 19.45 14.512 20.5 14.512 20.82C14.512 21.08 14.693 21.4 15.195 21.3C19.167 19.98 22 16.22 22 11.8C22 6.27 17.523 2 12 2Z" fill="var(--primary-color)"/>
                </svg>
              </div>
              <div>
                <h4 className="method-title">GitHub</h4>
                <a href="https://github.com/sanjaysjay" target="_blank" rel="noreferrer" className="method-link">github.com/sanjaysjay</a>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form glass" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Your Name" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Your Email" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Your Message"></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
