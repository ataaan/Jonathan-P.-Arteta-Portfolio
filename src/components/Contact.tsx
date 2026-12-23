import { useState } from 'react';
import '../styles/Contact.css';

function Contact() {
  const [copiedText, setCopiedText] = useState('');

  function copyValue(value: string, label: string) {
    navigator.clipboard.writeText(value);
    setCopiedText(label);
    setTimeout(() => {
      setCopiedText('');
    }, 1500);
  }

  return (
    <main className="contact-page">
      <div className="contact-container">
        <p className="contact-label">GET IN TOUCH</p>
        <h1 className="contact-title">Lets Work Together!</h1>
        <p className="contact-subtitle">
          Feel free to reach out directly through any of the contact below.
        </p>

        <div className="contact-grid">
          
          {/* Card 1: Direct Email */}
          <div className="contact-card">
            <div className="contact-icon-box">
              <img src="/assets/envelope.svg" alt ="Email Icon" className="contact-icon"/>
            </div>

            <p className="card-small-label">DIRECT EMAIL</p>
            <a
              href="mailto:jonathanarteta24@gmail.com"
              className="card-main-value email-link"
            >
              jonathanarteta24@gmail.com
            </a>
            <p className="card-note">
              Direct email inbox. Typical response turnaround is within 12 to 24 hours.
            </p>

            <div className="card-actions">
              <a
                href="mailto:jonathanarteta24@gmail.com"
                className="card-action-btn"
              >
                Email
              </a>
              <button
                type="button"
                className="copy-btn"
                title="Copy email"
                onClick={() => copyValue('jonathanarteta24@gmail.com', 'email')}
              >
                {copiedText === 'email' ? (                  
                  <img src="/assets/check.svg" alt="Copied" className="copy-icon" /> ) : (
                  <img src="/assets/copy.svg" alt="Copy" className="copy-icon" />
                )}
              </button>
            </div>
          </div>

          {/* Card 2: Phone */}
          <div className="contact-card">
            <div className="contact-icon-box">
              <img src="/assets/phone-call.svg" alt ="Phone Icon" className="contact-icon"/>
            </div>

            <p className="card-small-label">PHONE / VIBER</p>
            <a href="tel:+639109075069" className="card-main-value">
              +639109075069
            </a>
            <p className="card-note">
              Direct mobile line available for urgent coordination.
            </p>

            <div className="card-actions">
              <a href="tel:+639109075069" className="card-action-btn">
                Cellphone Number
              </a>
              <button
                type="button"
                className="copy-btn"
                title="Copy phone number"
                onClick={() => copyValue('+639109075069', 'phone')}
              >
                {copiedText === 'phone' ? (                  
                  <img src="/assets/check.svg" alt="Copied" className="copy-icon" /> ) : (
                  <img src="/assets/copy.svg" alt="Copy" className="copy-icon" />
                )}
              </button>
            </div>
          </div>

          {/* Card 3: Location and CV*/}
          <div className="contact-card">
            <div className="contact-icon-box">
              <img src="/assets/map.svg" alt ="Email Icon" className="contact-icon"/>
            </div>

            <p className="card-small-label">LOCATION</p>
            <p className="card-main-value">Tigaon, Camarines Sur, Philippines</p>
            <p className="card-note">
              Direct mobile line available for urgent coordination.
            </p>

            <div className="card-actions">
              <a
                href="/assets/cv.pdf"
                target="_blank"
                rel="noreferrer"
                className="card-action-btn"
              >
                View Curriculum Vitae
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;
