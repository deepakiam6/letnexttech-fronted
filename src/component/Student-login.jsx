import React, { useState } from "react";
import "./StudentLogin.css";

const StudentLogin = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleResetEmailChange = (e) => {
    setResetEmail(e.target.value);
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!credentials.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(credentials.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!credentials.password) {
      newErrors.password = "Password is required";
    } else if (credentials.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateResetForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!resetEmail.trim()) {
      newErrors.resetEmail = "Email is required";
    } else if (!emailRegex.test(resetEmail)) {
      newErrors.resetEmail = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Updated login to use backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/api/student/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert(`Login successful! Welcome ${data.student.firstName}`);
        localStorage.setItem("token", data.token); // Save JWT
      } else {
        alert(data.message || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (validateResetForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        alert(`Password reset instructions sent to ${resetEmail}`);
        setIsSubmitting(false);
        setIsForgotPassword(false);
      }, 1500);
    }
  };

  if (isRegistering) {
    return <SignUp goBack={() => setIsRegistering(false)} />;
  }

  if (isForgotPassword) {
    return (
      <div className="student-login-container">
        <div className="student-login-card">
          <div className="login-header">
            <h1>Forgot Password?</h1>
          </div>

          <form onSubmit={handleResetSubmit} className="login-form">
            <p className="reset-instructions">
              No worries, we'll send you reset instructions.
            </p>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="resetEmail"
                value={resetEmail}
                onChange={handleResetEmailChange}
                placeholder="Enter your email"
                className={errors.resetEmail ? "error" : ""}
              />
              {errors.resetEmail && (
                <span className="error-message">{errors.resetEmail}</span>
              )}
            </div>

            <button type="submit" className="login-btn" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Reset Password"}
            </button>
          </form>

          <div className="register">
            <button
              onClick={() => setIsForgotPassword(false)}
              className="back-to-login-btn"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="student-login-container">
      <div className="student-login-card">
        <div className="login-header">
          <h1>Login</h1>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={errors.email ? "error" : ""}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={errors.password ? "error" : ""}
              />
              <button
                type="button"
                className={`password-toggle ${showPassword ? "active" : ""}`}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          <div className="options">
            <div>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              <label> Remember me</label>
            </div>
            <button
              type="button"
              onClick={() => setIsForgotPassword(true)}
              className="forgot-btn"
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="login-btn" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="register">
          <p>
            Don't have an account?{" "}
            <button
              onClick={() => setIsRegistering(true)}
              className="register-btn"
            >
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

// ✅ Updated Register (SignUp) to call backend
const SignUp = ({ goBack }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    year: "",
    degree: "",
    email: "",
    birthMonth: "",
    birthDay: "",
    birthYear: "",
    password: "",
    confirmPassword: "",
  });

  const validatePassword = (password, confirmPassword) => {
    const regex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;

    if (!regex.test(password)) {
      return "Password must be 8–15 characters long and include at least one letter, one number, and one special character.";
    }
    if (password !== confirmPassword) {
      return "Passwords do not match.";
    }
    return null;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Updated Register to save in Atlas via backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validatePassword(formData.password, formData.confirmPassword);
    if (error) {
      alert(error);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/student/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert(`Registered successfully! Welcome ${data.student.firstName}`);
        goBack(); // go back to login
      } else {
        alert(data.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Register error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="student-login-container">
      <div className="student-login-card wide">
        <div className="login-header register-header">
          <h1>Register</h1>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Full Name Row */}
          <div className="form-row three">
            <div className="input-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
              />
            </div>
            <div className="input-group">
              <label>Middle Name</label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                placeholder="Middle Name"
              />
            </div>
            <div className="input-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
              />
            </div>
          </div>

          {/* Year + Degree Program */}
          <div className="form-row">
            <div className="input-group">
              <label>Year</label>
              <input
                list="year-options"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="Select or type year"
                required
              />
                <datalist id="year-options">
                  <option value="1st Year" />
                  <option value="2nd Year" />
                  <option value="3rd Year" />
                  <option value="4th Year" />
                </datalist>
            </div>

            <div className="input-group">
              <label>Degree Program</label>
              <input
                list="program-options"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                placeholder="Select or type program"
                required
              />
                <datalist id="program-options">
                  <option value="B.E" />
                  <option value="B.Tech" />
                  <option value="B.Sc" />
                  <option value="B.Com" />
                  <option value="MBA" />
                  <option value="MCA" />
                </datalist>
            </div>
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ex: myname@example.com"
              required
            />
          </div>

          {/* Birth Date */}
          <div className="input-group">
            <label>Birth Date</label>
            <div className="birth-grid">
              <div>
                <input
                  list="month-options"
                  name="birthMonth"
                  value={formData.birthMonth}
                  onChange={handleChange}
                  placeholder="Month"
                  required
                />
                <datalist id="month-options">
                  <option value="January" />
                  <option value="February" />
                  <option value="March" />
                  <option value="April" />
                  <option value="May" />
                  <option value="June" />
                  <option value="July" />
                  <option value="August" />
                  <option value="September" />
                  <option value="October" />
                  <option value="November" />
                  <option value="December" />
                </datalist>
              </div>

              <div>
                <input
                  list="day-options"
                  name="birthDay"
                  value={formData.birthDay}
                  onChange={handleChange}
                  placeholder="Day"
                  required
                />
                <datalist id="day-options">
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1} />
                  ))}
                </datalist>
              </div>

              <div>
                <input
                  list="birthyear-options"
                  name="birthYear"
                  value={formData.birthYear}
                  onChange={handleChange}
                  placeholder="Year"
                  required
                />
                <datalist id="birthyear-options">
                  {Array.from({ length: 50 }, (_, i) => {
                    const year = 2025 - i;
                    return <option key={year} value={year} />;
                  })}
                </datalist>
              </div>
            </div>
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              required
            />
          </div>

          {/* Buttons */}
          <div className="button-row">
            <button
              type="button"
              onClick={goBack}
              className="login-btn secondary small"
            >
              Back to Login
            </button>
            <button type="submit" className="login-btn small">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentLogin;
