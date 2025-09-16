import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaLinkedin,
  FaEnvelope,
  FaGithub,
  FaTwitter,
} from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      {/* Left Section: Logo + Email */}
      <div style={styles.leftSection}>
        <h2 style={styles.logo}>MyPortfolio</h2>
        <a
          href="mailto:jenasabyasachi500@gmail.com"
          style={styles.emailLink}
          title="Email Me"
        >
          <FaEnvelope size={18} style={{ marginRight: '6px' }} />
          jenasabyasachi500@gmail.com
        </a>
      </div>

      {/* Right Section: Nav + Socials + Profile */}
      <ul style={styles.navLinks}>
        {navItems.map(({ name, path }) => (
          <li key={name}>
            <NavLink
              to={path}
              style={({ isActive }) => ({
                ...styles.link,
                ...(isActive ? styles.activeLink : {}),
              })}
            >
              {name}
            </NavLink>
          </li>
        ))}

        {/* Social Icons */}
        <li>
          <a
            href="https://github.com/sabyasachi112345"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            style={{ ...styles.iconLink, color: '#000' }}
          >
            <FaGithub size={20} />
          </a>
        </li>
        <li>
          <a
            href="https://linkedin.com/in/sabyasachijena"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            style={{ ...styles.iconLink, color: '#0A66C2' }}
          >
            <FaLinkedin size={20} />
          </a>
        </li>
        <li>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            title="Twitter"
            style={{ ...styles.iconLink, color: '#1DA1F2' }}
          >
            <FaTwitter size={20} />
          </a>
        </li>

        {/* Profile Image */}
        <li>
          <img
            src="/sabya.png"
            alt="profile"
            height={50}
            width={50}
            style={styles.profileImage}
          />
        </li>
      </ul>
    </nav>
  );
};

// Navigation items
const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

// Styles
const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    background: '#33c7b34d',
    color: '#333',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    flexWrap: 'wrap',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease-in-out',
  },
  leftSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  logo: {
    margin: 0,
    fontWeight: 'bold',
    fontSize: '1.8rem',
    color: '#007bff',
    animation: 'slideIn 1s ease-out',
  },
  emailLink: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.95rem',
    color: '#fff',
    textDecoration: 'none',
    background: 'rgb(34, 104, 139)', // ✅ fixed
    padding: '6px 12px',
    borderRadius: '20px',
    transition: 'all 0.3s ease',
  },
  navLinks: {
    listStyle: 'none',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '18px',
    alignItems: 'center',
    margin: 0,
    padding: 0,
  },
  link: {
    color: '#333',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '1rem',
    padding: '8px 14px',
    borderRadius: '6px',
    transition: 'all 0.3s ease',
  },
  activeLink: {
    backgroundColor: '#007bff',
    color: '#fff',
    fontWeight: '600',
  },
  iconLink: {
    display: 'flex',
    alignItems: 'center',
    padding: '6px',
    backgroundColor: '#fff',
    borderRadius: '50%',
    transition: 'transform 0.2s ease',
    textDecoration: 'none',
  },
  profileImage: {
    borderRadius: '50%',
    objectFit: 'cover',
    marginLeft: '10px',
    border: '2px solid #007bff',
  },
};

export default Navbar;
