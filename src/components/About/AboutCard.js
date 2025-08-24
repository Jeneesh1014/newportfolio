import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Jeneesh Surani </span>
            from <span className="purple"> Surat, India.</span>
            <br />
            I am a passionate Application Developer with expertise in React
            Native development.
            <br />
            I have completed B.E. in Computer Engineering from Gujarat
            Technological University with a CGPA of 9.04.
            <br />
            <br />
            I hold a genuine passion for technology and innovation, enjoying
            both hardware and software development. I'm always curious to learn
            new things and love solving real-world problems.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Problem Solving & Algorithm Design
            </li>
            <li className="about-activity">
              <ImPointRight /> Learning New Technologies
            </li>
            <li className="about-activity">
              <ImPointRight /> Building Cross-Platform Applications
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build applications that make a real difference in
            people's lives!"{" "}
          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
