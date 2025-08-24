import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import Project from "../../Assets/Projects/Project.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Project}
              isBlog={false}
              title="Sport Club"
              description="UK-based sports application where users can discover events, sports activities, and connect with coaches. Parents can create profiles for their children, register them for sports events, and assign coaches. Features include event management, coach booking, and family profiles."
              demoLink="https://drive.google.com/file/d/1wVyyg6oPFbrBfmQjO_m3VhGA0E2NRlSV/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Project}
              isBlog={false}
              title="Mediverse"
              description="Comprehensive medical learning platform for students featuring course PDFs, interactive 3D models of body parts (heart, lungs, etc.), notes section like a phone app, quiz functionality with AI-generated questions, search features, and an intelligent chatbot for medical queries."
              demoLink="https://drive.google.com/file/d/18p9VaQYxJ-d33KvvENzGdPX6hg5zHXFW/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Project}
              isBlog={false}
              title="Asset Manager"
              description="Built an app to manage assets, transactions, and finances. Deployed on AWS using EC2, RDS, and S3. Features include real-time asset tracking, financial reporting, and secure data management."
              demoLink="https://drive.google.com/file/d/1sv46HGSsEOJVAKFFsLHR9j28xjAiIFLZ/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Project}
              isBlog={false}
              title="FindMyCar"
              description="Smart parking location app that helps users save their car parking location with name, notes, and images. Perfect for people who often forget where they parked their car. Features include location tracking, photo capture, and detailed parking notes."
              demoLink="https://drive.google.com/file/d/1rDB2IZzJMRD9_y22unV32ZSF3ZkNOsab/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Project}
              isBlog={false}
              title="Kashi Plus"
              description="Your trusted health companion app with 5K+ downloads on Google Play Store. Features include hospital addresses, medical departments, lab test information, nearby branch locator, doctor listings, and user-friendly interface for healthcare navigation."
              demoLink="https://play.google.com/store/apps/details?id=com.techup.hospital&pcampaignid=web_share"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Project}
              isBlog={false}
              title="Farmer Fertilizer App"
              description="Winner of New India Vibrant Hackathon 2023. Built a farmer-focused fertilizer purchase app with admin controls. Features include product recommendations, order tracking, and government subsidy integration."
              ghLink="https://github.com/jeneeshsurani/farmer-app"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
