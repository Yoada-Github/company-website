import React from 'react';
import Header from './component/Header';
import Footer from './component/Footer';

function Contact() {
  return (
    <>
      <Header />
      <div className="contact">
        <h1>Contact Us</h1>
        <p>
          Have a question or need help? Fill out the form below, and our team will respond shortly.
        </p>
      </div>
      <div className="contact-container">
        <form className="contact-form">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" placeholder="Enter your full name" />

          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" placeholder="Enter your email" />

          <label htmlFor="subject">Subject</label>
          <input type="text" id="subject" placeholder="Enter the subject" />

          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" placeholder="Write your message here..."></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Contact;
