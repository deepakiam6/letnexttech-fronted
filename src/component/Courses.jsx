import './courses.css';
import { Link } from "react-router-dom";
import javaImg from '../assets/Java-Learnmore.jpg';
import pythonImg from '../assets/Python-Learnmore.jpg';
import embeddedImg from '../assets/Embedded-Learnmore.jpg';

const Courses = () => {
  return (
    <div className="courses-container">
      <header className="courses-header">
        <h1>Our Comprehensive Courses</h1>
        <p>Explore our wide range of industry-aligned courses designed to launch your tech career.</p>
      </header>

      <section className="course-list">
        {/* Full Stack Development (Java) Card */}
        <div className="course-card">
          <div className="course-image java"></div>
          <div className="card-content">
            <h2>Full Stack Development (Java)</h2>
            <p className="course-description">
              Master the art of building robust web applications from front to back. This course covers core Java, Spring Boot, Hibernate, and modern front-end frameworks like React.
            </p>
              <Link to="/courses/java" className="learn-more-btn">Learn More</Link>
          </div>
        </div>

        {/* Full Stack Development (Python) Card */}
        <div className="course-card">
          <div className="course-image python"></div>
          <div className="card-content">
            <h2>Full Stack Development (Python)</h2>
            <p className="course-description">
              Dive into the world of web development with Python. You will learn Python fundamentals, Django/Flask, REST APIs, and front-end technologies to become a versatile developer.
            </p>
            <Link to="/courses/python" className="learn-more-btn">Learn More</Link>
          </div>
        </div>

        {/* Embedded Systems Card */}
        <div className="course-card">
          <div className="course-image embedded"></div>
          <div className="card-content">
            <h2>Embedded Systems</h2>
            <p className="course-description">
              Get hands-on with hardware and software integration. This program covers C programming, ARM architecture, RTOS, and Linux, preparing you for a career in IoT and robotics.
            </p>
             <Link to="/courses/embedded" className="learn-more-btn">Learn More</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;