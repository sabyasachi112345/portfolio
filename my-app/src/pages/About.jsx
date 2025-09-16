import React from 'react';
import { FaGraduationCap, FaBriefcase, FaUserCheck, FaDownload } from 'react-icons/fa';

const skills = [
  'React.js', 'Node.js', 'MongoDB', 'Express.js',
  'TypeScript', 'JavaScript', 'HTML5', 'CSS3',
  'REST APIs', 'Git', 'Docker', 'Jest' 
];

const softSkills = [
  'Problem Solving', 'Team Collaboration', 'Time Management',
  'Adaptability', 'Attention to Detail', 'Continuous Learning'
];

const About = () => {
  return (
    <div className="container py-5">
      {/* Title Section */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold text-success mb-3">About Me</h1>
        <h6 className="text-muted">Get to know more about my background & skills</h6>
      </div>

      {/* Summary Cards */}
      <div className="row text-center mb-5">
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <FaGraduationCap size={30} className="text-success mb-2" />
            <h5 className="fw-bold">Education</h5>
            <p className="text-muted mb-0">MCA(Master of Computer Application)<br />BPUT University (2019–2022)</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <FaBriefcase size={30} className="text-success mb-2" />
            <h5 className="fw-bold">Experience</h5>
            <p className="text-muted mb-0">3+ years as Full Stack Developer<br />Projects in Utilties (Gas,Water & Electricity) , website Developement ,Dashborder Interface</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <FaUserCheck size={30} className="text-success mb-2" />
            <h5 className="fw-bold">Interests</h5>
            <p className="text-muted mb-0">Developemt for website & Apps , Accessibility, DevOps, Testing</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="text-center mb-5">
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '800px' }}>
          I’m a full-stack developer with a strong background in React, Node.js, and MongoDB.
          I’m passionate about building efficient systems, writing clean code, and creating accessible UIs.
          I believe in continuous learning and have hands-on experience with various projects including financial systems,
          asset tracking tools, and data migrations.
        </p>
      </div>

      {/* Skills Section */}
      <div className="mb-5">
        <h4 className="text-success fw-bold mb-3 text-center">Technical Skills</h4>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {skills.map((skill, index) => (
            <span key={index} className="badge bg-light text-dark border px-3 py-2 fs-6">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Soft Skills Section */}
      <div className="mb-5">
        <h4 className="text-success fw-bold mb-3 text-center">Soft Skills</h4>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {softSkills.map((skill, index) => (
            <span key={index} className="badge bg-success-subtle text-success px-3 py-2 fs-6">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* CV Download */}
      <div className="text-center">
        <a
          href="/SABYASACHI JENA(fullstack).pdf"
          download
          className="btn btn-outline-success btn-lg"
        >
          <FaDownload className="me-2" />
          Download My CV
        </a>
      </div>
    </div>
  );
};

export default About;
