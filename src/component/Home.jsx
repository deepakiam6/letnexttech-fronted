// src/component/Home.jsx
import React, { useState, useEffect } from 'react';
import './home.css';
import ApplyHere from './ApplyHere';
import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.jpg";


const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        { 
            id: 1, 
            text: "Empowering Futures with Full Stack Development",
            image: "/carousel1.jpg"
        },
        { 
            id: 2, 
            text: "Become an Expert in Embedded Systems",
            image: "/carousel2.jpg"
        },
        { 
            id: 3, 
            text: "Your Gateway to Data Science Careers",
            image: "/carousel3.jpg"
        }
    ];

    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
        }, 5000);

        return () => clearInterval(slideInterval);
    }, [slides.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <div className="home-container">
            <main className="main-content">
                {/* Hero Section - Full Width Carousel */}
                <section id="home" className="hero-carousel-section">
                    <div className="carousel-wrapper">
                        <div
                            className="carousel-track"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {slides.map((slide) => (
                                <div key={slide.id} className="carousel-slide">
                                    <div className="image-container">
                                        <img 
                                            src={slide.image} 
                                            alt={`Slide ${slide.id}`}
                                            className="carousel-img"
                                        />
                                    </div>
                                    <div className="slide-content">
                                        <h1>{slide.text}</h1>
                                        <p>Discover your potential with us.</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="carousel-dots">
                        {slides.map((_, index) => (
                            <span
                                key={index}
                                className={`dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}
                            ></span>
                        ))}
                    </div>
                </section>

                {/* Rest of the sections remain the same */}
                <section className="placement-section">
                    <div className="placement-content">
                        <h2>
                            Unbelievable placement records, you can check on only
                            <br />
                            dream big, you can get it.
                        </h2>
                        <div className="stats-grid">
                            <div className="stat-item">
                                <h3>000</h3>
                                <p>Students placed in MNCs</p>
                            </div>
                            <div className="stat-item">
                                <h3>000</h3>
                                <p>Students placed with 6+LPA</p>
                            </div>
                            <div className="stat-item">
                                <h3>000</h3>
                                <p>Companies hired our students</p>
                            </div>
                            <div className="stat-item">
                                <h3>000</h3>
                                <p>Full stack students placed</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="courses-section">
                    <h2 className="section-title">COURSES WE OFFER</h2>
                    <div className="course-grid">
                        <div className="course-card">
                            <div className="course-image embedded"></div>
                            <h3>Embedded Systems</h3>
                            <p className="course-description">
                                <br/>
                                <br/>
                                A comprehensive course covering everything from the basics of C
                                programming to advanced concepts in ARM, RTOS, and Linux Kernel.
                                Gain hands-on experience in building and debugging real-time
                                embedded systems for a high-demand career.
                            </p>
                            <div className="course-details">
                                <span className="duration">Duration: 6 months</span>
                                <span className="mode">Mode: Offline, Online</span>
                            </div>
                        </div>

                        <div className="course-card">
                            <div className="course-image java"></div>
                            <h3>Full Stack Development (Java)</h3>
                            <p className="course-description">
                                <br/>
                                <br/>
                                Learn the fundamentals of Java from scratch and progress to
                                building scalable web applications with Spring Boot, Hibernate,
                                and modern front-end frameworks like React. Master the skills to
                                become a versatile full-stack developer.
                            </p>
                            <div className="course-details">
                                <span className="duration">Duration: 6 months</span>
                                <span className="mode">Mode: Offline, Online</span>
                            </div>
                        </div>

                        <div className="course-card">
                            <div className="course-image python"></div>
                            <h3>Full Stack Development (Python)</h3>
                            <p className="course-description">
                                A complete journey from Python basics to advanced web development
                                with Django and Flask. This course includes front-end mastery
                                with HTML, CSS, and JavaScript, preparing you to build powerful,
                                data-driven web applications.
                            </p>
                            <div className="course-details">
                                <span className="duration">Duration: 6 months</span>
                                <span className="mode">Mode: Offline, Online</span>
                            </div>
                        </div>
                    </div>

                    {/* <div className="apply-here-wrapper">
                        <ApplyHere />
                    </div> */}
                </section>

               <section className="blog-section">
    <h2 className="section-title">OUR BLOG</h2>
    <div className="blog-grid">
        <div className="blog-card">
            <img src={blog1} alt="Blog 1" className="blog-image" />
            <div className="blog-content">
                <h3>How to Kickstart Your Full Stack Journey</h3>
                <p>
                    Learn the essential steps to begin your career as a full stack
                    developer with practical tips and resources.
                </p>
            </div>
        </div>

        <div className="blog-card">
            <img src={blog2} alt="Blog 2" className="blog-image" />
            <div className="blog-content">
                <h3>Top Embedded Systems Trends in 2025</h3>
                <p>
                    Explore the future of embedded systems with emerging technologies,
                    tools, and career opportunities.
                </p>
            </div>
        </div>

        <div className="blog-card">
            <img src={blog3} alt="Blog 3" className="blog-image" />
              <div className="blog-content">
                <h3>How to Kickstart Your Full Stack Journey</h3>
                <p>
                    Learn the essential steps to begin your career as a full stack
                    developer with practical tips and resources.
                </p>
            </div>
        </div>
    </div>
</section>

            </main>
        </div>
    );
};

export default Home;