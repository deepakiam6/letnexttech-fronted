import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PythonCourse.css";
import pythonImg from "../assets/python-course.jpg"; // update path if needed

export default function PythonCourse() {
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate(); 
  const steps = [
    {
      title: "Core Python",
      points: [
        "Master Python syntax, variables, data types, and operators",
        "Understand control structures, functions, and error handling",
        "Work with Python modules and packages",
        "Learn file handling and automation basics",
      ],
    },
    {
      title: "Data Structures & Algorithms",
      points: [
        "Learn lists, tuples, sets, and dictionaries in Python",
        "Implement searching, sorting, and recursion",
        "Master problem-solving with 500+ coding challenges",
        "Analyze time and space complexity",
      ],
    },
    {
      title: "Database (MySQL & MongoDB)",
      points: [
        "Master SQL queries, joins, and normalization",
        "Connect Python with MySQL using connectors",
        "Work with NoSQL databases like MongoDB",
        "Handle real-world database design and optimization",
      ],
    },
    {
      title: "Frontend Basics",
      points: [
        "Learn HTML & CSS for building responsive UIs",
        "Use JavaScript for interactivity and DOM manipulation",
        "Understand web design best practices",
        "Integrate frontend with backend APIs",
      ],
    },
    {
      title: "Advanced Python",
      points: [
        "Work with OOP principles in Python",
        "Master decorators, generators, and iterators",
        "Use Python libraries like NumPy & Pandas",
        "Handle file I/O, JSON, and APIs",
      ],
    },
    {
      title: "Frameworks",
      points: [
        "Build web apps using Django framework",
        "Use Flask for lightweight APIs",
        "Implement RESTful services",
        "Follow MVC architecture in Python projects",
      ],
    },
    {
      title: "DSA in Python",
      points: [
        "Master trees, graphs, stacks, and queues",
        "Implement advanced algorithms in Python",
        "Learn dynamic programming techniques",
        "Solve interview-level DSA challenges",
      ],
    },
  ];

  return (
    <div className="python-page">
      {/* ---------- SECTION 1 ---------- */}
      <section className="python-section">
        <h1 className="section-title">
          What you will learn in <span>Python Full-Stack Development</span>
        </h1>

        <div className="section-content">
          <div className="section-image">
            <img src={pythonImg} alt="Python Course" />
          </div>

          <div className="section-details">
            <div className="step">
              <div className="step-number">1</div>
              <div>
                <h2>Master Python Fundamentals</h2>
                <p>
                  Build a solid foundation with Python syntax, OOP concepts,
                  data structures, and functions. Learn scripting and automation.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <div>
                <h2>Frameworks & APIs</h2>
                <p>
                  Learn Django, Flask, REST APIs, and integration with frontend
                  technologies. Work on real-time applications.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <div>
                <h2>Deploy Real Projects</h2>
                <p>
                  Work on end-to-end projects with databases, frameworks, and
                  deployment strategies to become industry-ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SECTION 2 ---------- */}
      <section className="journey">
        <div className="journey-left">
          <p className="eyebrow">COURSE JOURNEY</p>
          <h1 className="journey-title">
            Become job-ready with <span>Python Full-Stack & AI</span> expertise
          </h1>
          <p className="journey-desc">
            Master Python programming to full-stack development in 180 days. Get
            job-ready with guaranteed placement support.
          </p>

         <div className="journey-cta">
          <button className="btn-primary" onClick={() => navigate("/courses/python/demo-class")}>
              Attend Free Demo Class
            </button>


  {/* ✅ Working syllabus download */}
  <a
    href="/syllabus/pyhtonsyllabus.pdf"
    download="Python-FullStack-Syllabus.pdf"
    className="btn-outline"
    style={{ textDecoration: "none", display: "inline-block", textAlign: "center" }}
  >
    Download Syllabus
  </a>
</div>

        </div>

        <div className="journey-right">
          <div className="module-card">
            <h3>Core Python & Database</h3>
            <p>
              Learn Python syntax, OOPs, data structures, and MySQL/MongoDB.
              Master CRUD operations and database design.
            </p>
          </div>

          <div className="module-card">
            <h3>Advanced Python & Frameworks</h3>
            <p>
              Work with Django, Flask, and REST APIs. Understand MVC and build
              scalable backend applications.
            </p>
          </div>

          <div className="module-card">
            <h3>Frontend Development</h3>
            <p>
              Build modern, responsive UIs using HTML, CSS, and JavaScript. Learn
              to integrate frontend with backend APIs.
            </p>
          </div>

          <div className="module-card">
            <h3>Projects & Deployment</h3>
            <p>
              Deploy full-stack apps with cloud platforms. Work on real-world
              projects to showcase your skills.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- SECTION 3 ---------- */}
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
