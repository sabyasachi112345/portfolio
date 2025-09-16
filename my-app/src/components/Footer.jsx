import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Social Links */}
        <div style={styles.socialLinks}>
          <a
            href="https://www.linkedin.com/in/sabyasachijena"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            style={styles.iconLink}
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/sabyasachi112345"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            style={styles.iconLink}
          >
            <FaGithub />
          </a>
          <a
            href="mailto:jenasabyasachi500@gmail.com"
            aria-label="Email"
            style={styles.iconLink}
          >
            <FaEnvelope />
          </a>
        </div>

        {/* Copyright */}
        <small style={styles.copyText}>
          &copy; {year} All rights reserved.
        </small>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'linear-gradient(135deg, #2c2c2c, #1a1a1a)',
    color: '#ccc',
    padding: '20px 0',
    borderTop: '2px solid #444',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  container: {
    maxWidth: '960px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
  },
  socialLinks: {
    display: 'flex',
    gap: '24px',
    fontSize: '1.8rem',
  },
  iconLink: {
    color: '#ccc',
    textDecoration: 'none',
    transition: 'color 0.3s ease, transform 0.2s ease',
    outline: 'none',
  },
  copyText: {
    fontSize: '0.9rem',
    color: '#888',
  },
};

// Add hover and focus styles separately for accessibility
// This can be done by adding a small CSS block dynamically
// Or use CSS modules / stylesheets if preferred

export default Footer;
