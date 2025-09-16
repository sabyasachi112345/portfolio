import React from 'react';
import ProjectCard from '../components/ProjectCard';

const projectList = [
  {
    title: "Software Engineer – Macau Client",
    description: "Apr 2024 – Present (Inovaantage)",
    roles: [
      "Developed React.js frontend modules with user management and RBAC.",
      "Built Node.js + Express.js backend services and REST APIs.",
      "Integrated MongoDB for data persistence.",
      "Deployed services using AWS (EC2, S3, RDS, IAM, CloudWatch).",
      "Implemented CI/CD with Jenkins and Docker containers.",
      "Wrote test cases using Jest and Mocha; used Postman for API validation.",
      "Accessed remote servers using SSH for logs and deployment tasks.",
    ],
    tech: [
      "React.js", "Node.js", "Express.js", "MongoDB", "AWS", "Docker", "Jenkins", "Postman", "Jest", "Mocha", "SSH"
    ],
    github: null,
    liveLink: null,
  },
  {
    title: "Software Engineer – Singapore Power (WWMS & GPMS)",
    description: "Jul 2023 – Mar 2024 (Inovaantage)",
    roles: [
      "Built responsive React interfaces and reusable components.",
      "Designed backend APIs with Express.js and integrated MongoDB/MySQL.",
      "JWT-based authentication and secure API route protection.",
      "Paginated large data sets with optimized MySQL schemas.",
      "Automated deployments with Jenkins and managed code in Git.",
      "Used Docker for containerization; Postman for API testing.",
    ],
    tech: [
      "React.js", "Express.js", "MongoDB", "MySQL", "JWT", "Jenkins", "Docker", "Postman", "Git"
    ],
    github: null,
    liveLink: null,
  },
  {
    title: "Software Intern – TetraTrion (Task Management System)",
    description: "Jun 2022 – Jul 2023",
    roles: [
      "Created GUI using React.js and backend logic using Node.js + Express.js.",
      "Built and consumed RESTful APIs with JSON data exchange.",
      "Managed MongoDB connections and NoSQL queries.",
      "Wrote unit tests using Jest and Mocha; automated API checks in Postman.",
      "Contributed to Agile sprints and defect resolution sessions.",
    ],
    tech: [
      "React.js", "Node.js", "Express.js", "MongoDB", "Postman", "Jest", "Mocha", "Agile"
    ],
    github: null,
    liveLink: null,
  }
];

const Projects = () => {
  return (
    <section className="min-vh-100 bg-light py-5">
      <div className="container text-center">
        {/* Section Title */}
        <div className="mb-4">
          <h1 className="fw-bold text-primary display-5 position-relative d-inline-block mb-2">
            My Projects
            <span
              className="position-absolute start-50 translate-middle-x mt-2"
              style={{
                width: '60%',
                height: '4px',
                backgroundColor: '#0d6efd',
                bottom: '-10px',
                left: '50%',
                borderRadius: '10px',
              }}
            ></span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="lead text-muted mx-auto mb-5" style={{ maxWidth: '720px' }}>
          Real-world software engineering projects and experiences across different companies and clients.
        </p>

        {/* Cards Grid */}
        <div className="row g-4">
          {projectList.map((project, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
