import React from 'react';
import { FaReact, FaNodeJs, FaDatabase, FaGithub, FaEnvelope } from 'react-icons/fa';
import { SiMongodb, SiJavascript, SiHtml5, SiCss3, SiTypescript } from 'react-icons/si';

const Home = () => {
  return (
    <div className="container py-5 text-center">
      {/* Profile Image */}
      <div className="mb-4">
        <img
          src="sabya.png"
          alt="Profile"
          className="rounded-circle shadow"
          width="150"
          height="250"
        />
      </div>

      {/* Headings */}
      <h1 className="display-4 fw-bold text-primary mb-3">Welcome to My Portfolio</h1>
      <h5 className="text-muted mb-4">Full Stack Developer | React Js | Node.js | MongoDB | Mysql | Git | Gitlab | Postman | AWS | Docker </h5>

      {/* Description */}
      <p className="lead text-secondary mx-auto" style={{ maxWidth: '700px' }}>
        I specialize in building high-performance, scalable web applications using modern technologies.
        With over 3 years of hands-on experience, I have delivered full-stack solutions across e-commerce,
        SaaS, and enterprise domains. I'm passionate about clean architecture, accessibility, and test-driven development.
      </p>

      {/* Tech Stack Icons */}
      <div className="d-flex justify-content-center flex-wrap gap-4 my-4">
        <div title="React"><FaReact size={40} className="text-info" /></div>
        <div title="Node.js"><FaNodeJs size={40} className="text-success" /></div>
        <div title="MongoDB"><SiMongodb size={40} className="text-success" /></div>
        <div title="JavaScript"><SiJavascript size={40} className="text-warning" /></div>
        <div title="TypeScript"><SiTypescript size={40} className="text-primary" /></div>
        <div title="HTML5"><SiHtml5 size={40} className="text-danger" /></div>
        <div title="CSS3"><SiCss3 size={40} className="text-primary" /></div>
      </div>

      {/* Buttons */}
      <div className="mt-4">
        <a
          href="/SABYASACHI JENA(fullstack).pdf"
          download
          className="btn btn-outline-primary btn-lg me-3"
        >
          Download Resume
        </a>
        <a
          href="mailto:jenasabyasachi500@gmail.com"
          className="btn btn-primary btn-lg"
        >
          <FaEnvelope className="me-2" />
          Contact Me
        </a>
      </div>
    </div>
  );
};

export default Home;
