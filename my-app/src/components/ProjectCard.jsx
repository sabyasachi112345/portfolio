import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaTools } from 'react-icons/fa';

const ProjectCard = ({ title, description, roles = [], tech = [], github, liveLink }) => {
  const [showFull, setShowFull] = useState(false);

  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold text-primary">{title}</h5>
        <p className="card-text text-muted">{description}</p>

        {showFull && roles.length > 0 && (
          <ul className="text-start small mb-3">
            {roles.map((role, idx) => (
              <li key={idx}>{role}</li>
            ))}
          </ul>
        )}

        {/* Toggle Button */}
        {roles.length > 0 && (
          <button
            onClick={() => setShowFull(!showFull)}
            className="btn btn-sm btn-outline-primary mt-auto mb-3"
          >
            {showFull ? 'Hide Details' : 'Show Roles'}
          </button>
        )}

        {/* Tech Stack */}
        <div className="d-flex flex-wrap gap-2 mt-auto">
          {tech.map((item, index) => (
            <span
              key={index}
              className="badge bg-light border text-secondary px-3 py-1"
              title={`Tech used: ${item}`}
            >
              <FaTools className="me-1" />
              {item}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-3 d-flex justify-content-start gap-3">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="text-dark">
              <FaGithub size={20} />
            </a>
          )}
          {liveLink && (
            <a href={liveLink} target="_blank" rel="noopener noreferrer" className="text-dark">
              <FaExternalLinkAlt size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
