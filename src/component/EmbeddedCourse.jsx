import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Add this import
import "./EmbeddedCourse.css";
import embeddedImg from "../assets/embedded-course.jpg"; // make sure path is correct

export default function EmbeddedCourse() {
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate(); // ✅ Initialize navigate here

  const steps = [
    {
      title: "C Programming & Basics",
      points: [
        "Master C programming for embedded systems",
        "Work with pointers, memory management, and structures",
        "Understand embedded C coding standards",
        "Build reusable libraries and drivers",
      ],
    },
    {
      title: "Microcontrollers & ARM",
      points: [
        "Learn ARM Cortex-M architecture",
        "Program microcontrollers (STM32/Arduino)",
        "Work with GPIO, timers, and interrupts",
        "Understand low-level hardware interfacing",
      ],
    },
    {
      title: "RTOS & Embedded Linux",
      points: [
        "Understand real-time operating systems",
        "Task scheduling and inter-process communication",
        "Embedded Linux basics with Yocto/Buildroot",
        "Hands-on with device drivers and kernel modules",
      ],
    },
    {
      title: "IoT & Robotics",
      points: [
        "Work with sensors and actuators",
        "Connect devices with IoT protocols (MQTT/HTTP)",
        "Raspberry Pi/ESP32 integration",
        "Build real-world IoT & robotics projects",
      ],
    },
  ];

  return (
    <div className="embedded-page">
      {/* ---------- SECTION 1 ---------- */}
      <section className="embedded-section">
        <h1 className="section-title">
          What you will learn in <span>Embedded Systems</span>
        </h1>

        <div className="section-content">
          <div className="section-image">
            <img src={embeddedImg} alt="Embedded Systems Course" />
          </div>

          <div className="section-details">
            <div className="step">
              <div className="step-number">1</div>
              <div>
                <h2>Master Embedded C</h2>
                <p>
                  Build a solid foundation with C programming and low-level
                  hardware interfacing. Learn memory management and drivers.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <div>
                <h2>Microcontrollers & ARM</h2>
                <p>
                  Program STM32/Arduino with GPIOs, interrupts, timers, and ARM
                  architecture.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <div>
                <h2>RTOS & IoT</h2>
                <p>
                  Work on RTOS, Embedded Linux, and IoT protocols for robotics
                  and smart devices.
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
            Become job-ready with <span>Embedded Systems</span> expertise
          </h1>
          <p className="journey-desc">
            Master embedded C, ARM microcontrollers, RTOS, and IoT projects in
            180 days. Build hardware + software expertise.
          </p>

          <div className="journey-cta">
            {/* ✅ Working navigation */}
            <button
              className="btn-primary"
              onClick={() => navigate("/courses/embedded/demo-class")}
            >
              Attend Free Demo Class
            </button>

            {/* ✅ Working syllabus download */}
            <a
              href="/syllabus/embeddedsyllabus.pdf"
              download="Embedded-System-Syllabus.pdf"
              className="btn-outline"
              style={{
                textDecoration: "none",
                display: "inline-block",
                textAlign: "center",
              }}
            >
              Download Syllabus
            </a>
          </div>
        </div>

        <div className="journey-right">
          <div className="module-card">
            <h3>C Programming & Drivers</h3>
            <p>
              Master embedded C, memory management, and low-level drivers for
              microcontrollers.
            </p>
          </div>

          <div className="module-card">
            <h3>ARM & Microcontrollers</h3>
            <p>
              Learn STM32, Arduino, and ARM Cortex-M with hands-on hardware
              interfacing.
            </p>
          </div>

          <div className="module-card">
            <h3>RTOS & Embedded Linux</h3>
            <p>
              Build real-time apps, work with scheduling, and explore embedded
              Linux & device drivers.
            </p>
          </div>

          <div className="module-card">
            <h3>IoT & Robotics</h3>
            <p>
              Connect hardware with IoT protocols, work on robotics projects,
              and cloud integration.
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
