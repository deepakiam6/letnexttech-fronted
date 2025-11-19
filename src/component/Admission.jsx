import React from "react";
import "./admissions.css";
import { Link } from "react-router-dom";

export default function Admissions() {
  return (
    
    <div className="admissions-page">
      {/* ===== Banner ===== */}
      <section className="admissions-banner">
        {/* <p className="breadcrumb"></p> */}
        <h2 className="admissions-title">Admissions</h2>
      </section>

      <div className="container">
        {/* ===== Mode of Admission ===== */}
        <section className="section">
          <h2>Mode of Admission</h2>
          <p>
            The Admission into VECTOR INDIA long term Embedded Systems & Full
            Stack Development course is based on our{" "}
            <b>VECTOR INDIA ONLINE SCHOLARSHIP TEST</b> which provides
            transparent and prompt admission process.
          </p>
          <ul>
            <li>
              Visit our website <b>www.vectorindia.org</b> to register for our
              online scholarship test.
            </li>
            <li>No fees for taking the scholarship test.</li>
          </ul>
        </section>

        {/* ===== Syllabus ===== */}
        <section className="section">
          <h2>Syllabus</h2>
          <div className="grid two-cols">
            <div className="syllabus-card">
              <h3>Embedded Systems</h3>
              <ul>
                <li>Basics of C Programming (Without Data Structures)</li>
                <li>Microprocessor 8085 / 8086 (Architecture & Interfacing)</li>
                <li>Digital Electronics</li>
                <li>General Aptitude</li>
              </ul>
              <p>
                <b>Online Test:</b> 75 MCQs – Duration 75 min
              </p>
            </div>

            <div className="syllabus-card">
              <h3>Full Stack Development</h3>
              <ul>
                <li>Python Programming</li>
                <li>General Aptitude</li>
              </ul>
              <p>
                <b>Online Test:</b> 75 MCQs – Duration 75 min
              </p>
            </div>
          </div>
          <p className="note">
            Note: Working professionals with relevant experience are eligible
            for direct admission.
          </p>
        </section>

        {/* ===== Eligibility ===== */}
        <section className="section">
          <h2>Eligibility Criteria</h2>
          <div className="grid two-cols">
            <div className="elig-card">
              <h3>Embedded Systems</h3>
              <ul>
                <li>BE / B.Tech in ECE / EEE / EIE / Electronics / CSE / IT</li>
                <li>
                  MSc (Electronics / Instrumentation, CS, Physics with
                  specialization in Electronics)
                </li>
                <li>ME / MTech in Electronics / CSE / IT / Mechatronics</li>
              </ul>
            </div>
            <div className="elig-card">
              <h3>Full Stack Development</h3>
              <ul>
                <li>BE / B.Tech / M.Tech (ECE, EEE, CSE / IT)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===== Scholarships ===== */}
        <section className="section">
          <h2>Scholarships</h2>
          <p>
            VECTOR India provides equal opportunity to all candidates, to take
            admission into Embedded Systems and Full Stack Development. At the
            same time, we also believe in rewarding the meritorious students.
          </p>

          <div className="scholarship-table-wrapper">
            <table className="scholarship-table">
              <thead>
                <tr>
                  <th>Admission Test</th>
                  <th>Final Degree Score</th>
                  <th>Fee Waiver</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>&gt;80%</td>
                  <td>&gt;60%</td>
                  <td>50%</td>
                </tr>
                <tr>
                  <td>70% – 79.9%</td>
                  <td>&gt;60%</td>
                  <td>25%</td>
                </tr>
                <tr>
                  <td>50% – 69.9%</td>
                  <td>&gt;70% / GATE Score</td>
                  <td>10%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===== Fee Structure ===== */}
        <section className="section">
          <h2>Fee Structure</h2>
          <div className="grid two-cols">
            <div className="fee-card">
              <h3>Embedded Systems</h3>
              <ul>
                <li>Hyderabad: Rs. 55,904/-</li>
                <li>Bangalore: Rs. 69,660/-</li>
                <li>Chennai: Rs. 55,904/-</li>
                <li>Online: Rs. 55,904/-</li>
              </ul>
            </div>
            <div className="fee-card">
              <h3>Full Stack Development</h3>
              <p>Coimbatore: Rs. 42,480/-</p>
              <p>
                <b>Admission Fee:</b> Rs. 11,800/- for Admission / Seat
                Confirmation (Non-Refundable & Non-Transferable)
              </p>
            </div>
          </div>
        </section>

       {/* ===== Admission Test Schedule ===== */}
<section className="section">
  <h2>Scholarship Test Schedule</h2>
  <ul>
    <li>Online Test credentials will be sent to registered email.</li>
    <li>
      Declaration of Results: Will be communicated via Mail / Call.
    </li>
  </ul>

  <Link
    to="/scholarship-form"
    id="admission-apply-btn"
    className="download-form-btn"
    aria-label="Apply for Scholarship"
  >
    Scholarship Apply Here
  </Link>
</section>

        {/* ===== Classes Commence ===== */}
        <section className="section">
          <h2>Classes Commence</h2>
          <div className="grid two-cols">
            <div className="commence-card">
              <h4>Embedded Systems</h4>
              <ul>
                <li>Coimbatore: 05/09/2025</li>
                <li>Online: 08/09/2025</li>
              </ul>
            </div>
            <div className="commence-card">
              <h4>Full Stack Development</h4>
              <ul>
                <li>Coimbatore: 29/08/2025</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===== Contact ===== */}
        <section className="section">
          <h2>Contact</h2>
          <div className="locations">
            <div className="location-card">
              <h3>Coimbatore</h3>
              <p>
                #502, Nagasuri Plaza (Bank Of India building), Behind
                Maithrivanam, Ameerpet, Hyderabad ‒ 500038.
              </p>
              <p>
                Phone: <b>+91 98666 66699</b>
              </p>
              <p>Email: info@vectorindia.org</p>
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
