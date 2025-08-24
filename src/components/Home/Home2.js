import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am <span className="purple">Jeneesh Surani</span>, a passionate
              Application Developer with a Bachelor's degree in Computer
              Engineering from Gujarat Technological University.
              <br />
              <br />I specialize in <b className="purple">React Native</b>{" "}
              development and have extensive experience building cross-platform
              mobile applications. I'm also proficient in backend development
              using <b className="purple">Node.js</b> and{" "}
              <b className="purple">Spring Boot</b>.
              <br />
              <br />
              My expertise includes working with{" "}
              <b className="purple">AWS Cloud Services</b> (EC2, S3, RDS),{" "}
              <b className="purple">TypeScript</b>,{" "}
              <b className="purple">MongoDB</b>, and modern development
              practices like Clean Architecture and SOLID principles.
              <br />
              <br />
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>GET IN TOUCH</h1>
            <p>
              Feel free to <span className="purple">contact </span>me via email
            </p>
            <div className="email-contact-container">
              <div className="email-display">
                <span className="email-text">jeneeshsurani@gmail.com</span>
                <button
                  className="copy-btn"
                  onClick={(event) => {
                    navigator.clipboard.writeText("jeneeshsurani@gmail.com");
                    // Show a subtle notification
                    const btn = event.target.closest(".copy-btn");
                    const originalText = btn.innerHTML;
                    btn.innerHTML = `
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20,6 9,17 4,12"></polyline>
                      </svg>
                    `;
                    btn.style.background =
                      "linear-gradient(135deg, #28a745, #20c997) !important";
                    setTimeout(() => {
                      btn.innerHTML = originalText;
                      btn.style.background = "";
                    }, 2000);
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="9"
                      y="9"
                      width="13"
                      height="13"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
