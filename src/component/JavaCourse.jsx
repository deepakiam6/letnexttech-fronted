import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./JavaCourse.css";
import javaImg from "../assets/java-course.jpg"; // update path if needed

export default function JavaCourse() {
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();     
  const steps = [
    {
      title: "Core Java",
      points: [
        "Master foundations of Java and object-oriented principles",
        "Learn platform independence and JVM architecture",
        "Understand data types, operators and control structures",
        "Master exception handling and multithreading",
      ],
    },
    {
      title: "Programming",
      points: [
        "Master data structures and algorithms fundamentals",
        "Solve 500+ coding challenges with optimal solutions",
        "Learn problem-solving and algorithmic thinking",
        "Build strong foundation for technical interviews",
      ],
    },
    {
      title: "MySQL",
      points: [
        "Master SQL queries and database operations",
        "Learn database design and normalization",
        "Understand relationships and indexing",
        "Practice database management and optimization",
      ],
    },
    {
      title: "HTML, CSS & JS",
      points: [
        "Build structured content with semantic HTML",
        "Style responsive layouts with modern CSS",
        "Create interactive UIs with JavaScript",
        "Master DOM manipulation and events",
      ],
    },
    {
      title: "Advanced Java",
      points: [
        "Master JDBC for database connectivity",
        "Build enterprise apps with Java EE",
        "Create dynamic web apps with JSP",
        "Implement design patterns and best practices",
      ],
    },
    {
      title: "Frameworks",
      points: [
        "Simplify database operations with Hibernate ORM",
        "Build enterprise applications using Spring framework",
        "Implement dependency injection and AOP",
        "Create RESTful web services with Spring Boot",
      ],
    },
    {
      title: "DSA",
      points: [
        "Master essential data structures: arrays, linked lists, trees, graphs",
        "Learn algorithms for searching, sorting, and optimization",
        "Analyze time and space complexity",
        "Apply DSA concepts to solve real-world challenges",
      ],
    },
  ];

  return (
    <div className="java-page">
      {/* ---------- SECTION 1 (Image + Steps) ---------- */}
      <section className="java-course">
        <h1 className="java-title">
          What you will learn in <span>Java Full-Stack Development</span>
        </h1>

        <div className="java-content">
          {/* Left Image */}
          <div className="java-image">
            <img src={javaImg} alt="Java Course" />
          </div>

          {/* Right Content */}
          <div className="java-details">
            <div className="java-step">
              <div className="step-number">1</div>
              <div>
                <h2>Master Java Fundamentals</h2>
                <p>
                  Build a strong foundation with Core Java, OOP concepts,
                  Collections Framework, Exception Handling, and Multithreading.
                  Get hands-on with Java 8+ features.
                </p>
              </div>
            </div>

            <div className="java-step">
              <div className="step-number">2</div>
              <div>
                <h2>Spring Boot & REST APIs</h2>
                <p>
                  Learn Advanced Java, Frontend technologies, module-based
                  projects, weekly assessments, and mocks.
                </p>
              </div>
            </div>

            <div className="java-step">
              <div className="step-number">3</div>
              <div>
                <h2>Deploy Real Projects</h2>
                <p>
                  Focus on database management, SQL queries, frameworks like
                  Hibernate & Spring Boot, and build real-world projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SECTION 2 (Hero + Modules) ---------- */}
      <section className="journey">
        <div className="journey-left">
          <p className="eyebrow">COURSE JOURNEY</p>
          <h1 className="journey-title">
            Become job-ready with <span>Java Full-Stack & AI</span> expertise
          </h1>
          <p className="journey-desc">
            Master Java fundamentals to full-stack development in 180 days. 
            Get job-ready with guaranteed placement support.
          </p>

          <div className="journey-cta">
     <button className="btn-primary" onClick={() => navigate("/courses/java/demo-class")}>
              Attend Free Demo Class
            </button>

  {/* ✅ Working syllabus download */}
  <a
    href="/syllabus/javasyllabus.pdf"
    download="Java-FullStack-Syllabus.pdf"
    className="btn-outline"
    style={{ textDecoration: "none", display: "inline-block", textAlign: "center" }}
  >
    Download Syllabus
  </a>
</div>
</div>


        <div className="journey-right">
          <div className="module-card">
            <h3>Core Java & Database</h3>
            <p>
              Master Java fundamentals, OOP concepts, and data structures. 
              Learn SQL basics, database design, and CRUD operations.
            </p>
          </div>

          <div className="module-card">
            <h3>Advanced Java & Frameworks</h3>
            <p>
              Deep dive into JDBC, Spring Boot, and Hibernate. Build enterprise 
              applications with modern frameworks and implement RESTful APIs.
            </p>
          </div>

          <div className="module-card">
            <h3>Frontend & UI Development</h3>
            <p>
              Create responsive web interfaces with HTML, CSS, and JavaScript. 
              Build dynamic UIs and interactive features.
            </p>
          </div>

          <div className="module-card">
            <h3>Project Development</h3>
            <p>
              Build real-world applications through module-based projects 
              and strengthen problem-solving skills.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- SECTION 3 (Circle Roadmap) ---------- */}
    {/* ---------- SECTION 3 (Circle Roadmap Updated) ---------- */}
<section className="circle-section">
  <div className="circle-container">
    <ul className="circle">
      {steps.map((step, index) => {
        const angle = (360 / steps.length) * index;
        const isActive = index === activeStep;

        return (
          <li
            key={index}
            className={`circle-item ${isActive ? "active" : ""}`}
            style={{
              transform: `rotate(${angle}deg) translate(var(--radius)) rotate(-${angle}deg)`,
            }}
            onClick={() => setActiveStep(index)}
          >
            <span>{step.title}</span>
          </li>
        );
      })}
    </ul>
  </div>

  <div className="circle-content">
    <h2>{steps[activeStep].title}</h2>
    <ul>
      {steps[activeStep].points.map((p, i) => (
        <li key={i}>{p}</li>
      ))}
    </ul>
  </div>
</section>
    </div>
  );
}
