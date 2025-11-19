// src/component/Home.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.jpg";
import digital from "../assets/digital-marketing-course.jpg";

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const navigate = useNavigate();

    const slides = [
        { 
            id: 1, 
            text: "Empowering Futures with Full Stack Development", 
            description: "Master the latest technologies and build amazing web applications",
            image: "/carousel1.jpg" 
        },
        { 
            id: 2, 
            text: "Become an Expert in Embedded Systems", 
            description: "Learn hardware programming and real-time systems development",
            image: "/carousel2.jpg" 
        },
        { 
            id: 3, 
            text: "Your Gateway to Data Science Careers", 
            description: "Unlock the power of data with Python and machine learning",
            image: "/carousel3.jpg" 
        }
    ];

    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(slideInterval);
    }, [slides.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const handleEnrollNow = () => {
        navigate('/courses');
    };

    return (
        <div className="home-container">
            <main className="main-content">

                {/* Hero Section */}
                <section id="home" className="hero-carousel-section">
                    <div className="carousel-wrapper">
                        <div
                            className="carousel-track"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {slides.map(slide => (
                                <div key={slide.id} className="carousel-slide">
                                    <div className="image-container">
                                        <img 
                                            src={slide.image} 
                                            alt={slide.text}
                                            className="carousel-img" 
                                        />
                                        <div className="carousel-overlay"></div>
                                    </div>

                                    <div className="slide-content">
                                        <span className="slide-badge">Premium Courses</span>
                                        <h1>{slide.text}</h1>
                                        <p>{slide.description}</p>
                                        <button 
                                            className="cta-buttons"
                                            onClick={handleEnrollNow}
                                        >
                                            Enroll Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons - Uncommented and working
                    <button className="carousel-btn carousel-btn-prev" onClick={prevSlide}>
                        <svg fill="currentColor" viewBox="0 0 16 16">
                            <path d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                        </svg>
                    </button>
                    <button className="carousel-btn carousel-btn-next" onClick={nextSlide}>
                        <svg fill="currentColor" viewBox="0 0 16 16">
                            <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                        </svg>
                    </button> */}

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

                {/* Placement Section */}
                <section className="placement-section">
                    <div className="placement-content">
                        <h2>Unbelievable placement records, dream big, you can get it.</h2>

                        <div className="stats-grid">
                            <div className="stat-item">
                                <h3>950+</h3>
                                <p>Students placed in MNCs</p>
                            </div>
                            <div className="stat-item">
                                <h3>650+</h3>
                                <p>Students placed with 6+LPA</p>
                            </div>
                            <div className="stat-item">
                                <h3>120+</h3>
                                <p>Companies hired our students</p>
                            </div>
                            <div className="stat-item">
                                <h3>480+</h3>
                                <p>Full stack students placed</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Courses Section */}
                <section className="courses-section">
                    <h2 className="section-title">COURSES WE OFFER</h2>

                    <div className="course-grid">
                        {/* Embedded */}
                        <div className="course-card">
                            <div className="course-image embedded"></div>
                            <h3>Embedded Systems</h3>
                            <p className="course-description">
                                A comprehensive course covering everything from C programming to ARM, RTOS and Linux. Perfect for electronics and computer science students.
                            </p>
                            <div className="course-details">
                                <span>Duration: 6 months</span>
                                <span>Mode: Offline, Online</span>
                                <span>Projects: 15+ Real-time</span>
                            </div>
                        </div>

                        {/* Java */}
                        <div className="course-card">
                            <div className="course-image java"></div>
                            <h3>Full Stack Development (Java)</h3>
                            <p className="course-description">
                                Learn Java + Spring Boot + React to become a complete full-stack developer. Build enterprise-level applications with modern frameworks.
                            </p>
                            <div className="course-details">
                                <span>Duration: 6 months</span>
                                <span>Mode: Offline, Online</span>
                                <span>Projects: 20+ Web Apps</span>
                            </div>
                        </div>

                        {/* Python */}
                        <div className="course-card">
                            <div className="course-image python"></div>
                            <h3>Full Stack Development (Python)</h3>
                            <p className="course-description">
                                Covers Python, Django, Flask along with full front-end development. Ideal for beginners and experienced developers alike.
                            </p>
                            <div className="course-details">
                                <span>Duration: 6 months</span>
                                <span>Mode: Offline, Online</span>
                                <span>Projects: 25+ Applications</span>
                            </div>
                        </div>

                        {/* Digital Marketing */}
                        <div className="course-card">
                            <div className="course-image" style={{ backgroundImage: `url(${digital})` }}></div>
                            <h3>Digital Marketing</h3>
                            <p className="course-description">
                                Learn SEO, Google Ads, Social Media Marketing, Content Strategy, Email Marketing, and Web Analytics to run powerful online campaigns.
                            </p>
                            <div className="course-details">
                                <span>Duration: 3 months</span>
                                <span>Mode: Offline, Online</span>
                                <span>Projects: 10+ Campaigns</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Blog Section */}
                <section className="blog-section">
                    <h2 className="section-title">OUR BLOG</h2>

                    <div className="blog-grid">
                        <div className="blog-card">
                            <img src={blog1} alt="Full Stack Journey" className="blog-image" />
                            <div className="blog-content">
                                <h3>How to Kickstart Your Full Stack Journey</h3>
                                <p>Learn the essential steps to begin your career in full stack development with our comprehensive guide.</p>
                            </div>
                        </div>

                        <div className="blog-card">
                            <img src={blog2} alt="Embedded Systems Trends" className="blog-image" />
                            <div className="blog-content">
                                <h3>Top Embedded Systems Trends in 2025</h3>
                                <p>Explore the future of embedded systems and IoT technologies that are shaping our world.</p>
                            </div>
                        </div>

                        <div className="blog-card">
                            <img src={blog3} alt="Digital Marketing" className="blog-image" />
                            <div className="blog-content">
                                <h3>Digital Marketing Strategies for 2025</h3>
                                <p>Discover the latest digital marketing trends and strategies to boost your online presence.</p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    );
};

export default Home;