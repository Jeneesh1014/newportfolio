import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Particle from "../Particle";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaBuilding,
} from "react-icons/fa";

function Experience() {
  const experiences = [
    {
      title: "React Native Developer (Full-time)",
      company: "PathNovo",
      duration: "Apr 2025 - Jul 2025",
      location: "Bangalore, India",
      email: "amit@pathnovo.com",
      description: [
        "Converted complex UI/UX designs into functional React Native code",
        "Implemented real-time socket-based chatbot functionality",
        "Collaborated with cross-functional teams to deliver world-class user experiences",
      ],
      technologies: [
        "React Native",
        "Socket.io",
        "REST APIs",
        "TypeScript",
        "Git",
      ],
    },
    {
      title: "Full Stack Developer (Full-time)",
      company: "CodeLeap InfoTech",
      duration: "Jan 2025 - Apr 2025",
      location: "Surat, India",
      email: "info.codeleap@gmail.com",
      description: [
        "Built and deployed full-stack applications using React Native and Spring Boot",
        "Worked with AWS (EC2, RDS, S3) to manage infrastructure and deployment",
        "Implemented clean architecture and SOLID principles in development",
        "Collaborated with team members on cross-platform mobile applications",
      ],
      technologies: [
        "React Native",
        "Spring Boot",
        "AWS",
        "Node.js",
        "MongoDB",
      ],
    },
    {
      title: "Full Stack Developer (Part-time)",
      company: "CodeLeap InfoTech",
      duration: "Jan 2024 - Dec 2024",
      location: "Surat, India",
      email: "info.codeleap@gmail.com",
      description: [
        "Developed cross-platform apps using React Native and Node.js",
        "Tested APIs using Postman and implemented RESTful services",
        "Worked with MongoDB Compass to manage and interact with real-time data",
        "Gained hands-on experience with modern development practices",
      ],
      technologies: [
        "React Native",
        "Node.js",
        "Postman",
        "MongoDB",
        "REST APIs",
      ],
    },
    {
      title: "React Native Developer (Part-time)",
      company: "CodeLeap InfoTech",
      duration: "Jul 2023 - Dec 2023",
      location: "Surat, India",
      email: "info.codeleap@gmail.com",
      description: [
        "Gained hands-on experience with React Native, TypeScript, and GitHub",
        "Used IDEs like Android Studio and Xcode for mobile development",
        "Implemented libraries like React Navigation and Redux for state management",
        "Built and managed mobile app features with modern development tools",
      ],
      technologies: [
        "React Native",
        "TypeScript",
        "GitHub",
        "Android Studio",
        "Xcode",
        "Redux",
      ],
    },
  ];

  return (
    <Container fluid className="experience-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My <strong className="purple">Experience</strong>
        </h1>
        <p
          style={{ color: "white", textAlign: "center", marginBottom: "50px" }}
        >
          Here's a timeline of my professional journey in software development.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {experiences.map((exp, index) => (
            <Col md={8} key={index} style={{ marginBottom: "30px" }}>
              <Card className="experience-card">
                <Card.Body>
                  <div className="experience-header">
                    <h3 className="experience-title">{exp.title}</h3>
                    <div className="experience-company">
                      <FaBuilding className="experience-icon" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="experience-details">
                    <div className="experience-info">
                      <div className="experience-item">
                        <FaCalendarAlt className="experience-icon" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="experience-item">
                        <FaMapMarkerAlt className="experience-icon" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="experience-item">
                        <FaEnvelope className="experience-icon" />
                        <span>{exp.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="experience-description">
                    <h5>Key Responsibilities:</h5>
                    <ul>
                      {exp.description.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="experience-technologies">
                    <h5>Technologies Used:</h5>
                    <div className="tech-tags">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Experience;
