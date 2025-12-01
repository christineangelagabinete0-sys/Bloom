import React from 'react';

function Contact() {
  return (
    <div>
      <section id="contact">
        <div className="contact-centered">
              <div className="contact-form-section">
                <form className="contact-form" action="https://formspree.io/f/mrbyokkg" method="POST">
                  <input type="text" name="name" placeholder="Your Name" required />
                  <input type="email" name="_replyto" placeholder="Your Email" required />
                  <textarea name="message" placeholder="Your Message" required />
                  <button type="submit">Send Message</button>
                </form>
              </div>

              <hr className="contact-divider" />

              <h2 className="contact-info-heading">CONTACT US</h2>

              <div className="contact-info-section">
                <div className="contact-info">
                  <div className="info-card">📍 Magallanes St., Isabela</div>
                  <div className="info-card">📞 +63 9317648467</div>
                  <div className="info-card">📧 hello@bloomhaven.com</div>
                </div>
              </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
