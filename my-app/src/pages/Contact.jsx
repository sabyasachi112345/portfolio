import React, { useState } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
// import emailjs from 'emailjs-com'; // Uncomment if using EmailJS

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null });

    // Simulate sending delay or integrate EmailJS here
    setTimeout(() => {
      setStatus({ loading: false, success: true });
      setFormData({ name: '', email: '', message: '' });
    }, 1500);

    // Example for EmailJS integration (optional):
    // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData, 'YOUR_USER_ID')
    //   .then(() => {
    //     setStatus({ loading: false, success: true });
    //     setFormData({ name: '', email: '', message: '' });
    //   }, () => {
    //     setStatus({ loading: false, success: false });
    //   });
  };

  return (
    <section className="py-5 bg-light">
      <div className="container text-center">
        <h1 className="display-5 fw-bold text-primary mb-3">Contact Me</h1>
        <p className="lead text-muted mb-4">
          Have a question, collaboration, or just want to connect?
        </p>

        {/* Social Links */}
        <div className="mb-4 d-flex justify-content-center gap-4 fs-4">
          <a href="https://github.com/sabyasachi112345" target="_blank" rel="noreferrer" className="text-dark">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/sabyasachijena" target="_blank" rel="noreferrer" className="text-primary">
            <FaLinkedin />
          </a>
          <a href="mailto:jenasabyasachi500@gmail.com" className="text-danger">
            <FaEnvelope />
          </a>
        </div>

        {/* Contact Form */}
        <form
          className="mx-auto text-start needs-validation"
          style={{ maxWidth: '600px' }}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">Your Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">Email address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label fw-semibold">Message</label>
            <textarea
              className="form-control"
              id="message"
              rows="4"
              placeholder="Your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="btn btn-primary px-4 py-2 fw-semibold"
              disabled={status.loading}
            >
              {status.loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>

          {/* Feedback Message */}
          {status.success === true && (
            <div className="alert alert-success mt-4 text-center" role="alert">
              Message sent successfully! I'll get back to you soon.
            </div>
          )}
          {status.success === false && (
            <div className="alert alert-danger mt-4 text-center" role="alert">
              Oops! Something went wrong. Please try again.
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
