import React from "react";
import "./policy.css";

export default function RefundPolicy() {
  return (
    <div className="privacy-page">
      <h1>Refund Policy</h1>
      <p><strong>Last Updated:</strong> January 2025</p>

      <h2>1. Course Fees</h2>
      <p>
        All payments made for training programs are non-transferable and 
        subject to this Refund Policy.
      </p>

      <h2>2. Eligibility for Refund</h2>
      <ul>
        <li>Refund requests must be raised within 7 days of enrollment.</li>
        <li>No refunds are applicable once classes have commenced.</li>
        <li>Refunds (if approved) will be processed within 15 working days.</li>
      </ul>

      <h2>3. Non-Refundable Cases</h2>
      <ul>
        <li>If the student discontinues the course voluntarily.</li>
        <li>If a student violates the code of conduct.</li>
        <li>If services were already utilized.</li>
      </ul>

      <h2>4. Contact for Refunds</h2>
      <p>
        To request a refund, email us at 
        <a href="mailto:Int@letnexttechnologies.com"> Int@letnexttechnologies.com</a>.
      </p>
    </div>
  );
}
